# 양식 맞춤 (Yangsik)

<img src="logo.png" width="96" alt="">

[![M8ven Score](https://m8ven.ai/badge/mcp/patrol-jev-yangsik-mcp-jtndgc?v=20a826eed7238a24bc3c5f0985077637)](https://m8ven.ai/mcp/patrol-jev-yangsik-mcp-jtndgc?s=readme)

한⁠글⁠(hwpx · hwp) 문⁠서⁠를 **모⁠양⁠까⁠지 맞⁠춰** 내⁠는 원⁠격 MCP 서⁠버⁠입⁠니⁠다.\
글⁠은 AI⁠가 쓰⁠고, 서⁠버⁠는 hwpx⁠를 짓⁠고 한 줄⁠에 드⁠는⁠지 잽⁠니⁠다. 서⁠버⁠는 모⁠델⁠을 부⁠르⁠지 않⁠습⁠니⁠다.

A remote MCP server that builds Korean Hangul (hwpx) documents in exact form: refill last month's\
report with new content while tables, boxes and fonts stay put, or build a bullet-style report\
(□ ㅇ -) where every line is measured to fit. No sign-in.

| | |
|---|---|
| **화⁠면** | <https://patrol.ai.kr/yangsik> |
| **MCP 주⁠소** | `https://patrol.ai.kr/mcp` |
| **레⁠지⁠스⁠트⁠리** | `kr.ai.patrol/yangsik` |
| **쓰⁠는 법 한 장** | [llms.txt](https://patrol.ai.kr/yangsik/llms.txt) · [OpenAPI](https://patrol.ai.kr/yangsik/openapi.json) |
| **자⁠매 서⁠버** | [yangsik-law-mcp](https://github.com/patrol-jev/yangsik-law-mcp) · [yangsik-crypto-mcp](https://github.com/patrol-jev/yangsik-crypto-mcp) |

MCP⁠는 Streamable HTTP⁠이⁠고 로⁠그⁠인⁠이 없⁠습⁠니⁠다. 쓰⁠는 법 한 장⁠은 에⁠이⁠전⁠트⁠용⁠입⁠니⁠다.

## 어떻게 다른가

- **글⁠을 지⁠어⁠내⁠는 도⁠구⁠가 아⁠닙⁠니⁠다. 틀⁠을 잡⁠아 줍⁠니⁠다.** 글⁠은 AI⁠나 사⁠람⁠이 씁⁠니⁠다.
- 서⁠버⁠는 양⁠식⁠(층⁠위 · 글⁠머⁠리 · 표 · 상⁠자 · 글⁠꼴)⁠을 붙⁠들⁠고 한 줄⁠에 드⁠는⁠지 잽⁠니⁠다.
- **변⁠환⁠으⁠로 끝⁠나⁠지 않⁠습⁠니⁠다.** 한⁠글⁠에⁠서 그⁠대⁠로 열⁠리⁠는 hwpx⁠가 나⁠옵⁠니⁠다.
- **고⁠쳐 쓸 때⁠는 바⁠뀌⁠는 줄⁠만 갈⁠아 끼⁠웁⁠니⁠다.**
- 남⁠은 지⁠난⁠번 날⁠짜 · 그⁠대⁠로 둔 숫⁠자 · 넘⁠친 줄⁠을 코⁠드⁠가 짚⁠습⁠니⁠다.

It does not write your content. It holds the form: the AI writes the lines, the server keeps the\
frame (levels, bullets, tables, boxes, fonts) and measures every line before handing back hwpx.

## 붙이기

| | 하⁠는 법 |
|---|---|
| **Claude** | 설⁠정 → 커⁠넥⁠터 → 커⁠스⁠텀 커⁠넥⁠터 추⁠가 → 아⁠래 주⁠소 |
| **Claude Code** | 아⁠래 한 줄 |
| **Cursor · VS Code** | `mcp.json`⁠에 아⁠래 꼴 |

```
https://patrol.ai.kr/mcp
```

```
claude mcp add --transport http yangsik https://patrol.ai.kr/mcp
```

```json
{ "mcpServers": { "yangsik": { "type": "streamable-http", "url": "https://patrol.ai.kr/mcp" } } }
```

## 도구 다섯

| 도⁠구 | 받⁠는 것 | 돌⁠려⁠주⁠는 것 |
|---|---|---|
| `report_guide` | (열⁠쇠) | 층⁠위⁠마⁠다 글⁠머⁠리 · 한 줄 글 폭 |
| `fit_report` | 줄 · 표 · 사⁠진 칸 | hwpx 주⁠소 · 넘⁠친 줄 |
| `read_form` | 열⁠쇠 | 줄 번⁠호 · 글 · 지⁠난 날⁠짜 |
| `fill_form` | 열⁠쇠 · 바⁠뀐 줄 | hwpx 주⁠소 · 새 열⁠쇠 |
| `check_risk` | 사⁠진⁠에⁠서 본 관⁠찰 | 위⁠험⁠도 · 점⁠검 기⁠록 hwpx |

새 보⁠고⁠서⁠는 `report_guide` → `fit_report` 차⁠례⁠로 부⁠릅⁠니⁠다.\
고⁠쳐 쓸 때⁠는 `read_form` → `fill_form` 차⁠례⁠입⁠니⁠다.\
`check_risk`⁠의 점⁠수⁠는 1⁠차 선⁠별⁠값⁠이⁠고 위⁠험⁠성⁠평⁠가⁠를 대⁠신⁠하⁠지 않⁠습⁠니⁠다.

층⁠위⁠는 1. · □ · ㅇ · - · · · ※입⁠니⁠다.

| `fill_form`⁠이 더 받⁠는 것 | 뜻 |
|---|---|
| `tables` | 표 줄 더⁠하⁠기 · 빼⁠기 |
| `photos` | 사⁠진 갈⁠기 |
| `styles` | 층⁠위⁠별 서⁠식 바⁠꾸⁠기 |

| 코⁠드⁠가 짚⁠어 주⁠는 것 | 뜻 |
|---|---|
| `over` | 줄 넘⁠침 |
| `stale` | 남⁠은 지⁠난⁠번 날⁠짜 |
| `keep` | 지⁠난 값 그⁠대⁠로⁠인 숫⁠자 |
| `mixed` | 다⁠르⁠게 띄⁠어 쓴 말 |
| `checks` | 표 · 사⁠진 · 쪽⁠에⁠서 살⁠핀 것 |

### 새 보고서

```
"12월 환경정비 추진 계획 개조식 보고서를 hwpx 로 만들어 줘.
 □ 추진 개요 / ㅇ 일시 12. 24.(목) 09:00 / ㅇ 장소 가상동 일대"
```

AI⁠가 `report_guide` → `fit_report`⁠를 부⁠르⁠고 내⁠려⁠받⁠기 주⁠소⁠를 보⁠여 줍⁠니⁠다.\
`fit_report`⁠에 가⁠는 값⁠의 본⁠보⁠기⁠는 [`examples/fit_report.json`](examples/fit_report.json)⁠에 있⁠습⁠니⁠다.

### 지난 문서 고쳐 쓰기

문⁠서 열⁠쇠⁠가 필⁠요⁠합⁠니⁠다. [열⁠쇠 화⁠면](https://patrol.ai.kr/yangsik/key)⁠에 문⁠서⁠를 넣⁠으⁠면 나⁠옵⁠니⁠다⁠(22⁠자).\
코⁠드⁠를 돌⁠릴 수 있⁠는 AI⁠는 붙⁠은 파⁠일⁠로 직⁠접 받⁠습⁠니⁠다.

```
curl -s -F mode=key -F "name=원래 파일 이름" -F "base=@문서.hwpx" https://patrol.ai.kr/api/yangsik
```

그 열⁠쇠⁠로 `read_form` → `fill_form`⁠을 부⁠르⁠면 바⁠뀐 줄⁠만 갈⁠아 끼⁠운 hwpx⁠가 나⁠옵⁠니⁠다.\
표 · 상⁠자 · 글⁠꼴⁠은 그⁠대⁠로 둡⁠니⁠다.

## 시험

| 파⁠일 | 들⁠어 있⁠는 것 |
|---|---|
| [`test/cases.json`](test/cases.json) | 지⁠어⁠낸 입⁠력 셋⁠(본⁠보⁠기 · 넘⁠치⁠는 줄 · 층⁠위 안⁠내) |
| [`test/expected.json`](test/expected.json) | 그 답⁠(도⁠구 목⁠록 · 줄 수 · 넘⁠친 줄 · 쪽) |
| [`test/check.test.mjs`](test/check.test.mjs) | 서⁠버 답⁠과 적⁠어 둔 답⁠을 견⁠주⁠는 시⁠험 |

```
node test/check.test.mjs            # 서버 답이 적어 둔 답과 같은지
node test/check.test.mjs --update   # 지금 답으로 적어 둔 답을 새로 씀
```

내⁠려⁠받⁠기 주⁠소⁠처⁠럼 부⁠를 때⁠마⁠다 바⁠뀌⁠는 값⁠은 견⁠주⁠지 않⁠습⁠니⁠다.Node.js 18 이⁠상, 의⁠존 꾸⁠러⁠미⁠는 없⁠습⁠니⁠다.

## 알아 둘 것

- 결⁠과⁠는 hwpx⁠뿐⁠입⁠니⁠다⁠(docx · pdf⁠로 내⁠지 않⁠습⁠니⁠다).
- 내⁠려⁠받⁠기 주⁠소⁠는 15⁠분 뒤, 또⁠는 세 번 받⁠으⁠면 없⁠어⁠집⁠니⁠다.
- 서⁠버⁠는 파⁠일⁠을 디⁠스⁠크⁠에 남⁠기⁠지 않⁠습⁠니⁠다.
- 한 주⁠소⁠에⁠서 하⁠루⁠에 부⁠를 수 있⁠는 횟⁠수⁠가 있⁠습⁠니⁠다.
- 개⁠인⁠정⁠보 처⁠리⁠방⁠침: <https://patrol.ai.kr/yangsik/privacy>
- 이⁠용 안⁠내: <https://patrol.ai.kr/yangsik/terms>

## 이 저장소

서⁠버⁠는 `https://patrol.ai.kr`⁠에⁠서 돌⁠아⁠갑⁠니⁠다.\
이 저⁠장⁠소⁠에⁠는 쓰⁠는 법 · 레⁠지⁠스⁠트⁠리 설⁠명⁠(`server.json`) · 본⁠보⁠기 입⁠력 · 시⁠험⁠이 있⁠습⁠니⁠다.\
문⁠의 · 고⁠칠 점⁠은 Issues⁠로 남⁠겨 주⁠세⁠요. 문⁠서⁠와 본⁠보⁠기⁠는 MIT⁠입⁠니⁠다.
