# raster-studio · 코드와 운영 흐름

[README](../README.md) · [SVG](./code-atlas.svg) · [Git `efce5599a7`](https://github.com/33modeling/raster-studio/tree/efce5599a7e6d9161997186b7d163992ef887861)

대상 파일 219개 중 93개를 선택했습니다. 실행 기록은 수집하지 않습니다. 경로와 줄 번호를 누르면 분석한 버전으로 이동합니다.

![raster-studio · 소스에서 확인한 구조](./code-atlas.svg)

## 01 · 데이터가 드나드는 지점

각 단계에서 찾은 독립적인 코드 위치입니다. 같은 데이터가 모든 지점을 통과하는지는 호출부에서 확인하세요.

- **입력** · `addEventListener` [`src/js/main.js:27`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/main.js#L27) · `form` [`tools/translator/index.php:16`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tools/translator/index.php#L16)
- **처리** · `filter` [`tools/translator/index.php:44`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tools/translator/index.php#L44) · `parseInt` [`src/js/actions/reorder-layer.js:14`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/reorder-layer.js#L14)
- **저장** · `sessionStorage` [`src/js/actions/store/image-store.js:6`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/store/image-store.js#L6) · `caches.open` [`service-worker.js:12`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/service-worker.js#L12)
- **출력** · `print` [`src/js/main.js:12`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/main.js#L12) · `render` [`src/js/config.js:22`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/config.js#L22)

## 02 · 주요 호출 순서

[`src/js/tools/text.js:1650`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1650) · `render` · 함수 호출식

1. [`calculate_text_placement:1652`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1652)
2. [`is_empty:1659`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1659)
3. [`includes:1666`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1666)
4. [`save:1680`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1680)
5. [`translate:1682`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1682)
6. [`rotate:1683`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1683)

소스에 나타난 순서입니다. 분기, 중첩 호출, 비동기 처리에 따라 실행 순서는 달라집니다.

## 03 · 변경 영향

파일을 바꾸기 전에 직접 참조하는 코드와 역방향으로 연결된 테스트를 확인하세요. 합계에는 간접 참조도 들어갑니다.

- **[`src/js/config.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/config.js)** · 영향 후보 63 · [`src/js/actions/activate-tool.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/activate-tool.js), [`src/js/actions/add-layer-filter.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/add-layer-filter.js), [`src/js/actions/autoresize-canvas.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/autoresize-canvas.js), [`src/js/actions/bundle.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/bundle.js) …
- **[`src/js/app.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/app.js)** · 영향 후보 61 · [`src/js/actions/activate-tool.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/activate-tool.js), [`src/js/actions/add-layer-filter.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/add-layer-filter.js), [`src/js/actions/autoresize-canvas.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/autoresize-canvas.js), [`src/js/actions/clear-layer.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/clear-layer.js) …
- **[`src/js/core/base-layers.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-layers.js)** · 영향 후보 33 · [`src/js/core/base-gui.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-gui.js), [`src/js/core/base-state.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-state.js), [`src/js/core/base-tools.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-tools.js), [`src/js/libs/popup.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/libs/popup.js) …
- **[`src/js/core/base-tools.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-tools.js)** · 영향 후보 28 · [`src/js/main.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/main.js), [`src/js/tools/animation.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/animation.js), [`src/js/tools/blur.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/blur.js), [`src/js/tools/brush.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/brush.js) …
- **[`src/js/actions/base.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/base.js)** · 영향 후보 27 · [`src/js/actions/activate-tool.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/activate-tool.js), [`src/js/actions/add-layer-filter.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/add-layer-filter.js), [`src/js/actions/autoresize-canvas.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/autoresize-canvas.js), [`src/js/actions/bundle.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/bundle.js) …

## 04 · 구성 요소와 경계

[구조도](./code-structure.svg)에서 모듈과 선언 위치를 확인할 수 있습니다.

- **화면** · `body` [`index.html:12`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/index.html#L12) · `body` [`tools/translator/index.php:14`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tools/translator/index.php#L14)
- **통신** · `XMLHttpRequest` [`src/js/libs/color-thief.js:154`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/libs/color-thief.js#L154) · `fetch` [`service-worker.js:65`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/service-worker.js#L65)
- **데이터 저장** · `sessionStorage` [`src/js/actions/store/image-store.js:6`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/store/image-store.js#L6)

- [`src/js/main.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/main.js) → 가져옴 [`src/js/app.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/app.js) · 가져옴 [`src/js/core/components/index.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/components/index.js) · 가져옴 [`src/js/actions/index.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/index.js)
- [`src/js/actions/index.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/index.js) → 가져옴 [`src/js/actions/activate-tool.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/activate-tool.js) · 가져옴 [`src/js/actions/add-layer-filter.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/add-layer-filter.js) · 가져옴 [`src/js/actions/autoresize-canvas.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/autoresize-canvas.js)
- [`src/js/core/components/index.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/components/index.js) → 가져옴 [`src/js/core/components/color-input.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/components/color-input.js) · 가져옴 [`src/js/core/components/color-picker-gradient.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/components/color-picker-gradient.js) · 가져옴 [`src/js/core/components/number-input.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/components/number-input.js)

## 05 · 다른 저장소와의 연결

검사한 코드·설정과 README에서 표시할 직접 참조를 찾지 못했습니다.

## 06 · 저장 구조와 관계

분석 범위에서 CREATE TABLE 선언을 찾지 못했습니다. 외부 DB나 ORM이 있을 수 있습니다.

- **데이터 저장** · `sessionStorage` [`src/js/actions/store/image-store.js:6`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/store/image-store.js#L6)
- **저장** · `sessionStorage` [`src/js/actions/store/image-store.js:6`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/store/image-store.js#L6) · `caches.open` [`service-worker.js:12`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/service-worker.js#L12)

## 07 · 빌드와 배포

파일별 선언 순서입니다. 배포 성공 여부는 원격 실행 기록으로 확인하세요.

- [`package.json`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/package.json) · [`npm run dev:15`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/package.json#L15) → [`npm run build:16`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/package.json#L16) → [`npm run test:17`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/package.json#L17)

## 08 · 문서 갱신

소유자 PC의 갱신기가 기본 브랜치의 새 커밋을 확인하고 입력이 달라졌을 때 이 문서와 그림을 다시 만듭니다. 관리 영역을 직접 고치거나 브랜치가 바뀌면 자동 반영을 중단합니다.

## 09 · 테스트 근거

테스트 파일 후보 2개 · 테스트에서 직접 참조한 파일 1개. 이 수치는 실행 통과율이나 코드 커버리지를 나타내지 않습니다.

루트 또는 coverage 폴더에 사용할 수 있는 coverage-summary.json이 없어 줄 커버리지는 미확인입니다.

[`tests/editor-roundtrip.mjs`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tests/editor-roundtrip.mjs), [`tests/image-store.test.mjs`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tests/image-store.test.mjs)

- [`tests/image-store.test.mjs:3`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/tests/image-store.test.mjs#L3) → [`src/js/actions/store/image-store.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/actions/store/image-store.js)

## 10 · 유지보수 점검

순환 참조 그룹 1개 · 1 KiB 이상 동일 파일 그룹 0개. 정적 참조와 Git 파일 내용을 기준으로 확인했습니다.

- 순환 · [`src/js/core/base-gui.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-gui.js), [`src/js/core/base-layers.js`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-layers.js)

Python과 JS·TS의 이름 있는 함수 856개 중 80줄 초과 25개, 분기 지표 15 초과 27개입니다. 지표는 1에 조건식, 반복, 예외 분기와 논리식 등을 더한 검토용 수치입니다.

- 길이 · [`calculate_text_placement:1408`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1408) (241) · [`render:1650`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1650) (224) · [`constructor:2027`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L2027) (207)
- 분기 지표 · [`render:1650`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1650) (87) · [`selected_object_actions:364`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/core/base-selection.js#L364) (79) · [`calculate_text_placement:1408`](https://github.com/33modeling/raster-studio/blob/efce5599a7e6d9161997186b7d163992ef887861/src/js/tools/text.js#L1408) (76)
