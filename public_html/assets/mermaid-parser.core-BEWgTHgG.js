const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/info-OMHHGYJF-VWDtmoex.js","assets/chunk-K5T4RW27-DVffXrtS.js","assets/chunk-C8Uo-Twj.js","assets/isEmpty-Be72QnwQ.js","assets/_baseFor-5jqjSbls.js","assets/reduce-HJ_g0ixZ.js","assets/flatten-DCh4yqY-.js","assets/chunk-KGLVRYIC-_DSMFZKY.js","assets/packet-4T2RLAQJ-C81UoFOY.js","assets/chunk-FOC6F5B3-EnU1_nUh.js","assets/pie-ZZUOXDRM-DOPfivYa.js","assets/chunk-AA7GKIK3-BAwilGKY.js","assets/treeView-SZITEDCU-awQx23RD.js","assets/chunk-ORNJ4GCN-DoK_E58u.js","assets/architecture-YZFGNWBL-M0Wibh-U.js","assets/chunk-7N4EOEYR-BKt5POtR.js","assets/gitGraph-7Q5UKJZL-De6cz8J2.js","assets/chunk-67CJDMHE-cHV4Bcyr.js","assets/radar-PYXPWWZC-BQgKsypz.js","assets/chunk-2KRD3SAO-DJ3UKmWZ.js","assets/treemap-W4RFUUIX-CxZ5popi.js","assets/chunk-LIHQZDEY-DNRzpnqn.js","assets/wardley-RL74JXVD-X6btYwE2.js","assets/chunk-CIAEETIT-DarmsSEp.js"])))=>i.map(i=>d[i]);
import { a as __vitePreload } from "./index-D4RYMfWM.js";
import { m as __name } from "./chunk-K5T4RW27-DVffXrtS.js";
import "./chunk-7N4EOEYR-BKt5POtR.js";
import "./chunk-67CJDMHE-cHV4Bcyr.js";
import "./chunk-KGLVRYIC-_DSMFZKY.js";
import "./chunk-FOC6F5B3-EnU1_nUh.js";
import "./chunk-AA7GKIK3-BAwilGKY.js";
import "./chunk-2KRD3SAO-DJ3UKmWZ.js";
import "./chunk-ORNJ4GCN-DoK_E58u.js";
import "./chunk-LIHQZDEY-DNRzpnqn.js";
import "./chunk-CIAEETIT-DarmsSEp.js";
//#region node_modules/@mermaid-js/parser/dist/mermaid-parser.core.mjs
var parsers = {};
var initializers = {
	info: /* @__PURE__ */ __name(async () => {
		const { createInfoServices: createInfoServices2 } = await __vitePreload(async () => {
			const { createInfoServices: createInfoServices2 } = await import("./info-OMHHGYJF-VWDtmoex.js");
			return { createInfoServices: createInfoServices2 };
		}, __vite__mapDeps([0,1,2,3,4,5,6,7]));
		parsers.info = createInfoServices2().Info.parser.LangiumParser;
	}, "info"),
	packet: /* @__PURE__ */ __name(async () => {
		const { createPacketServices: createPacketServices2 } = await __vitePreload(async () => {
			const { createPacketServices: createPacketServices2 } = await import("./packet-4T2RLAQJ-C81UoFOY.js");
			return { createPacketServices: createPacketServices2 };
		}, __vite__mapDeps([8,1,2,3,4,5,6,9]));
		parsers.packet = createPacketServices2().Packet.parser.LangiumParser;
	}, "packet"),
	pie: /* @__PURE__ */ __name(async () => {
		const { createPieServices: createPieServices2 } = await __vitePreload(async () => {
			const { createPieServices: createPieServices2 } = await import("./pie-ZZUOXDRM-DOPfivYa.js");
			return { createPieServices: createPieServices2 };
		}, __vite__mapDeps([10,1,2,3,4,5,6,11]));
		parsers.pie = createPieServices2().Pie.parser.LangiumParser;
	}, "pie"),
	treeView: /* @__PURE__ */ __name(async () => {
		const { createTreeViewServices: createTreeViewServices2 } = await __vitePreload(async () => {
			const { createTreeViewServices: createTreeViewServices2 } = await import("./treeView-SZITEDCU-awQx23RD.js");
			return { createTreeViewServices: createTreeViewServices2 };
		}, __vite__mapDeps([12,1,2,3,4,5,6,13]));
		parsers.treeView = createTreeViewServices2().TreeView.parser.LangiumParser;
	}, "treeView"),
	architecture: /* @__PURE__ */ __name(async () => {
		const { createArchitectureServices: createArchitectureServices2 } = await __vitePreload(async () => {
			const { createArchitectureServices: createArchitectureServices2 } = await import("./architecture-YZFGNWBL-M0Wibh-U.js");
			return { createArchitectureServices: createArchitectureServices2 };
		}, __vite__mapDeps([14,1,2,3,4,5,6,15]));
		parsers.architecture = createArchitectureServices2().Architecture.parser.LangiumParser;
	}, "architecture"),
	gitGraph: /* @__PURE__ */ __name(async () => {
		const { createGitGraphServices: createGitGraphServices2 } = await __vitePreload(async () => {
			const { createGitGraphServices: createGitGraphServices2 } = await import("./gitGraph-7Q5UKJZL-De6cz8J2.js");
			return { createGitGraphServices: createGitGraphServices2 };
		}, __vite__mapDeps([16,1,2,3,4,5,6,17]));
		parsers.gitGraph = createGitGraphServices2().GitGraph.parser.LangiumParser;
	}, "gitGraph"),
	radar: /* @__PURE__ */ __name(async () => {
		const { createRadarServices: createRadarServices2 } = await __vitePreload(async () => {
			const { createRadarServices: createRadarServices2 } = await import("./radar-PYXPWWZC-BQgKsypz.js");
			return { createRadarServices: createRadarServices2 };
		}, __vite__mapDeps([18,1,2,3,4,5,6,19]));
		parsers.radar = createRadarServices2().Radar.parser.LangiumParser;
	}, "radar"),
	treemap: /* @__PURE__ */ __name(async () => {
		const { createTreemapServices: createTreemapServices2 } = await __vitePreload(async () => {
			const { createTreemapServices: createTreemapServices2 } = await import("./treemap-W4RFUUIX-CxZ5popi.js");
			return { createTreemapServices: createTreemapServices2 };
		}, __vite__mapDeps([20,1,2,3,4,5,6,21]));
		parsers.treemap = createTreemapServices2().Treemap.parser.LangiumParser;
	}, "treemap"),
	wardley: /* @__PURE__ */ __name(async () => {
		const { createWardleyServices: createWardleyServices2 } = await __vitePreload(async () => {
			const { createWardleyServices: createWardleyServices2 } = await import("./wardley-RL74JXVD-X6btYwE2.js");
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
