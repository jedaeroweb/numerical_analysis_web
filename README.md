# 수치해석 계산기 – Numerical Analysis Calculator

**방정식을 입력하면 모든 실수해를 찾아 그래프에 보여 주고, 뉴턴-랩슨법·할선법·이분법·가위치법의 계산 과정을 단계별로 비교하는 무료 웹 계산기입니다.**

*A free online root finder: solve polynomial equations up to degree 4 and compare Newton–Raphson, secant, bisection and false position step by step. [Read in English ↓](#english)*

### 👉 [바로 사용하기: na.jedaeroweb.co.kr](https://na.jedaeroweb.co.kr/)

설치와 회원 가입 없이 브라우저에서 바로 쓸 수 있습니다.

[![x⁴ − 5x² + 4 = 0의 그래프와 네 개의 실수해를 표시한 수치해석 계산기](public/og.png)](https://na.jedaeroweb.co.kr/)

[한국어](https://na.jedaeroweb.co.kr/) · [English](https://na.jedaeroweb.co.kr/en/) · [日本語](https://na.jedaeroweb.co.kr/ja/) · [中文](https://na.jedaeroweb.co.kr/zh/) · [Français](https://na.jedaeroweb.co.kr/fr/) · [Español](https://na.jedaeroweb.co.kr/es/) · [Deutsch](https://na.jedaeroweb.co.kr/de/) · [Português](https://na.jedaeroweb.co.kr/pt/) · [Русский](https://na.jedaeroweb.co.kr/ru/)

## 이런 때 써 보세요

- 수치해석 과제에서 손이나 코드로 계산한 **반복 과정을 검산**할 때
- 뉴턴-랩슨법이 **왜 수렴하지 않는지** 그래프로 확인하고 싶을 때
- 이차·삼차·사차방정식의 **실수해와 그래프**를 빠르게 보고 싶을 때
- 수업에서 네 가지 방법의 **수렴 속도 차이**를 보여 줄 때

## 주요 기능

- **모든 실수해 찾기**: 시작값과 관계없이 1차~4차 방정식의 실수해를 모두 찾고, 중근도 표시합니다.
- **단계별 계산 과정**: 접선, 할선, 구간이 해에 다가가는 모습을 단계마다 그래프로 보여 줍니다.
- **방법 비교표**: 네 가지 방법의 시작값, 단계 수, 도달한 값을 나란히 비교합니다.
- **시작값 바꾸기**: 그래프를 클릭하거나 숫자를 입력하면 결과가 바로 바뀝니다.
- **자유로운 수식 입력**: 괄호, 분수, 소수, 등호 양쪽의 식을 그대로 입력할 수 있습니다.
- **그 밖에**: 9개 언어, 다크 모드, 최근 입력 기록을 지원합니다. 입력한 방정식은 서버로 보내지 않고 브라우저에만 저장합니다.

### 입력 예시

| 입력 | 실수해 |
| --- | --- |
| `x^4 - 5x^2 + 4 = 0` | −2, −1, 1, 2 |
| `x^3 = 2x + 1` | −1, −0.618034, 1.618034 |
| `(x - 1)^2(x + 2) = 0` | −2, 1 (중근) |
| `x^2/2 - 0.5x = 3` | −2, 3 |
| `x^2 + 1 = 0` | 실수해 없음 |

## 네 가지 방법 비교

`x² − 2 = 0`에서 √2 ≈ 1.414214를 구할 때 이 계산기가 거치는 단계 수입니다.

| 방법 | 시작값 | 단계 수 | 특징 |
| --- | --- | ---: | --- |
| 뉴턴-랩슨법 | 1 | 5 | 빠르지만 도함수가 필요하고, 시작값에 따라 수렴하지 않을 수 있음 |
| 할선법 | 1, 2 | 6 | 도함수가 필요 없지만, 시작값에 따라 수렴하지 않을 수 있음 |
| 가위치법 | [1, 2] | 10 | 해가 항상 구간 안에 있지만, 그래프가 크게 휘면 느려질 수 있음 |
| 이분법 | [1, 2] | 24 | 느리지만, 구간 양 끝의 부호가 다르면 반드시 해에 가까워짐 |

공식과 그림은 [방정식 풀이 원리](https://na.jedaeroweb.co.kr/methods/)에서 볼 수 있습니다.

## 자주 묻는 질문

**5차 이상의 방정식이나 삼각함수, 지수함수도 풀 수 있나요?**
아니요. 정리했을 때 4차 이하인 다항방정식만 풀 수 있습니다.

**허수해도 나오나요?**
실수해만 표시합니다.

**해를 어떻게 빠짐없이 찾나요?**
도함수의 근으로 실수축을 나누면 각 구간에서 그래프는 오르기만 하거나 내리기만 합니다. 한 구간에 해가 많아야 하나이므로 모든 구간을 확인하면 됩니다. 구현은 [`src/math/solve.ts`](src/math/solve.ts)에 있습니다.

더 많은 답변은 [FAQ](https://na.jedaeroweb.co.kr/faq/)에 있습니다.

## 개발

React 19, TypeScript, Vite로 만들었습니다. 수식 해석과 풀이는 외부 수학 라이브러리 없이 직접 구현했습니다. Node.js 22.12 이상이 필요합니다.

```bash
git clone https://github.com/jedaeroweb/numerical_analysis_web.git
cd numerical_analysis_web
npm install
npm run dev
```

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 검사 후 언어별 정적 HTML과 `sitemap.xml`을 `dist`에 생성 |
| `npm run preview` | 빌드 결과 확인 |
| `npm run lint` | ESLint 검사 |

| 경로 | 내용 |
| --- | --- |
| `src/math/` | 수식 해석기와 네 가지 수치해석 방법 |
| `src/components/` | 그래프, 입력란, 계산 과정 등 화면 |
| `src/i18n/` | 9개 언어의 문구와 설명 글 |
| `scripts/` | 정적 HTML과 사이트맵 생성 |

직접 배포한다면 `.env`의 `SITE_URL`과 `public/robots.txt`의 `Sitemap` 주소를 본인 주소로, `src/adsense.ts`와 `src/components/AdBanner.tsx`의 광고 ID를 본인 것으로 바꾸거나 지워 주세요.

## 참여하기

버그 제보, 기능 제안, 번역 수정은 [Issues](https://github.com/jedaeroweb/numerical_analysis_web/issues)에 남겨 주세요. Pull Request도 환영합니다. 도움이 되었다면 ⭐ Star를 눌러 주세요.

---

<a id="english"></a>

## English

**Numerical Analysis Calculator** is a free, open-source equation solver that runs in your browser. Enter a polynomial equation up to degree 4 to see every real root on a graph, then follow how each root-finding method gets there.

### 👉 [Try it online: na.jedaeroweb.co.kr/en](https://na.jedaeroweb.co.kr/en/)

- **Finds every real root** of linear, quadratic, cubic and quartic equations, whatever the starting value, and marks repeated roots.
- **Shows each iteration** of the Newton–Raphson, secant, bisection and false position (regula falsi) methods on the graph.
- **Compares all four methods** by starting values, step count and result.
- **Lets you experiment**: click the graph or type a number to change the starting value and see when a method fails to converge.
- **Accepts natural input**, such as `(x - 1)^2(x + 2) = 0` or `x^3 = 2x + 1`.
- **Needs no sign-up**. It supports 9 languages and dark mode, and the equations you enter stay in your browser.

It does not show complex roots or solve non-polynomial equations.

Learn more: [How the methods work](https://na.jedaeroweb.co.kr/en/methods/) · [FAQ](https://na.jedaeroweb.co.kr/en/faq/)

To run it locally with Node.js 22.12 or later:

```bash
git clone https://github.com/jedaeroweb/numerical_analysis_web.git
cd numerical_analysis_web
npm install
npm run dev
```

Bug reports, translation fixes and pull requests are welcome.

## 라이선스 / License

[MIT](LICENSE) © 2026 [제대로웹 (Jedaeroweb)](https://www.jedaeroweb.co.kr)
