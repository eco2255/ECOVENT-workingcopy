const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/info-OMHHGYJF-BBHDdsQO.js","assets/chunk-K5T4RW27-CUIEjS76.js","assets/chunk-C8Uo-Twj.js","assets/isEmpty-D30FoUIf.js","assets/_baseFor-CeNSxkun.js","assets/reduce-B2NpEdgo.js","assets/flatten-DnOferUO.js","assets/chunk-KGLVRYIC-BHRSSH4L.js","assets/packet-4T2RLAQJ-DCIbJMxJ.js","assets/chunk-FOC6F5B3-CJBao4X1.js","assets/pie-ZZUOXDRM-Avz_IV3T.js","assets/chunk-AA7GKIK3-tarKKLC8.js","assets/treeView-SZITEDCU-CDqZodiQ.js","assets/chunk-ORNJ4GCN-Dw8fa3Sd.js","assets/architecture-YZFGNWBL-YdsCTGja.js","assets/chunk-7N4EOEYR-FQqoVdUQ.js","assets/gitGraph-7Q5UKJZL-4F26bnc-.js","assets/chunk-67CJDMHE-L6o5o5L1.js","assets/radar-PYXPWWZC-CoIZSUUx.js","assets/chunk-2KRD3SAO-KgKd_opa.js","assets/treemap-W4RFUUIX-ClSzHQbC.js","assets/chunk-LIHQZDEY-BEmrbLcZ.js","assets/wardley-RL74JXVD-DcZw0IdE.js","assets/chunk-CIAEETIT-BgmoQjq1.js"])))=>i.map(i=>d[i]);
import { a as __vitePreload } from "./index-CeubscjK.js";
import { m as __name } from "./chunk-K5T4RW27-CUIEjS76.js";
import "./chunk-7N4EOEYR-FQqoVdUQ.js";
import "./chunk-67CJDMHE-L6o5o5L1.js";
import "./chunk-KGLVRYIC-BHRSSH4L.js";
import "./chunk-FOC6F5B3-CJBao4X1.js";
import "./chunk-AA7GKIK3-tarKKLC8.js";
import "./chunk-2KRD3SAO-KgKd_opa.js";
import "./chunk-ORNJ4GCN-Dw8fa3Sd.js";
import "./chunk-LIHQZDEY-BEmrbLcZ.js";
import "./chunk-CIAEETIT-BgmoQjq1.js";
//#region node_modules/.pnpm/@mermaid-js+parser@1.1.0/node_modules/@mermaid-js/parser/dist/mermaid-parser.core.mjs
var parsers = {};
var initializers = {
	info: /* @__PURE__ */ __name(async () => {
		const { createInfoServices: createInfoServices2 } = await __vitePreload(async () => {
			const { createInfoServices: createInfoServices2 } = await import("./info-OMHHGYJF-BBHDdsQO.js");
			return { createInfoServices: createInfoServices2 };
		}, __vite__mapDeps([0,1,2,3,4,5,6,7]));
		parsers.info = createInfoServices2().Info.parser.LangiumParser;
	}, "info"),
	packet: /* @__PURE__ */ __name(async () => {
		const { createPacketServices: createPacketServices2 } = await __vitePreload(async () => {
			const { createPacketServices: createPacketServices2 } = await import("./packet-4T2RLAQJ-DCIbJMxJ.js");
			return { createPacketServices: createPacketServices2 };
		}, __vite__mapDeps([8,1,2,3,4,5,6,9]));
		parsers.packet = createPacketServices2().Packet.parser.LangiumParser;
	}, "packet"),
	pie: /* @__PURE__ */ __name(async () => {
		const { createPieServices: createPieServices2 } = await __vitePreload(async () => {
			const { createPieServices: createPieServices2 } = await import("./pie-ZZUOXDRM-Avz_IV3T.js");
			return { createPieServices: createPieServices2 };
		}, __vite__mapDeps([10,1,2,3,4,5,6,11]));
		parsers.pie = createPieServices2().Pie.parser.LangiumParser;
	}, "pie"),
	treeView: /* @__PURE__ */ __name(async () => {
		const { createTreeViewServices: createTreeViewServices2 } = await __vitePreload(async () => {
			const { createTreeViewServices: createTreeViewServices2 } = await import("./treeView-SZITEDCU-CDqZodiQ.js");
			return { createTreeViewServices: createTreeViewServices2 };
		}, __vite__mapDeps([12,1,2,3,4,5,6,13]));
		parsers.treeView = createTreeViewServices2().TreeView.parser.LangiumParser;
	}, "treeView"),
	architecture: /* @__PURE__ */ __name(async () => {
		const { createArchitectureServices: createArchitectureServices2 } = await __vitePreload(async () => {
			const { createArchitectureServices: createArchitectureServices2 } = await import("./architecture-YZFGNWBL-YdsCTGja.js");
			return { createArchitectureServices: createArchitectureServices2 };
		}, __vite__mapDeps([14,1,2,3,4,5,6,15]));
		parsers.architecture = createArchitectureServices2().Architecture.parser.LangiumParser;
	}, "architecture"),
	gitGraph: /* @__PURE__ */ __name(async () => {
		const { createGitGraphServices: createGitGraphServices2 } = await __vitePreload(async () => {
			const { createGitGraphServices: createGitGraphServices2 } = await import("./gitGraph-7Q5UKJZL-4F26bnc-.js");
			return { createGitGraphServices: createGitGraphServices2 };
		}, __vite__mapDeps([16,1,2,3,4,5,6,17]));
		parsers.gitGraph = createGitGraphServices2().GitGraph.parser.LangiumParser;
	}, "gitGraph"),
	radar: /* @__PURE__ */ __name(async () => {
		const { createRadarServices: createRadarServices2 } = await __vitePreload(async () => {
			const { createRadarServices: createRadarServices2 } = await import("./radar-PYXPWWZC-CoIZSUUx.js");
			return { createRadarServices: createRadarServices2 };
		}, __vite__mapDeps([18,1,2,3,4,5,6,19]));
		parsers.radar = createRadarServices2().Radar.parser.LangiumParser;
	}, "radar"),
	treemap: /* @__PURE__ */ __name(async () => {
		const { createTreemapServices: createTreemapServices2 } = await __vitePreload(async () => {
			const { createTreemapServices: createTreemapServices2 } = await import("./treemap-W4RFUUIX-ClSzHQbC.js");
			return { createTreemapServices: createTreemapServices2 };
		}, __vite__mapDeps([20,1,2,3,4,5,6,21]));
		parsers.treemap = createTreemapServices2().Treemap.parser.LangiumParser;
	}, "treemap"),
	wardley: /* @__PURE__ */ __name(async () => {
		const { createWardleyServices: createWardleyServices2 } = await __vitePreload(async () => {
			const { createWardleyServices: createWardleyServices2 } = await import("./wardley-RL74JXVD-DcZw0IdE.js");
			return { createWardleyServices: createWardleyServices2 };
		}, __vite__mapDeps([22,1,2,3,4,5,6,23]));
		parsers.wardley = createWardleyServices2().Wardley.parser.LangiumParser;
	}, "wardley")
};
async function parse(diagramType, text) {
	const initializer = initializers[diagramType];
	if (!initializer) throw new Error(`Unknown diagram type: ${diagramType}`);
	if (!parsers[diagramType]) await initializer();
	const result = parsers[diagramType].parse(text);
	if (result.lexerErrors.length > 0 || result.parserErrors.length > 0) throw new MermaidParseError(result);
	return result.value;
}
__name(parse, "parse");
var MermaidParseError = class extends Error {
	constructor(result) {
		const lexerErrors = result.lexerErrors.map((err) => {
			return `Lexer error on line ${err.line !== void 0 && !isNaN(err.line) ? err.line : "?"}, column ${err.column !== void 0 && !isNaN(err.column) ? err.column : "?"}: ${err.message}`;
		}).join("\n");
		const parserErrors = result.parserErrors.map((err) => {
			return `Parse error on line ${err.token.startLine !== void 0 && !isNaN(err.token.startLine) ? err.token.startLine : "?"}, column ${err.token.startColumn !== void 0 && !isNaN(err.token.startColumn) ? err.token.startColumn : "?"}: ${err.message}`;
		}).join("\n");
		super(`Parsing failed: ${lexerErrors} ${parserErrors}`);
		this.result = result;
	}
	static {
		__name(this, "MermaidParseError");
	}
};
//#endregion
export { parse as t };
