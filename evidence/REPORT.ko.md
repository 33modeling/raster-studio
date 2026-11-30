# 래스터 스튜디오 분석 보고서

REA · JavaScript로 조사한 대상은 Adobe UXP layer-creation-js-sample입니다.

## 분석 결과

- 증거 ID ev_12c2a7a366a34dc51e10c7afcbb36b1224553c0eaf1c37e29a72e2fe077fe51a. SHA-256 97dc039d2a40ebf38782cd9c774a2c9a82cddfc499f55ff805d7d4a40865c2e9.
- 공식 플러그인 예제에서 파일 선택 → UTF-8 읽기 → 활성 문서에 문자 레이어 추가 흐름을 확인했다.

## 구현 기능

- 편집 가능한 문자 레이어 삽입
- PSD 픽셀 레이어 순서·가시성·불투명도 왕복
- 브러시·지우개·선택·자르기·효과

## 검증 범위

Ghidra로 Photoshop 실행 파일을 분석한 기록은 없다. PSD 입출력은 ag-psd와 브라우저 왕복 검사로 확인했다.

[전체 보고서](https://33modeling.pages.dev/rea-board/reports.html#raster-studio)
