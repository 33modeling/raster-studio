# Raster Studio

브라우저에서 사진을 편집하고 레이어가 있는 PSD를 주고받는 한국어 이미지 편집기입니다. ZIP을 내려받아 압축을 풀고 Chrome에서 `index.html`을 열면 됩니다. 배포용 번들은 `dist/`에 포함했습니다.

## 편집과 저장

- **파일 → 열기**에서 사진을 선택하거나 캔버스에 끌어놓습니다. 왼쪽 도구에서 브러시, 지우개, 복제, 채우기, 자르기, 선택, 글자를 사용할 수 있습니다.
- **레이어**에서 순서·불투명도·혼합 모드를 조정합니다. **이미지**와 **효과** 메뉴에서 크기, 회전, 색, 흐림, 선명도를 조정합니다.
- **파일 → 텍스트 파일을 레이어로**는 UTF-8 텍스트 파일의 줄바꿈을 유지한 편집 가능한 문자 레이어를 만듭니다.
- **파일 → PSD 열기 / PSD 저장**으로 일반 RGB 픽셀 레이어의 이름·순서·가시성·불투명도와 지원 혼합 모드를 전달합니다. 그룹·마스크·조정 레이어 등은 합성 미리보기가 있을 때 확인을 거쳐 한 장으로 엽니다. PSD로 내보낼 때 글자와 도형은 레이어별 픽셀로 변환됩니다.
- 원본 텍스트와 도형을 계속 편집하려면 파일 저장 창에서 JSON을 선택합니다. 완성 이미지는 PNG, JPEG, WebP 등으로 저장할 수 있습니다.

## 구현과 검증 범위

편집 엔진은 [miniPaint](https://github.com/viliusle/miniPaint/tree/c9192c15918eb61f7dd89e362cf8065a276b89e9)를 기반으로 합니다. 원본 이력 및 MIT 고지를 유지했습니다. PSD 입출력은 ag-psd를 사용합니다.

REA 6.8.0의 정적 분석 대상으로 [Adobe 공식 레이어 생성 예제](https://github.com/AdobeDocs/uxp-photoshop-plugin-samples/tree/d937f1a36f3a2149a92c3f5af56181a3caaae036/layer-creation-js-sample)를 사용했습니다. 파일 선택 → 문자열 읽기 → 활성 문서에 문자 레이어 추가 흐름을 이 편집기의 레이어 삽입 명령으로 구현했습니다. 분석 증거 ID는 `ev_12c2a7a366a34dc51e10c7afcbb36b1224553c0eaf1c37e29a72e2fe077fe51a`입니다.

현재 검증 범위는 브라우저 내 편집과 기본 RGB 픽셀 PSD 왕복입니다. Photoshop 데스크톱과의 전 기능·픽셀 단위 일치, 편집 가능한 스마트 오브젝트, CMYK 인쇄, Camera Raw 및 생성형 채우기는 지원 범위 밖입니다.

## 빌드 및 테스트

```sh
npm ci
npm run build
npx playwright install chromium
npm test
```

설치된 Chrome으로 검사하려면 `CHROME_BIN=/usr/bin/google-chrome npm test`를 사용합니다. 테스트는 실제 파일 메뉴로 레이어 두 장의 PSD를 열고 내려받아 픽셀·숨김·불투명도·순서를 비교한 뒤 한글과 영문이 든 텍스트 파일을 문자 레이어로 엽니다.
