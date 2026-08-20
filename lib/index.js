import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "星际旅行";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_interstellar",
    description: "列出 星际旅行 条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"light-sail","name":"光帆","en":"Light sail"},{"id":"nuclear-pulse","name":"核脉冲推进","en":"Nuclear pulse"},{"id":"fusion-drive","name":"聚变推进","en":"Fusion drive"},{"id":"antimatter-drive","name":"反物质推进","en":"Antimatter drive"},{"id":"warp-drive","name":"曲速引擎","en":"Warp drive"},{"id":"wormhole","name":"虫洞","en":"Wormhole"},{"id":"proxima-centauri","name":"比邻星","en":"Proxima Centauri"},{"id":"breakthrough-starshot","name":"突破摄星","en":"Breakthrough Starshot"},{"id":"generation-ship-2","name":"世代飞船","en":"Generation ship"},{"id":"cryosleep","name":"低温休眠","en":"Cryosleep"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_interstellar",
    description: "按 id 或名称查询 星际旅行 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "light-sail", name: "光帆", en: "Light sail", desc: "用激光推进的帆。" },
    { id: "nuclear-pulse", name: "核脉冲推进", en: "Nuclear pulse", desc: "用核爆推进飞船。" },
    { id: "fusion-drive", name: "聚变推进", en: "Fusion drive", desc: "聚变发动机推进。" },
    { id: "antimatter-drive", name: "反物质推进", en: "Antimatter drive", desc: "理论上效率最高的推进。" },
    { id: "warp-drive", name: "曲速引擎", en: "Warp drive", desc: "空间扭曲实现超光速（理论）。" },
    { id: "wormhole", name: "虫洞", en: "Wormhole", desc: "连接时空两端的隧道（理论）。" },
    { id: "proxima-centauri", name: "比邻星", en: "Proxima Centauri", desc: "最近的恒星（4.2光年）。" },
    { id: "breakthrough-starshot", name: "突破摄星", en: "Breakthrough Starshot", desc: "光帆探测半人马座计划。" },
    { id: "generation-ship-2", name: "世代飞船", en: "Generation ship", desc: "跨代星际航行。" },
    { id: "cryosleep", name: "低温休眠", en: "Cryosleep", desc: "星际航行的人员休眠。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
