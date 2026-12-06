// 본보기 입력(cases.json)을 서버에 보내, 층위 · 줄 수 · 넘친 줄 · 쪽 높이가
// 적어 둔 답(expected.json)과 같은지 본다. 의존 꾸러미 없음(Node 18 이상).
// 내려받기 주소 · 기록 주소는 부를 때마다 바뀌므로 견주지 않는다.
//
//   node test/check.test.mjs            견주기
//   node test/check.test.mjs --update   지금 답으로 expected.json 을 새로 씀
//   MCP_URL=http://localhost:3000/mcp node test/check.test.mjs
import { readFile, writeFile } from "node:fs/promises";

const URL_ = process.env.MCP_URL ?? "https://patrol.ai.kr/mcp";
const root = new URL("../", import.meta.url);
const here = new URL(".", import.meta.url);
const cases = JSON.parse(await readFile(new URL("cases.json", here), "utf8"));
const expectedFile = new URL("expected.json", here);

async function rpc(method, params, id) {
  const res = await fetch(URL_, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  const body = await res.json();
  if (body.error || body.result?.isError) throw new Error(JSON.stringify(body.error ?? body.result.content));
  return body.result;
}

// 답에서 모양만 남긴다(주소 · 기록 · 안내 문구는 뺀다).
const pick = {
  fit_report: (a) => ({
    lines: a.summary.lines,
    changed: a.summary.changed,
    voiced: a.summary.voiced,
    over: a.summary.over.length,
    pages: a.pages.map((p) => p.page),
    files: Object.keys(a.files ?? {}),
  }),
  report_guide: (a) => ({
    levels: a.levels.map((l) => `${l.level} ${l.lead.length} ${l.max}`),
  }),
};

const got = {};
const tools = await rpc("tools/list", {}, 0);
got["도구 목록(tools/list)"] = tools.tools.map((t) => t.name).sort();
for (const [n, c] of cases.entries()) {
  const args = c.from ? JSON.parse(await readFile(new URL(c.from, root), "utf8")) : c.arguments;
  const r = await rpc("tools/call", { name: c.tool, arguments: args }, n + 1);
  got[c.name] = pick[c.tool](JSON.parse(r.content[0].text));
}

if (process.argv.includes("--update")) {
  await writeFile(expectedFile, JSON.stringify(got, null, 2) + "\n");
  console.log(`expected.json 을 새로 썼습니다(${Object.keys(got).length}건).`);
} else {
  const want = JSON.parse(await readFile(expectedFile, "utf8"));
  let bad = 0;
  for (const name of Object.keys(got)) {
    const same = JSON.stringify(got[name]) === JSON.stringify(want[name]);
    if (!same) bad++;
    console.log(`${same ? "맞음" : "다름"}  ${name}`);
    if (!same) console.log("  받은 답:", JSON.stringify(got[name]), "\n  적어 둔 답:", JSON.stringify(want[name]));
  }
  const all = Object.keys(got).length;
  console.log(`${all}건 중 ${all - bad}건 맞음`);
  process.exitCode = bad ? 1 : 0;
}
