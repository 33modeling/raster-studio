<!-- repo-navigation:begin -->
# raster-studio 작업 지침

Raster Studio — 브라우저에서 사진을 편집하고 레이어가 있는 PSD를 주고받는 한국어 이미지 편집기입니다. ZIP을 내려받아 압축을 풀고 Chrome에서 index.html을 열면 됩니다. 배포용 번들은 dist/에 포함했습니다.

먼저 `README.md`를 읽는다. 더 필요하면 `docs/code-atlas.md`(데이터 흐름과 바꿀 때 영향받는 곳)를 본다. 고칠 파일이 있는 폴더에 `AGENTS.md`가 따로 있으면 그 규칙을 먼저 따른다.

## 명령

저장소 맨 위 폴더에서 실행한다.

```bash
npm ci         # 의존성 설치, `node_modules`가 없을 때만
npm test       # node --test tests/image-store.test.mjs && node tests/editor-roundtrip.mjs
npm run build  # webpack --mode production
```

서버를 띄우는 명령(`npm run server`, `npm run dev`)은 사용자가 시켰을 때만 쓴다.

## 고치는 곳

- `src/js/app.js`: 시작 파일
- `src/js/main.js`: 시작 파일
- `src/js/config.js`: 설정·등록
- `index.html`: 화면과 스타일
- `src/js/actions/index.js`: 화면과 스타일
- `service-worker.js`: 요청 처리
- `src/js/core/components/index.js`: 화면과 스타일
- `src/css/layout.css`
- `tests/`: 검사. 동작을 바꾸면 그 동작을 확인하는 검사도 함께 고친다.
- `dist/`는 `npm run build`가 만들고 저장소에도 들어 있다. 직접 고치지 말고 다시 만들어 원본과 함께 커밋한다.

## 일하는 규칙

- 질문에는 답만 한다. 고치라는 말이 있을 때 고치고, 시킨 범위만 바꾼다.
- 시작할 때 `git status --short`를 본다. 내가 바꾸지 않은 변경은 그대로 두고, 내 파일만 골라 커밋한다.
- 파일 이름, 명령, 숫자는 기억이 아니라 파일을 열어 확인하고 쓴다. 확인하지 못한 것은 확인하지 못했다고 적는다.
- 비밀번호, 토큰, 개인 자료는 커밋과 출력에 넣지 않는다. 커밋 문구와 파일에 AI 도구 이름이나 서명을 넣지 않는다.

## 끝내는 기준

1. 바꾼 뒤 `npm test`, `npm run build` 중 바꾼 부분에 해당하는 것을 실행했고 모두 통과했다. 실패하면 출력 그대로 보고하고 원인을 고친다.
2. 화면을 바꿨으면 폭 390px과 1280px에서 글자 넘침, 가로 스크롤, 콘솔 오류가 없는지 봤다.
3. 커밋하고 push한 뒤 `git ls-remote origin HEAD`가 내 커밋과 같은지 확인했다.
4. 보고에 바뀐 점, 실행한 명령과 결과, 하지 못한 확인을 적었다.
<!-- repo-navigation:end -->

<!-- guide-maintenance:begin -->
## 작업 지침을 갱신할 때

- 화면과 동작을 연결하는 지점을 확인한다. 대표 항목을 열고 원래 목록으로 돌아왔을 때 선택 상태와 뒤로 가기가 의도한 대로 동작하는지 검사한다. (`index.html`, `src/js/app.js`, `tests/image-store.test.mjs`)
- `package.json`을 바꾸면 `npm test`의 실행 조건과 통과 기준을 확인한다. 원본과 생성물의 위치, 검증 명령, 배포 절차가 달라지면 이 문서도 고친다.
- 디자인 시안을 적용할 때는 해당 `DESIGN.md`를 참고하고 시안 이름, 적용 화면, 휴대폰과 태블릿에서 확인할 동작을 여기에 적는다.
- 새 저장소를 만들면 그 코드와 설정을 조사해 첫 커밋에 루트 `AGENTS.md`를 포함한다. 목적, 편집 원본과 생성물, 검증한 명령과 통과 기준, 해당하는 배포 절차를 적고 첫 푸시 후 원격 파일을 확인한다.
<!-- guide-maintenance:end -->

<!-- local-model:begin -->
## 로컬 모델에 맡겨 볼 일

새 PC에서 Muse Glimmer 30B나 Qwen4-35B-A3B 같은 로컬 모델로 작업할 때 이 목록에서 고른다. 두 모델은 글과 이미지를 읽고 글만 쓴다. 이 저장소에서 돌려 본 기록은 아직 없으니(2026-12-29) 한 번에 한 가지만 맡기고, 위 규칙과 검사로 결과를 확인한다.

- `src/js/modules/file/psd.js`의 레이어 순서·불투명도·혼합 모드 변환 점검, `tests/editor-roundtrip.mjs`에 사례 추가
- `src/js/actions/reorder-layer.js`의 되돌리기에서 맨 위·맨 아래 레이어 처리 오류 찾기
- `src/js/actions/store/image-store.js`의 참조 삭제와 저장 실패 처리 점검, `tests/image-store.test.mjs` 보강
- `src/js/modules/file/text-layer.js`에서 아주 긴 줄과 UTF-8이 아닌 한글 텍스트 파일 처리 고치기
- `src/js/languages/ko.json`의 메뉴 번역에서 빠진 문구와 어색한 용어 고치기
- `src/js/config-menu.js`의 메뉴 항목과 실제 모듈 연결을 대조해 끊긴 메뉴 찾기
- `README.md`의 PSD 지원 범위와 `src/js/modules/file/psd.js`의 경고 문구 대조
- 편집 화면 캡처를 읽고 레이어 창·메뉴가 겹친 곳을 찾아 `src/css/layout.css` 고치기

로컬 모델만으로 안 되는 일:

- 저장한 PSD를 다른 PSD 프로그램에서 열어 확인
- 브러시·선택·확대를 실제 브라우저에서 확인
- 색과 화질 차이를 사람이 판단
<!-- local-model:end -->
