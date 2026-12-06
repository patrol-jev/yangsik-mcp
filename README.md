# 양식 맞춤 (Yangsik)

<img src="logo.png" width="96" alt="">

[![M8ven Score](https://m8ven.ai/badge/mcp/patrol-jev-yangsik-mcp-jtndgc?v=20a826eed7238a24bc3c5f0985077637)](https://m8ven.ai/mcp/patrol-jev-yangsik-mcp-jtndgc?s=readme)

한글(hwpx · hwp) 문서를 **모양까지 맞춰** 내는 원격 MCP 서버입니다.\
글은 AI가 쓰고, 서버는 hwpx를 짓고 한 줄에 드는지 잽니다. 서버는 모델을 부르지 않습니다.

A remote MCP server that builds Korean Hangul (hwpx) documents in exact form: refill last month's\
report with new content while tables, boxes and fonts stay put, or build a bullet-style report\
(□ ㅇ -) where every line is measured to fit. No sign-in.

| | |
|---|---|
| **화면** | <https://patrol.ai.kr/yangsik> |
| **MCP 주소** | `https://patrol.ai.kr/mcp` |
| **레지스트리** | `kr.ai.patrol/yangsik` |
| **쓰는 법 한 장** | [llms.txt](https://patrol.ai.kr/yangsik/llms.txt) · [OpenAPI](https://patrol.ai.kr/yangsik/openapi.json) |
| **자매 서버** | [yangsik-law-mcp](https://github.com/patrol-jev/yangsik-law-mcp) · [yangsik-crypto-mcp](https://github.com/patrol-jev/yangsik-crypto-mcp) |

MCP는 Streamable HTTP이고 로그인이 없습니다. 쓰는 법 한 장은 에이전트용입니다.

## 어떻게 다른가

- **글을 지어내는 도구가 아닙니다. 틀을 잡아 줍니다.** 글은 AI나 사람이 씁니다.
- 서버는 양식(층위 · 글머리 · 표 · 상자 · 글꼴)을 붙들고 한 줄에 드는지 잽니다.
- **변환으로 끝나지 않습니다.** 한글에서 그대로 열리는 hwpx가 나옵니다.
- **고쳐 쓸 때는 바뀌는 줄만 갈아 끼웁니다.**
- 남은 지난번 날짜 · 그대로 둔 숫자 · 넘친 줄을 코드가 짚습니다.

It does not write your content. It holds the form: the AI writes the lines, the server keeps the\
frame (levels, bullets, tables, boxes, fonts) and measures every line before handing back hwpx.

## 붙이기

| | 하는 법 |
|---|---|
| **Claude** | 설정 → 커넥터 → 커스텀 커넥터 추가 → 아래 주소 |
| **Claude Code** | 아래 한 줄 |
| **Cursor · VS Code** | `mcp.json`에 아래 꼴 |

```
https://patrol.ai.kr/mcp
```

```
claude mcp add --transport http yangsik https://patrol.ai.kr/mcp
```

```json
{ "mcpServers": { "yangsik": { "type": "streamable-http", "url": "https://patrol.ai.kr/mcp" } } }
```

## 도구 넷

| 도구 | 쓰는 때 | 받는 것 | 돌려주는 것 |
|---|---|---|---|
| `report_guide` | 새 보고서 ① | (열쇠) | 층위마다 글머리 · 한 줄 글 폭 |
| `fit_report` | 새 보고서 ② | 줄 · 표 · 사진 칸 | hwpx 주소 · 넘친 줄 |
| `read_form` | 고쳐 쓰기 ① | 열쇠 | 줄 번호 · 글 · 지난 날짜 |
| `fill_form` | 고쳐 쓰기 ② | 열쇠 · 바뀐 줄 | hwpx 주소 · 새 열쇠 |

층위는 1. · □ · ㅇ · - · · · ※입니다.

| `fill_form`이 더 받는 것 | 뜻 |
|---|---|
| `tables` | 표 줄 더하기 · 빼기 |
| `photos` | 사진 갈기 |
| `styles` | 층위별 서식 바꾸기 |

| 코드가 짚어 주는 것 | 뜻 |
|---|---|
| `over` | 줄 넘침 |
| `stale` | 남은 지난번 날짜 |
| `keep` | 지난 값 그대로인 숫자 |
| `mixed` | 다르게 띄어 쓴 말 |
| `checks` | 표 · 사진 · 쪽에서 살핀 것 |

### 새 보고서

```
"12월 환경정비 추진 계획 개조식 보고서를 hwpx 로 만들어 줘.
 □ 추진 개요 / ㅇ 일시 12. 24.(목) 09:00 / ㅇ 장소 가상동 일대"
```

AI가 `report_guide` → `fit_report`를 부르고 내려받기 주소를 보여 줍니다.\
`fit_report`에 가는 값의 본보기는 [`examples/fit_report.json`](examples/fit_report.json)에 있습니다.

### 지난 문서 고쳐 쓰기

문서 열쇠가 필요합니다. [열쇠 화면](https://patrol.ai.kr/yangsik/key)에 문서를 넣으면 나옵니다(22자).\
코드를 돌릴 수 있는 AI는 붙은 파일로 직접 받습니다.

```
curl -s -F mode=key -F "name=원래 파일 이름" -F "base=@문서.hwpx" https://patrol.ai.kr/api/yangsik
```

그 열쇠로 `read_form` → `fill_form`을 부르면 바뀐 줄만 갈아 끼운 hwpx가 나옵니다.\
표 · 상자 · 글꼴은 그대로 둡니다.

## 시험

| 파일 | 들어 있는 것 |
|---|---|
| [`test/cases.json`](test/cases.json) | 지어낸 입력 셋(본보기 · 넘치는 줄 · 층위 안내) |
| [`test/expected.json`](test/expected.json) | 그 답(도구 목록 · 줄 수 · 넘친 줄 · 쪽) |
| [`test/check.test.mjs`](test/check.test.mjs) | 서버 답과 적어 둔 답을 견주는 시험 |

```
node test/check.test.mjs            # 서버 답이 적어 둔 답과 같은지
node test/check.test.mjs --update   # 지금 답으로 적어 둔 답을 새로 씀
```

내려받기 주소처럼 부를 때마다 바뀌는 값은 견주지 않습니다.Node.js 18 이상, 의존 꾸러미는 없습니다.

## 알아 둘 것

- 결과는 hwpx뿐입니다(docx · pdf로 내지 않습니다).
- 내려받기 주소는 15분 뒤, 또는 세 번 받으면 없어집니다.
- 서버는 파일을 디스크에 남기지 않습니다.
- 한 주소에서 하루에 부를 수 있는 횟수가 있습니다.
- 개인정보 처리방침: <https://patrol.ai.kr/yangsik/privacy>
- 이용 안내: <https://patrol.ai.kr/yangsik/terms>

## 이 저장소

서버는 `https://patrol.ai.kr`에서 돌아갑니다.\
이 저장소에는 쓰는 법 · 레지스트리 설명(`server.json`) · 본보기 입력 · 시험이 있습니다.\
문의 · 고칠 점은 Issues로 남겨 주세요. 문서와 본보기는 MIT입니다.
