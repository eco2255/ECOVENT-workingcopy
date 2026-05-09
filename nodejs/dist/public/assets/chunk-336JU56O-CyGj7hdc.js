const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dagre-KV5264BT-BGt0MoUT.js","assets/chunk-U2HBQHQK-DGouZ9Ka.js","assets/index-znVDo0ZU.js","assets/chunk-C8Uo-Twj.js","assets/katex-5pbmfnd-.js","assets/index-BLFdtAJ5.css","assets/src-B-jHw81o.js","assets/chunk-5PVQY5BW-CBUN85x9.js","assets/dist-B1SiSz3s.js","assets/chunk-ICPOFSXX-DJieF60j.js","assets/_baseFor-CeNSxkun.js","assets/dagre-Bo_gdR1J.js","assets/graphlib-l4IrCCsy.js","assets/isEmpty-D30FoUIf.js","assets/reduce-B2NpEdgo.js","assets/flatten-DnOferUO.js","assets/clone-CYH_fLQj.js","assets/chunk-5FUZZQ4R-JT5LRjt7.js","assets/chunk-X2U36JSP-DHgmmmfr.js","assets/chunk-ZZ45TVLE-DWBVWAgb.js","assets/rough.esm-DiIDmKwh.js","assets/chunk-BSJP7CBP-BwOW1J2I.js","assets/chunk-ENJZ2VHE-DSWV47wq.js","assets/line-BM6ARl1b.js","assets/path-HvU_7ukw.js","assets/array-C-zCHm3W.js","assets/cose-bilkent-S5V4N54A-C8daB7ag.js","assets/cytoscape.esm-DgyEQOIN.js"])))=>i.map(i=>d[i]);
import { a as __vitePreload } from "./index-znVDo0ZU.js";
import { g as log, h as __name } from "./src-B-jHw81o.js";
import { s as common_default, y as getConfig } from "./chunk-ICPOFSXX-DJieF60j.js";
import { u as interpolateToCurve } from "./chunk-5PVQY5BW-CBUN85x9.js";
import { a as insertNode, i as insertCluster, s as labelHelper } from "./chunk-5FUZZQ4R-JT5LRjt7.js";
import { a as positionEdgeLabel, i as markers_default, n as insertEdge, r as insertEdgeLabel } from "./chunk-ENJZ2VHE-DSWV47wq.js";
//#region node_modules/.pnpm/mermaid@11.14.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-336JU56O.mjs
var internalHelpers = {
	common: common_default,
	getConfig,
	insertCluster,
	insertEdge,
	insertEdgeLabel,
	insertMarkers: markers_default,
	insertNode,
	interpolateToCurve,
	labelHelper,
	log,
	positionEdgeLabel
};
var layoutAlgorithms = {};
var registerLayoutLoaders = /* @__PURE__ */ __name((loaders) => {
	for (const loader of loaders) layoutAlgorithms[loader.name] = loader;
}, "registerLayoutLoaders");
(/* @__PURE__ */ __name(() => {
	registerLayoutLoaders([{
		name: "dagre",
		loader: /* @__PURE__ */ __name(async () => await __vitePreload(() => import("./dagre-KV5264BT-BGt0MoUT.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])), "loader")
	}, ...[{
		name: "cose-bilkent",
		loader: /* @__PURE__ */ __name(async () => await __vitePreload(() => import("./cose-bilkent-S5V4N54A-C8daB7ag.js"), __vite__mapDeps([26,3,27,6])), "loader")
	}]]);
}, "registerDefaultLayoutLoaders"))();
var render = /* @__PURE__ */ __name(async (data4Layout, svg) => {
	if (!(data4Layout.layoutAlgorithm in layoutAlgorithms)) throw new Error(`Unknown layout algorithm: ${data4Layout.layoutAlgorithm}`);
	if (data4Layout.diagramId) for (const node of data4Layout.nodes) {
		const originalDomId = node.domId || node.id;
		node.domId = `${data4Layout.diagramId}-${originalDomId}`;
	}
	const layoutDefinition = layoutAlgorithms[data4Layout.layoutAlgorithm];
	const layoutRenderer = await layoutDefinition.loader();
	const { theme, themeVariables } = data4Layout.config;
	const { useGradient, gradientStart, gradientStop } = themeVariables;
	const svgId = svg.attr("id");
	svg.append("defs").append("filter").attr("id", `${svgId}-drop-shadow`).attr("height", "130%").attr("width", "130%").append("feDropShadow").attr("dx", "4").attr("dy", "4").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${theme?.includes("dark") ? "#FFFFFF" : "#000000"}`);
	svg.append("defs").append("filter").attr("id", `${svgId}-drop-shadow-small`).attr("height", "150%").attr("width", "150%").append("feDropShadow").attr("dx", "2").attr("dy", "2").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", `${theme?.includes("dark") ? "#FFFFFF" : "#000000"}`);
	if (useGradient) {
		const gradient = svg.append("linearGradient").attr("id", svg.attr("id") + "-gradient").attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
		gradient.append("svg:stop").attr("offset", "0%").attr("stop-color", gradientStart).attr("stop-opacity", 1);
		gradient.append("svg:stop").attr("offset", "100%").attr("stop-color", gradientStop).attr("stop-opacity", 1);
	}
	return layoutRenderer.render(data4Layout, svg, internalHelpers, { algorithm: layoutDefinition.algorithm });
}, "render");
var getRegisteredLayoutAlgorithm = /* @__PURE__ */ __name((algorithm = "", { fallback = "dagre" } = {}) => {
	if (algorithm in layoutAlgorithms) return algorithm;
	if (fallback in layoutAlgorithms) {
		log.warn(`Layout algorithm ${algorithm} is not registered. Using ${fallback} as fallback.`);
		return fallback;
	}
	throw new Error(`Both layout algorithms ${algorithm} and ${fallback} are not registered.`);
}, "getRegisteredLayoutAlgorithm");
//#endregion
export { registerLayoutLoaders as n, render as r, getRegisteredLayoutAlgorithm as t };
