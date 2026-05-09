var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/_core/loadEnv.ts
import dotenv from "dotenv";
import path from "path";
function loadEnv() {
  dotenv.config({ path: path.resolve(root, ".env") });
  dotenv.config({ path: path.resolve(root, ".env.local"), override: true });
}
var root;
var init_loadEnv = __esm({
  "server/_core/loadEnv.ts"() {
    "use strict";
    root = process.cwd();
  }
});

// server/_core/env.ts
var requiredEnv, ENV;
var init_env = __esm({
  "server/_core/env.ts"() {
    "use strict";
    init_loadEnv();
    loadEnv();
    requiredEnv = [
      "JWT_SECRET",
      "DATABASE_URL",
      "VITE_APP_ID"
    ];
    requiredEnv.forEach((key) => {
      const value = process.env[key];
      if (!value || value.trim().length === 0) {
        throw new Error(`[ENV] Missing required environment variable: ${key}`);
      }
    });
    ENV = {
      appId: process.env.VITE_APP_ID,
      cookieSecret: process.env.JWT_SECRET,
      databaseUrl: process.env.DATABASE_URL,
      oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
      ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
      isProduction: process.env.NODE_ENV === "production",
      forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
      forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
    };
  }
});

// server/_core/llm.ts
var llm_exports = {};
__export(llm_exports, {
  invokeLLM: () => invokeLLM
});
async function invokeLLM(params) {
  assertApiKey();
  const {
    messages,
    tools,
    toolChoice,
    tool_choice,
    outputSchema,
    output_schema,
    responseFormat,
    response_format
  } = params;
  const payload = {
    model: "gemini-2.5-flash",
    messages: messages.map(normalizeMessage)
  };
  if (tools && tools.length > 0) {
    payload.tools = tools;
  }
  const normalizedToolChoice = normalizeToolChoice(
    toolChoice || tool_choice,
    tools
  );
  if (normalizedToolChoice) {
    payload.tool_choice = normalizedToolChoice;
  }
  payload.max_tokens = 32768;
  payload.thinking = {
    "budget_tokens": 128
  };
  const normalizedResponseFormat = normalizeResponseFormat({
    responseFormat,
    response_format,
    outputSchema,
    output_schema
  });
  if (normalizedResponseFormat) {
    payload.response_format = normalizedResponseFormat;
  }
  const response = await fetch(resolveApiUrl(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${ENV.forgeApiKey}`
    },
    body: JSON.stringify(payload)
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `LLM invoke failed: ${response.status} ${response.statusText} \u2013 ${errorText}`
    );
  }
  return await response.json();
}
var ensureArray, normalizeContentPart, normalizeMessage, normalizeToolChoice, resolveApiUrl, assertApiKey, normalizeResponseFormat;
var init_llm = __esm({
  "server/_core/llm.ts"() {
    "use strict";
    init_env();
    ensureArray = (value) => Array.isArray(value) ? value : [value];
    normalizeContentPart = (part) => {
      if (typeof part === "string") {
        return { type: "text", text: part };
      }
      if (part.type === "text") {
        return part;
      }
      if (part.type === "image_url") {
        return part;
      }
      if (part.type === "file_url") {
        return part;
      }
      throw new Error("Unsupported message content part");
    };
    normalizeMessage = (message) => {
      const { role, name, tool_call_id } = message;
      if (role === "tool" || role === "function") {
        const content = ensureArray(message.content).map((part) => typeof part === "string" ? part : JSON.stringify(part)).join("\n");
        return {
          role,
          name,
          tool_call_id,
          content
        };
      }
      const contentParts = ensureArray(message.content).map(normalizeContentPart);
      if (contentParts.length === 1 && contentParts[0].type === "text") {
        return {
          role,
          name,
          content: contentParts[0].text
        };
      }
      return {
        role,
        name,
        content: contentParts
      };
    };
    normalizeToolChoice = (toolChoice, tools) => {
      if (!toolChoice) return void 0;
      if (toolChoice === "none" || toolChoice === "auto") {
        return toolChoice;
      }
      if (toolChoice === "required") {
        if (!tools || tools.length === 0) {
          throw new Error(
            "tool_choice 'required' was provided but no tools were configured"
          );
        }
        if (tools.length > 1) {
          throw new Error(
            "tool_choice 'required' needs a single tool or specify the tool name explicitly"
          );
        }
        return {
          type: "function",
          function: { name: tools[0].function.name }
        };
      }
      if ("name" in toolChoice) {
        return {
          type: "function",
          function: { name: toolChoice.name }
        };
      }
      return toolChoice;
    };
    resolveApiUrl = () => ENV.forgeApiUrl && ENV.forgeApiUrl.trim().length > 0 ? `${ENV.forgeApiUrl.replace(/\/$/, "")}/v1/chat/completions` : "https://forge.manus.im/v1/chat/completions";
    assertApiKey = () => {
      if (!ENV.forgeApiKey) {
        throw new Error("OPENAI_API_KEY is not configured");
      }
    };
    normalizeResponseFormat = ({
      responseFormat,
      response_format,
      outputSchema,
      output_schema
    }) => {
      const explicitFormat = responseFormat || response_format;
      if (explicitFormat) {
        if (explicitFormat.type === "json_schema" && !explicitFormat.json_schema?.schema) {
          throw new Error(
            "responseFormat json_schema requires a defined schema object"
          );
        }
        return explicitFormat;
      }
      const schema = outputSchema || output_schema;
      if (!schema) return void 0;
      if (!schema.name || !schema.schema) {
        throw new Error("outputSchema requires both name and schema");
      }
      return {
        type: "json_schema",
        json_schema: {
          name: schema.name,
          schema: schema.schema,
          ...typeof schema.strict === "boolean" ? { strict: schema.strict } : {}
        }
      };
    };
  }
});

// server/_core/index.ts
init_loadEnv();
import express2 from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// shared/const.ts
var COOKIE_NAME = "app_session_id";
var ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
var AXIOS_TIMEOUT_MS = 3e4;
var UNAUTHED_ERR_MSG = "Please login (10001)";
var NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// server/db.ts
init_loadEnv();
import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import bcrypt from "bcrypt";

// drizzle/schema.ts
import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";
var users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }).unique(),
  username: varchar("username", { length: 100 }).unique(),
  password: varchar("password", { length: 255 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
});
var siteSettings = mysqlTable("siteSettings", {
  id: int("id").autoincrement().primaryKey(),
  settingKey: varchar("settingKey", { length: 100 }).notNull().unique(),
  settingValue: text("settingValue"),
  description: text("description"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  nameAr: varchar("nameAr", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  descriptionAr: text("descriptionAr"),
  descriptionEn: text("descriptionEn"),
  category: varchar("category", { length: 100 }),
  imageUrl: text("imageUrl"),
  specifications: text("specifications"),
  isActive: boolean("isActive").default(true).notNull(),
  sortOrder: int("sortOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var projects = mysqlTable("projects", {
  id: int("id").autoincrement().primaryKey(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  descriptionAr: text("descriptionAr"),
  descriptionEn: text("descriptionEn"),
  clientName: varchar("clientName", { length: 255 }),
  location: varchar("location", { length: 255 }),
  completionDate: timestamp("completionDate"),
  imageUrl: text("imageUrl"),
  galleryImages: text("galleryImages"),
  category: varchar("category", { length: 100 }),
  isActive: boolean("isActive").default(true).notNull(),
  isFeatured: boolean("isFeatured").default(false).notNull(),
  sortOrder: int("sortOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var services = mysqlTable("services", {
  id: int("id").autoincrement().primaryKey(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  descriptionAr: text("descriptionAr"),
  descriptionEn: text("descriptionEn"),
  icon: varchar("icon", { length: 100 }),
  imageUrl: text("imageUrl"),
  features: text("features"),
  isActive: boolean("isActive").default(true).notNull(),
  sortOrder: int("sortOrder").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var contactRequests = mysqlTable("contact_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  company: varchar("company", { length: 255 }),
  subject: varchar("subject", { length: 255 }),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["new", "read", "replied", "archived"]).default("new").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var quoteRequests = mysqlTable("quote_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  company: varchar("company", { length: 255 }),
  projectType: varchar("projectType", { length: 100 }),
  projectDetails: text("projectDetails"),
  budget: varchar("budget", { length: 100 }),
  timeline: varchar("timeline", { length: 100 }),
  status: mysqlEnum("status", ["new", "reviewing", "quoted", "accepted", "rejected"]).default("new").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});
var blogArticles = mysqlTable("blog_articles", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  titleAr: varchar("titleAr", { length: 255 }).notNull(),
  titleEn: varchar("titleEn", { length: 255 }).notNull(),
  excerptAr: text("excerptAr"),
  excerptEn: text("excerptEn"),
  contentAr: text("contentAr").notNull(),
  contentEn: text("contentEn").notNull(),
  featuredImage: text("featuredImage"),
  category: varchar("category", { length: 100 }),
  tags: text("tags"),
  // JSON array of tags
  metaDescriptionAr: text("metaDescriptionAr"),
  metaDescriptionEn: text("metaDescriptionEn"),
  metaKeywords: text("metaKeywords"),
  authorId: int("authorId"),
  viewCount: int("viewCount").default(0),
  isPublished: boolean("isPublished").default(false).notNull(),
  publishedAt: timestamp("publishedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});

// server/db.ts
init_env();
loadEnv();
var _db = null;
async function getDb() {
  const DATABASE_URL = "mysql://u381164324_ecovent:fF*8j0X1t@srv579.hstgr.io:3306/u381164324_ecovent_db";
  if (!_db) {
    try {
      const mysql2 = await import("mysql2/promise");
      const pool = mysql2.default.createPool(DATABASE_URL);
      const { drizzle: drizzleFunc } = await import("drizzle-orm/mysql2");
      _db = drizzleFunc(pool);
      console.log("[Database] Connected successfully!");
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
async function upsertUser(user) {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
  try {
    const values = {
      openId: user.openId
    };
    const updateSet = {};
    const textFields = ["name", "email", "loginMethod"];
    const assignNullable = (field) => {
      const value = user[field];
      if (value === void 0) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable);
    if (user.lastSignedIn !== void 0) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== void 0) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }
    if (!values.lastSignedIn) {
      values.lastSignedIn = /* @__PURE__ */ new Date();
    }
    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = /* @__PURE__ */ new Date();
    }
    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}
async function getUserByOpenId(openId) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return void 0;
  }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function getUserByUsername(username) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}
async function verifyPassword(username, password) {
  console.log("Verifying password for username:", username);
  const user = await getUserByUsername(username);
  console.log("User found:", !!user);
  if (!user || !user.password) return false;
  const result = await bcrypt.compare(password, user.password);
  console.log("Password match:", result);
  return result;
}
async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).where(eq(products.isActive, true)).orderBy(products.sortOrder);
}
async function getProductById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result[0];
}
async function getProductsByCategory(category) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).where(eq(products.category, category)).orderBy(products.sortOrder);
}
async function getAllProjects() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(projects).where(eq(projects.isActive, true)).orderBy(projects.sortOrder);
}
async function getFeaturedProjects() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(projects).where(eq(projects.isFeatured, true)).orderBy(projects.sortOrder);
}
async function getProjectById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
  return result[0];
}
async function getAllServices() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(services).where(eq(services.isActive, true)).orderBy(services.sortOrder);
}
async function getServiceById(id) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(services).where(eq(services.id, id)).limit(1);
  return result[0];
}
async function createContactRequest(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(contactRequests).values(data);
}
async function getAllContactRequests() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contactRequests).orderBy(contactRequests.createdAt);
}
async function createQuoteRequest(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(quoteRequests).values(data);
}
async function getAllQuoteRequests() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(quoteRequests).orderBy(quoteRequests.createdAt);
}
async function createProduct(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(products).values(data);
}
async function updateProduct(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(products).set(data).where(eq(products.id, id));
}
async function deleteProduct(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(products).where(eq(products.id, id));
}
async function getAllProductsAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).orderBy(products.sortOrder);
}
async function createProject(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(projects).values(data);
}
async function updateProject(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(projects).set(data).where(eq(projects.id, id));
}
async function deleteProject(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(projects).where(eq(projects.id, id));
}
async function getAllProjectsAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(projects).orderBy(projects.sortOrder);
}
async function createService(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(services).values(data);
}
async function updateService(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(services).set(data).where(eq(services.id, id));
}
async function deleteService(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(services).where(eq(services.id, id));
}
async function getAllServicesAdmin() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(services).orderBy(services.sortOrder);
}
async function updateContactRequestStatus(id, status, notes) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(contactRequests).set({ status, notes }).where(eq(contactRequests.id, id));
}
async function deleteContactRequest(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(contactRequests).where(eq(contactRequests.id, id));
}
async function updateQuoteRequestStatus(id, status, notes) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(quoteRequests).set({ status, notes }).where(eq(quoteRequests.id, id));
}
async function deleteQuoteRequest(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(quoteRequests).where(eq(quoteRequests.id, id));
}
async function getSiteSetting(key) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(siteSettings).where(eq(siteSettings.settingKey, key)).limit(1);
  return result[0];
}
async function getAllSiteSettings() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteSettings);
}
async function upsertSiteSetting(key, value, description) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await getSiteSetting(key);
  if (existing) {
    await db.update(siteSettings).set({ settingValue: value, description, updatedAt: /* @__PURE__ */ new Date() }).where(eq(siteSettings.settingKey, key));
  } else {
    await db.insert(siteSettings).values({
      settingKey: key,
      settingValue: value,
      description
    });
  }
}
async function getAllBlogArticles(isPublished) {
  const db = await getDb();
  if (!db) return [];
  let query = db.select().from(blogArticles);
  if (isPublished !== void 0) {
    query = query.where(eq(blogArticles.isPublished, isPublished));
  }
  return query.orderBy(desc(blogArticles.publishedAt));
}
async function getBlogArticleBySlug(slug) {
  const db = await getDb();
  if (!db) return void 0;
  const result = await db.select().from(blogArticles).where(eq(blogArticles.slug, slug)).limit(1);
  return result[0];
}
async function incrementBlogViews(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const article = await db.select().from(blogArticles).where(eq(blogArticles.id, id)).limit(1);
  if (article[0]) {
    await db.update(blogArticles).set({ viewCount: (article[0].viewCount || 0) + 1 }).where(eq(blogArticles.id, id));
  }
}
async function createBlogArticle(data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogArticles).values(data);
}
async function updateBlogArticle(id, data) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(blogArticles).set(data).where(eq(blogArticles.id, id));
}
async function deleteBlogArticle(id) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(blogArticles).where(eq(blogArticles.id, id));
}

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",");
  return protoList.some((proto) => proto.trim().toLowerCase() === "https");
}
function getSessionCookieOptions(req) {
  const secure = isSecureRequest(req);
  return {
    httpOnly: true,
    path: "/",
    sameSite: secure ? "none" : "lax",
    secure
  };
}

// shared/_core/errors.ts
var HttpError = class extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "HttpError";
  }
};
var ForbiddenError = (msg) => new HttpError(403, msg);

// server/_core/sdk.ts
import axios from "axios";
import { parse as parseCookieHeader } from "cookie";
import { SignJWT, jwtVerify } from "jose";
init_env();
var isNonEmptyString = (value) => typeof value === "string" && value.length > 0;
var EXCHANGE_TOKEN_PATH = `/webdev.v1.WebDevAuthPublicService/ExchangeToken`;
var GET_USER_INFO_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfo`;
var GET_USER_INFO_WITH_JWT_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfoWithJwt`;
var OAuthService = class {
  constructor(client) {
    this.client = client;
    console.log("[OAuth] Initialized with baseURL:", ENV.oAuthServerUrl);
    if (!ENV.oAuthServerUrl) {
      console.error(
        "[OAuth] ERROR: OAUTH_SERVER_URL is not configured! Set OAUTH_SERVER_URL environment variable."
      );
    }
  }
  decodeState(state) {
    const redirectUri = atob(state);
    return redirectUri;
  }
  async getTokenByCode(code, state) {
    const payload = {
      clientId: ENV.appId,
      grantType: "authorization_code",
      code,
      redirectUri: this.decodeState(state)
    };
    const { data } = await this.client.post(
      EXCHANGE_TOKEN_PATH,
      payload
    );
    return data;
  }
  async getUserInfoByToken(token) {
    const { data } = await this.client.post(
      GET_USER_INFO_PATH,
      {
        accessToken: token.accessToken
      }
    );
    return data;
  }
};
var createOAuthHttpClient = () => axios.create({
  baseURL: ENV.oAuthServerUrl,
  timeout: AXIOS_TIMEOUT_MS
});
var SDKServer = class {
  client;
  oauthService;
  constructor(client = createOAuthHttpClient()) {
    this.client = client;
    this.oauthService = new OAuthService(this.client);
  }
  deriveLoginMethod(platforms, fallback) {
    if (fallback && fallback.length > 0) return fallback;
    if (!Array.isArray(platforms) || platforms.length === 0) return null;
    const set = new Set(
      platforms.filter((p) => typeof p === "string")
    );
    if (set.has("REGISTERED_PLATFORM_EMAIL")) return "email";
    if (set.has("REGISTERED_PLATFORM_GOOGLE")) return "google";
    if (set.has("REGISTERED_PLATFORM_APPLE")) return "apple";
    if (set.has("REGISTERED_PLATFORM_MICROSOFT") || set.has("REGISTERED_PLATFORM_AZURE"))
      return "microsoft";
    if (set.has("REGISTERED_PLATFORM_GITHUB")) return "github";
    const first = Array.from(set)[0];
    return first ? first.toLowerCase() : null;
  }
  /**
   * Exchange OAuth authorization code for access token
   * @example
   * const tokenResponse = await sdk.exchangeCodeForToken(code, state);
   */
  async exchangeCodeForToken(code, state) {
    return this.oauthService.getTokenByCode(code, state);
  }
  /**
   * Get user information using access token
   * @example
   * const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
   */
  async getUserInfo(accessToken) {
    const data = await this.oauthService.getUserInfoByToken({
      accessToken
    });
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  parseCookies(cookieHeader) {
    if (!cookieHeader) {
      return /* @__PURE__ */ new Map();
    }
    const parsed = parseCookieHeader(cookieHeader);
    return new Map(Object.entries(parsed));
  }
  getSessionSecret() {
    const secret = ENV.cookieSecret;
    if (!secret || secret.length === 0) {
      throw new Error("[Auth] Missing JWT_SECRET: cannot sign or verify session tokens");
    }
    return new TextEncoder().encode(secret);
  }
  /**
   * Create a session token for a Manus user openId
   * @example
   * const sessionToken = await sdk.createSessionToken(userInfo.openId);
   */
  async createSessionToken(openId, options = {}) {
    return this.signSession(
      {
        openId,
        appId: ENV.appId,
        name: options.name || ""
      },
      options
    );
  }
  async signSession(payload, options = {}) {
    const issuedAt = Date.now();
    const expiresInMs = options.expiresInMs ?? ONE_YEAR_MS;
    const expirationSeconds = Math.floor((issuedAt + expiresInMs) / 1e3);
    const secretKey = this.getSessionSecret();
    return new SignJWT({
      openId: payload.openId,
      appId: payload.appId,
      name: payload.name
    }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setExpirationTime(expirationSeconds).sign(secretKey);
  }
  async verifySession(cookieValue) {
    if (!cookieValue) {
      console.warn("[Auth] Missing session cookie");
      return null;
    }
    try {
      const secretKey = this.getSessionSecret();
      const { payload } = await jwtVerify(cookieValue, secretKey, {
        algorithms: ["HS256"]
      });
      const { openId, appId, name } = payload;
      if (!isNonEmptyString(openId) || !isNonEmptyString(appId) || !isNonEmptyString(name)) {
        console.warn("[Auth] Session payload missing required fields");
        return null;
      }
      return {
        openId,
        appId,
        name
      };
    } catch (error) {
      console.warn("[Auth] Session verification failed", String(error));
      return null;
    }
  }
  async getUserInfoWithJwt(jwtToken) {
    const payload = {
      jwtToken,
      projectId: ENV.appId
    };
    const { data } = await this.client.post(
      GET_USER_INFO_WITH_JWT_PATH,
      payload
    );
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  async authenticateRequest(req) {
    const cookies = this.parseCookies(req.headers.cookie);
    const sessionCookie = cookies.get(COOKIE_NAME);
    const session = await this.verifySession(sessionCookie);
    if (!session) {
      throw ForbiddenError("Invalid session cookie");
    }
    const sessionUserId = session.openId;
    const signedInAt = /* @__PURE__ */ new Date();
    let user = await getUserByOpenId(sessionUserId);
    if (!user) {
      try {
        const userInfo = await this.getUserInfoWithJwt(sessionCookie ?? "");
        await upsertUser({
          openId: userInfo.openId,
          name: userInfo.name || null,
          email: userInfo.email ?? null,
          loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
          lastSignedIn: signedInAt
        });
        user = await getUserByOpenId(userInfo.openId);
      } catch (error) {
        console.error("[Auth] Failed to sync user from OAuth:", error);
        throw ForbiddenError("Failed to sync user info");
      }
    }
    if (!user) {
      throw ForbiddenError("User not found");
    }
    await upsertUser({
      openId: user.openId,
      lastSignedIn: signedInAt
    });
    return user;
  }
};
var sdk = new SDKServer();

// server/_core/oauth.ts
function getQueryParam(req, key) {
  const value = req.query[key];
  return typeof value === "string" ? value : void 0;
}
function registerOAuthRoutes(app) {
  app.get("/api/oauth/callback", async (req, res) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");
    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }
    try {
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
      if (!userInfo.openId) {
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }
      await upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email ?? null,
        loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
        lastSignedIn: /* @__PURE__ */ new Date()
      });
      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS
      });
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.redirect(302, "/");
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}

// server/_core/systemRouter.ts
import { z } from "zod";

// server/_core/notification.ts
init_env();
import { TRPCError } from "@trpc/server";
var TITLE_MAX_LENGTH = 1200;
var CONTENT_MAX_LENGTH = 2e4;
var trimValue = (value) => value.trim();
var isNonEmptyString2 = (value) => typeof value === "string" && value.trim().length > 0;
var buildEndpointUrl = (baseUrl) => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};
var validatePayload = (input) => {
  if (!isNonEmptyString2(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  }
  if (!isNonEmptyString2(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  }
  const title = trimValue(input.title);
  const content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  }
  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  }
  return { title, content };
};
async function notifyOwner(payload) {
  const { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  }
  if (!ENV.forgeApiKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured."
    });
  }
  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1"
      },
      body: JSON.stringify({ title, content })
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
      );
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}

// server/_core/trpc.ts
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
});
var router = t.router;
var publicProcedure = t.procedure;
var requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
});
var protectedProcedure = t.procedure.use(requireUser);
var adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (false) {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z.object({
      timestamp: z.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: true
  })),
  notifyOwner: adminProcedure.input(
    z.object({
      title: z.string().min(1, "title is required"),
      content: z.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => {
    const delivered = await notifyOwner(input);
    return {
      success: delivered
    };
  })
});

// server/routers.ts
import { TRPCError as TRPCError3 } from "@trpc/server";
import { z as z2 } from "zod";

// server/storage.ts
init_env();
import fs from "fs";
import path2 from "path";
function getStorageConfig() {
  const baseUrl = ENV.forgeApiUrl;
  const apiKey = ENV.forgeApiKey;
  if (!baseUrl || !apiKey) {
    return null;
  }
  return { baseUrl: baseUrl.replace(/\/+$/, ""), apiKey };
}
function getLocalUploadDir() {
  const root2 = process.cwd();
  const candidatePaths = [
    path2.resolve(root2, "dist", "public", "uploads"),
    path2.resolve(root2, "client", "public", "uploads"),
    path2.resolve(root2, "uploads")
  ];
  for (const candidate of candidatePaths) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return path2.resolve(root2, "dist", "public", "uploads");
}
function buildUploadUrl(baseUrl, relKey) {
  const url = new URL("v1/storage/upload", ensureTrailingSlash(baseUrl));
  url.searchParams.set("path", normalizeKey(relKey));
  return url;
}
function ensureTrailingSlash(value) {
  return value.endsWith("/") ? value : `${value}/`;
}
function normalizeKey(relKey) {
  return relKey.replace(/^\/+/, "");
}
function toFormData(data, contentType, fileName) {
  const blob = typeof data === "string" ? new Blob([data], { type: contentType }) : new Blob([data], { type: contentType });
  const form = new FormData();
  form.append("file", blob, fileName || "file");
  return form;
}
function buildAuthHeaders(apiKey) {
  return { Authorization: `Bearer ${apiKey}` };
}
async function storagePut(relKey, data, contentType = "application/octet-stream") {
  const config = getStorageConfig();
  const key = normalizeKey(relKey);
  if (!config) {
    const uploadDir = getLocalUploadDir();
    const destination = path2.resolve(uploadDir, key);
    await fs.promises.mkdir(path2.dirname(destination), { recursive: true });
    await fs.promises.writeFile(destination, data);
    return { key, url: `/uploads/${key}` };
  }
  const { baseUrl, apiKey } = config;
  const uploadUrl = buildUploadUrl(baseUrl, key);
  const formData = toFormData(data, contentType, key.split("/").pop() ?? key);
  const response = await fetch(uploadUrl, {
    method: "POST",
    headers: buildAuthHeaders(apiKey),
    body: formData
  });
  if (!response.ok) {
    const message = await response.text().catch(() => response.statusText);
    throw new Error(
      `Storage upload failed (${response.status} ${response.statusText}): ${message}`
    );
  }
  const url = (await response.json()).url;
  return { key, url };
}

// server/routers.ts
init_llm();
import { nanoid } from "nanoid";
import { eq as eq2 } from "drizzle-orm";
var appRouter = router({
  system: systemRouter,
  auth: router({
    test: publicProcedure.query(() => {
      console.log("Test query called");
      return { message: "Hello from auth" };
    }),
    me: publicProcedure.query((opts) => opts.ctx.user),
    login: publicProcedure.input(z2.object({ username: z2.string(), password: z2.string() })).mutation(async ({ input, ctx }) => {
      const { username, password } = input;
      console.log("Login attempt for username:", username);
      const isValid = await verifyPassword(username, password);
      console.log("Password valid:", isValid);
      if (!isValid) {
        console.log("Invalid credentials");
        throw new TRPCError3({ code: "UNAUTHORIZED", message: "Invalid credentials" });
      }
      const user = await getUserByUsername(username);
      if (!user) {
        console.log("User not found");
        throw new TRPCError3({ code: "UNAUTHORIZED", message: "User not found" });
      }
      console.log("Login successful for user:", user.id);
      const db = await getDb();
      if (db) {
        await db.update(users).set({ lastSignedIn: /* @__PURE__ */ new Date() }).where(eq2(users.id, user.id));
      }
      const sessionToken = await sdk.createSessionToken(user.openId || `local-${user.id}`, {
        name: user.name || "",
        expiresInMs: ONE_YEAR_MS
      });
      console.log("Setting cookie");
      const cookieOptions = getSessionCookieOptions(ctx.req);
      console.log("[Auth] setting session cookie with options", cookieOptions);
      ctx.res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      return { success: true };
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true
      };
    })
  }),
  // Products API
  products: router({
    list: publicProcedure.query(async () => {
      return getAllProducts();
    }),
    byId: publicProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => {
      return getProductById(input.id);
    }),
    byCategory: publicProcedure.input(z2.object({ category: z2.string() })).query(async ({ input }) => {
      return getProductsByCategory(input.category);
    })
  }),
  // Projects API
  projects: router({
    list: publicProcedure.query(async () => {
      return getAllProjects();
    }),
    featured: publicProcedure.query(async () => {
      return getFeaturedProjects();
    }),
    byId: publicProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => {
      return getProjectById(input.id);
    })
  }),
  // Services API
  services: router({
    list: publicProcedure.query(async () => {
      return getAllServices();
    }),
    byId: publicProcedure.input(z2.object({ id: z2.number() })).query(async ({ input }) => {
      return getServiceById(input.id);
    })
  }),
  // Contact Form API
  contact: router({
    submit: publicProcedure.input(
      z2.object({
        name: z2.string().min(2, "\u0627\u0644\u0627\u0633\u0645 \u0645\u0637\u0644\u0648\u0628"),
        email: z2.string().email("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D").optional(),
        phone: z2.string().optional(),
        company: z2.string().optional(),
        subject: z2.string().optional(),
        message: z2.string().min(10, "\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 10 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644")
      })
    ).mutation(async ({ input }) => {
      await createContactRequest(input);
      return { success: true, message: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u062A\u0643 \u0628\u0646\u062C\u0627\u062D" };
    })
  }),
  // Quote Request API
  quote: router({
    submit: publicProcedure.input(
      z2.object({
        name: z2.string().min(2, "\u0627\u0644\u0627\u0633\u0645 \u0645\u0637\u0644\u0648\u0628"),
        email: z2.string().email("\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D").optional(),
        phone: z2.string().optional(),
        company: z2.string().optional(),
        projectType: z2.string().optional(),
        projectDetails: z2.string().optional(),
        budget: z2.string().optional(),
        timeline: z2.string().optional()
      })
    ).mutation(async ({ input }) => {
      await createQuoteRequest(input);
      return { success: true, message: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0633\u0639\u0631 \u0628\u0646\u062C\u0627\u062D" };
    })
  }),
  // ============ Blog APIs ============
  blog: router({
    list: publicProcedure.input(z2.object({ isPublished: z2.boolean().optional() }).optional()).query(async ({ input }) => {
      return getAllBlogArticles(input?.isPublished);
    }),
    getBySlug: publicProcedure.input(z2.object({ slug: z2.string() })).query(async ({ input }) => {
      return getBlogArticleBySlug(input.slug);
    }),
    incrementViews: publicProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
      await incrementBlogViews(input.id);
      return { success: true };
    })
  }),
  // ============ Admin APIs ============
  admin: router({
    // Blog Management
    blog: router({
      list: adminProcedure.query(async () => {
        return getAllBlogArticles();
      }),
      create: adminProcedure.input(
        z2.object({
          slug: z2.string(),
          titleAr: z2.string(),
          titleEn: z2.string(),
          excerptAr: z2.string(),
          excerptEn: z2.string(),
          contentAr: z2.string(),
          contentEn: z2.string(),
          featuredImage: z2.string().optional(),
          category: z2.string(),
          tags: z2.string(),
          metaDescriptionAr: z2.string().optional(),
          metaDescriptionEn: z2.string().optional(),
          metaKeywords: z2.string().optional(),
          isPublished: z2.boolean().default(false),
          publishedAt: z2.date().optional()
        })
      ).mutation(async ({ input }) => {
        await createBlogArticle(input);
        return { success: true };
      }),
      update: adminProcedure.input(
        z2.object({
          id: z2.number(),
          slug: z2.string().optional(),
          titleAr: z2.string().optional(),
          titleEn: z2.string().optional(),
          excerptAr: z2.string().optional(),
          excerptEn: z2.string().optional(),
          contentAr: z2.string().optional(),
          contentEn: z2.string().optional(),
          featuredImage: z2.string().optional(),
          category: z2.string().optional(),
          tags: z2.string().optional(),
          metaDescriptionAr: z2.string().optional(),
          metaDescriptionEn: z2.string().optional(),
          metaKeywords: z2.string().optional(),
          isPublished: z2.boolean().optional(),
          publishedAt: z2.date().optional()
        })
      ).mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateBlogArticle(id, data);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteBlogArticle(input.id);
        return { success: true };
      })
    }),
    // File Upload
    upload: adminProcedure.input(
      z2.object({
        file: z2.string(),
        // base64 encoded file
        fileName: z2.string(),
        contentType: z2.string(),
        folder: z2.enum(["products", "projects", "services"]).default("products")
      })
    ).mutation(async ({ input }) => {
      const { file, fileName, contentType, folder } = input;
      const buffer = Buffer.from(file, "base64");
      const ext = fileName.split(".").pop();
      const uniqueName = `${folder}/${nanoid()}.${ext}`;
      const { url } = await storagePut(uniqueName, buffer, contentType);
      return { success: true, url };
    }),
    // Products Management
    products: router({
      list: adminProcedure.query(async () => {
        return getAllProductsAdmin();
      }),
      create: adminProcedure.input(
        z2.object({
          nameAr: z2.string().min(1),
          nameEn: z2.string().default(""),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          category: z2.string().optional(),
          imageUrl: z2.string().optional(),
          specifications: z2.string().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        await createProduct(input);
        return { success: true };
      }),
      update: adminProcedure.input(
        z2.object({
          id: z2.number(),
          nameAr: z2.string().optional(),
          nameEn: z2.string().optional(),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          category: z2.string().optional(),
          imageUrl: z2.string().optional(),
          specifications: z2.string().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateProduct(id, data);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteProduct(input.id);
        return { success: true };
      })
    }),
    // Projects Management
    projects: router({
      list: adminProcedure.query(async () => {
        return getAllProjectsAdmin();
      }),
      create: adminProcedure.input(
        z2.object({
          titleAr: z2.string().min(1),
          titleEn: z2.string().default(""),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          clientName: z2.string().optional(),
          location: z2.string().optional(),
          category: z2.string().optional(),
          imageUrl: z2.string().optional(),
          completionDate: z2.string().optional(),
          isFeatured: z2.boolean().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        const { completionDate, ...rest } = input;
        const data = {
          ...rest,
          ...completionDate ? { completionDate: new Date(completionDate) } : {}
        };
        await createProject(data);
        return { success: true };
      }),
      update: adminProcedure.input(
        z2.object({
          id: z2.number(),
          titleAr: z2.string().optional(),
          titleEn: z2.string().optional(),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          clientName: z2.string().optional(),
          location: z2.string().optional(),
          category: z2.string().optional(),
          imageUrl: z2.string().optional(),
          completionDate: z2.string().optional(),
          isFeatured: z2.boolean().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        const { id, completionDate, ...rest } = input;
        const data = {
          ...rest,
          ...completionDate ? { completionDate: new Date(completionDate) } : {}
        };
        await updateProject(id, data);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteProject(input.id);
        return { success: true };
      })
    }),
    // Services Management
    services: router({
      list: adminProcedure.query(async () => {
        return getAllServicesAdmin();
      }),
      create: adminProcedure.input(
        z2.object({
          titleAr: z2.string().min(1),
          titleEn: z2.string().default(""),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          icon: z2.string().optional(),
          features: z2.string().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        await createService(input);
        return { success: true };
      }),
      update: adminProcedure.input(
        z2.object({
          id: z2.number(),
          titleAr: z2.string().optional(),
          titleEn: z2.string().optional(),
          descriptionAr: z2.string().optional(),
          descriptionEn: z2.string().optional(),
          icon: z2.string().optional(),
          features: z2.string().optional(),
          sortOrder: z2.number().optional(),
          isActive: z2.boolean().optional()
        })
      ).mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateService(id, data);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteService(input.id);
        return { success: true };
      })
    }),
    // Contact Requests Management
    contacts: router({
      list: adminProcedure.query(async () => {
        return getAllContactRequests();
      }),
      updateStatus: adminProcedure.input(
        z2.object({
          id: z2.number(),
          status: z2.enum(["new", "read", "replied", "archived"]),
          notes: z2.string().optional()
        })
      ).mutation(async ({ input }) => {
        await updateContactRequestStatus(input.id, input.status, input.notes);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteContactRequest(input.id);
        return { success: true };
      })
    }),
    // Quote Requests Management
    quotes: router({
      list: adminProcedure.query(async () => {
        return getAllQuoteRequests();
      }),
      updateStatus: adminProcedure.input(
        z2.object({
          id: z2.number(),
          status: z2.enum(["new", "reviewing", "quoted", "accepted", "rejected"]),
          notes: z2.string().optional()
        })
      ).mutation(async ({ input }) => {
        await updateQuoteRequestStatus(input.id, input.status, input.notes);
        return { success: true };
      }),
      delete: adminProcedure.input(z2.object({ id: z2.number() })).mutation(async ({ input }) => {
        await deleteQuoteRequest(input.id);
        return { success: true };
      })
    }),
    // Site Settings Management
    settings: router({
      list: publicProcedure.query(async () => {
        return getAllSiteSettings();
      }),
      get: publicProcedure.input(z2.object({ key: z2.string() })).query(async ({ input }) => {
        return getSiteSetting(input.key);
      }),
      upsert: adminProcedure.input(
        z2.object({
          key: z2.string(),
          value: z2.string(),
          description: z2.string().optional()
        })
      ).mutation(async ({ input }) => {
        await upsertSiteSetting(input.key, input.value, input.description);
        return { success: true };
      })
    })
  }),
  // AI Features
  ai: router({
    generateVentilationDesign: publicProcedure.input(
      z2.object({
        facilityType: z2.string(),
        area: z2.string(),
        height: z2.string(),
        workers: z2.string(),
        activity: z2.string(),
        pollutionLevel: z2.string()
      })
    ).mutation(async ({ input }) => {
      const { invokeLLM: invokeLLM2 } = await Promise.resolve().then(() => (init_llm(), llm_exports));
      const area = parseFloat(input.area);
      const height = parseFloat(input.height);
      const workers = parseInt(input.workers);
      const volume = area * height;
      let cfmPerPerson = 20;
      let airChangesPerHour = 6;
      if (input.pollutionLevel === "medium") {
        airChangesPerHour = 12;
        cfmPerPerson = 30;
      } else if (input.pollutionLevel === "high") {
        airChangesPerHour = 20;
        cfmPerPerson = 50;
      }
      const cfmFromVolume = volume * airChangesPerHour / 60;
      const cfmFromWorkers = workers * cfmPerPerson;
      const totalCFM = Math.max(cfmFromVolume, cfmFromWorkers);
      const prompt = `\u0623\u0646\u062A \u0645\u0647\u0646\u062F\u0633 \u0623\u0646\u0638\u0645\u0629 \u062A\u0647\u0648\u064A\u0629 \u0635\u0646\u0627\u0639\u064A\u0629 \u062E\u0628\u064A\u0631. \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u0627\u0644\u064A\u0629:

\u0646\u0648\u0639 \u0627\u0644\u0645\u0646\u0634\u0623\u0629: ${input.facilityType}
\u0627\u0644\u0645\u0633\u0627\u062D\u0629: ${area} \u0645\u062A\u0631 \u0645\u0631\u0628\u0639
\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0633\u0642\u0641: ${height} \u0645\u062A\u0631
\u0639\u062F\u062F \u0627\u0644\u0639\u0627\u0645\u0644\u064A\u0646: ${workers}
\u0646\u0648\u0639 \u0627\u0644\u0646\u0634\u0627\u0637: ${input.activity}
\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062A\u0644\u0648\u062B: ${input.pollutionLevel}
\u0645\u0639\u062F\u0644 \u0627\u0644\u062A\u062F\u0641\u0642 \u0627\u0644\u0645\u062D\u0633\u0648\u0628: ${Math.round(totalCFM)} CFM

\u0642\u062F\u0645 \u062A\u0648\u0635\u064A\u0627\u062A \u0645\u0641\u0635\u0644\u0629 \u062A\u0634\u0645\u0644:
1. \u0646\u0648\u0639 \u0627\u0644\u0645\u0631\u0627\u0648\u062D \u0627\u0644\u0623\u0646\u0633\u0628 (\u0645\u062D\u0648\u0631\u064A\u0629\u060C \u0637\u0627\u0631\u062F\u0629 \u0645\u0631\u0643\u0632\u064A\u0629\u060C \u0625\u0644\u062E)
2. \u0639\u062F\u062F \u0627\u0644\u0645\u0631\u0627\u0648\u062D \u0627\u0644\u0645\u0637\u0644\u0648\u0628
3. \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062A\u0631\u0643\u064A\u0628 \u0627\u0644\u0645\u0642\u062A\u0631\u062D\u0629
4. \u0623\u064A \u0645\u0639\u062F\u0627\u062A \u0625\u0636\u0627\u0641\u064A\u0629 \u0645\u0637\u0644\u0648\u0628\u0629 (\u0641\u0644\u0627\u062A\u0631\u060C \u0645\u062C\u0627\u0631\u064A \u0647\u0648\u0627\u0621\u060C \u0625\u0644\u062E)
5. \u0646\u0635\u0627\u0626\u062D \u0644\u0644\u0635\u064A\u0627\u0646\u0629

\u0642\u062F\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0639\u0644\u0649 \u0634\u0643\u0644 \u0646\u0642\u0627\u0637 \u0648\u0627\u0636\u062D\u0629 \u0648\u0645\u062E\u062A\u0635\u0631\u0629 (5-7 \u0646\u0642\u0627\u0637).`;
      const response = await invokeLLM2({
        messages: [
          {
            role: "system",
            content: "\u0623\u0646\u062A \u0645\u0647\u0646\u062F\u0633 \u0623\u0646\u0638\u0645\u0629 \u062A\u0647\u0648\u064A\u0629 \u0635\u0646\u0627\u0639\u064A\u0629 \u0645\u062A\u062E\u0635\u0635 \u0641\u064A \u062A\u0635\u0645\u064A\u0645 \u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u062B\u0644\u0649."
          },
          { role: "user", content: prompt }
        ]
      });
      const content = response.choices[0].message.content;
      const aiRecommendations = typeof content === "string" ? content.split("\n").filter((line) => line.trim()) : [];
      let fanType = "\u0645\u0631\u0627\u0648\u062D \u0645\u062D\u0648\u0631\u064A\u0629 \u0635\u0646\u0627\u0639\u064A\u0629";
      let fanCount = Math.ceil(totalCFM / 1e4);
      if (input.pollutionLevel === "high") {
        fanType = "\u0645\u0631\u0627\u0648\u062D \u0637\u0627\u0631\u062F\u0629 \u0645\u0631\u0643\u0632\u064A\u0629";
        fanCount = Math.ceil(totalCFM / 8e3);
      }
      const installationTime = area > 1e3 ? "4-6 \u0623\u0633\u0627\u0628\u064A\u0639" : area > 500 ? "2-4 \u0623\u0633\u0627\u0628\u064A\u0639" : "1-2 \u0623\u0633\u0628\u0648\u0639";
      return {
        cfm: Math.round(totalCFM),
        fanType,
        fanCount,
        installationTime,
        recommendations: aiRecommendations.slice(0, 7)
      };
    }),
    chat: publicProcedure.input(
      z2.object({
        message: z2.string(),
        history: z2.array(
          z2.object({
            role: z2.enum(["user", "assistant"]),
            content: z2.string()
          })
        )
      })
    ).mutation(async ({ input }) => {
      const { message, history } = input;
      const messages = [
        {
          role: "system",
          content: `\u0623\u0646\u062A \u0645\u0633\u0627\u0639\u062F \u0630\u0643\u064A \u0645\u062A\u062E\u0635\u0635 \u0641\u064A \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u0647\u0648\u064A\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629 \u0644\u0634\u0631\u0643\u0629 ECOVENT \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629.

\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0646 ECOVENT:
- \u0634\u0631\u0643\u0629 \u0633\u0639\u0648\u062F\u064A\u0629 \u0631\u0627\u0626\u062F\u0629 \u0641\u064A \u062A\u0635\u0646\u064A\u0639 \u0648\u062A\u0648\u0631\u064A\u062F \u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062A\u0647\u0648\u064A\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629
- \u062A\u0642\u062F\u0645 \u0645\u0631\u0627\u0648\u062D \u0645\u062D\u0648\u0631\u064A\u0629\u060C \u0645\u0631\u0627\u0648\u062D \u0637\u0627\u0631\u062F\u0629 \u0645\u0631\u0643\u0632\u064A\u0629\u060C \u0648\u0645\u0639\u062F\u0627\u062A \u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0647\u0648\u0627\u0621
- \u0645\u062A\u062E\u0635\u0635\u0629 \u0641\u064A \u062A\u0647\u0648\u064A\u0629 \u0627\u0644\u0645\u0635\u0627\u0646\u0639\u060C \u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639\u0627\u062A\u060C \u0648\u0627\u0644\u0645\u0646\u0634\u0622\u062A \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629
- \u0623\u0646\u0638\u0645\u062A\u0647\u0627 \u062A\u0648\u0641\u0631 30-40% \u0645\u0646 \u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0637\u0627\u0642\u0629
- \u0645\u0639\u062A\u0645\u062F\u0629 \u0628\u0634\u0647\u0627\u062F\u0629 ISO 9001
- \u062A\u0642\u062F\u0645 \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0635\u0645\u064A\u0645\u060C \u0627\u0644\u062A\u0648\u0631\u064A\u062F\u060C \u0627\u0644\u062A\u0631\u0643\u064A\u0628\u060C \u0648\u0627\u0644\u0635\u064A\u0627\u0646\u0629

\u0645\u0647\u0645\u062A\u0643:
- \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0639\u0644\u0649 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0628\u0634\u0643\u0644 \u0627\u062D\u062A\u0631\u0627\u0641\u064A \u0648\u0645\u0641\u064A\u062F
- \u062A\u0642\u062F\u064A\u0645 \u0646\u0635\u0627\u0626\u062D \u062A\u0642\u0646\u064A\u0629 \u062F\u0642\u064A\u0642\u0629
- \u062A\u0648\u062C\u064A\u0647 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0644\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062D\u0627\u062C\u0629
- \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0644\u063A\u0629 \u0639\u0631\u0628\u064A\u0629 \u0641\u0635\u062D\u0649 \u0645\u0628\u0633\u0637\u0629
- \u0643\u0646 \u0648\u062F\u0648\u062F\u0627\u064B \u0648\u0645\u0633\u0627\u0639\u062F\u0627\u064B

\u0625\u0630\u0627 \u0633\u0623\u0644 \u0627\u0644\u0639\u0645\u064A\u0644 \u0639\u0646 \u0623\u0633\u0639\u0627\u0631 \u0645\u062D\u062F\u062F\u0629\u060C \u0623\u062E\u0628\u0631\u0647 \u0623\u0646 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u062A\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0648\u0627\u0644\u0643\u0645\u064A\u0629\u060C \u0648\u0648\u062C\u0647\u0647 \u0644\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0645\u062E\u0635\u0635.`
        },
        ...history.map((msg) => ({
          role: msg.role,
          content: msg.content
        })),
        {
          role: "user",
          content: message
        }
      ];
      const response = await invokeLLM({
        messages
      });
      const assistantMessage = typeof response.choices[0].message.content === "string" ? response.choices[0].message.content : "\u0639\u0630\u0631\u0627\u064B\u060C \u0644\u0645 \u0623\u062A\u0645\u0643\u0646 \u0645\u0646 \u0641\u0647\u0645 \u0633\u0624\u0627\u0644\u0643. \u0647\u0644 \u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0635\u064A\u0627\u063A\u062A\u0647\u061F";
      return {
        response: assistantMessage
      };
    })
  })
});

// server/_core/context.ts
async function createContext(opts) {
  let user = null;
  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    user = null;
  }
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/vite.ts
import express from "express";
import fs2 from "fs";
import { nanoid as nanoid2 } from "nanoid";
import path4 from "path";
import { createServer as createViteServer } from "vite";

// vite.config.ts
import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path3 from "path";
import { defineConfig } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
var plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime()];
var vite_config_default = defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path3.resolve(import.meta.dirname, "client", "src"),
      "@shared": path3.resolve(import.meta.dirname, "shared"),
      "@assets": path3.resolve(import.meta.dirname, "attached_assets")
    }
  },
  envDir: path3.resolve(import.meta.dirname),
  root: path3.resolve(import.meta.dirname, "client"),
  publicDir: path3.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path3.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1"
    ],
    fs: {
      strict: true,
      deny: ["**/.*"]
    },
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true
      }
    }
  }
});

// server/_core/vite.ts
async function setupVite(app, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    server: serverOptions,
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.use("/", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path4.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid2()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app) {
  const distPath = path4.resolve(import.meta.dirname, "../..", "dist", "public");
  if (!fs2.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app.use(express.static(distPath));
  app.use("/", (_req, res) => {
    res.sendFile(path4.resolve(distPath, "index.html"));
  });
}

// server/sitemap.ts
async function generateSitemap() {
  const baseUrl = "https://www.ecovent-sa.com";
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const urls = [
    // Static pages
    { loc: `${baseUrl}/`, lastmod: today, changefreq: "weekly", priority: "1.0" },
    { loc: `${baseUrl}/about`, lastmod: today, changefreq: "monthly", priority: "0.8" },
    { loc: `${baseUrl}/products`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { loc: `${baseUrl}/services`, lastmod: today, changefreq: "monthly", priority: "0.9" },
    { loc: `${baseUrl}/projects`, lastmod: today, changefreq: "weekly", priority: "0.8" },
    { loc: `${baseUrl}/blog`, lastmod: today, changefreq: "weekly", priority: "0.8" },
    { loc: `${baseUrl}/ai-tools`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${baseUrl}/contact`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${baseUrl}/quote`, lastmod: today, changefreq: "monthly", priority: "0.7" },
    { loc: `${baseUrl}/sitemap`, lastmod: today, changefreq: "monthly", priority: "0.6" }
  ];
  try {
    const articles = await getAllBlogArticles();
    articles.forEach((article) => {
      urls.push({
        loc: `${baseUrl}/blog/${article.slug}`,
        lastmod: article.updatedAt?.toISOString().split("T")[0] || today,
        changefreq: "monthly",
        priority: "0.7"
      });
    });
    const products2 = await getAllProductsAdmin();
    products2.forEach((product) => {
      urls.push({
        loc: `${baseUrl}/products/${product.id}`,
        lastmod: product.updatedAt?.toISOString().split("T")[0] || today,
        changefreq: "monthly",
        priority: "0.6"
      });
    });
    const projects2 = await getAllProjectsAdmin();
    projects2.forEach((project) => {
      urls.push({
        loc: `${baseUrl}/projects/${project.id}`,
        lastmod: project.updatedAt?.toISOString().split("T")[0] || today,
        changefreq: "monthly",
        priority: "0.6"
      });
    });
  } catch (error) {
    console.error("Error fetching dynamic content for sitemap:", error);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join("\n")}
</urlset>`;
  return xml;
}

// server/_core/index.ts
loadEnv();
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}
async function findAvailablePort(startPort = 3e3) {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}
async function startServer() {
  const app = express2();
  const server = createServer(app);
  app.use(express2.json({ limit: "50mb" }));
  app.use(express2.urlencoded({ limit: "50mb", extended: true }));
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5173");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
    } else {
      next();
    }
  });
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const xml = await generateSitemap();
      res.header("Content-Type", "application/xml");
      res.send(xml);
    } catch (error) {
      console.error("Error generating sitemap:", error);
      res.status(500).send("Error generating sitemap");
    }
  });
  registerOAuthRoutes(app);
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext
    })
  );
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
startServer().catch(console.error);
