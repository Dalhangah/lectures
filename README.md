# 슬기로울 달샘 강의실

빌드나 설치 없이 동작하는 정적 사이트입니다.

- `index.html`: 강의실 메인과 달항아 채널 링크
- `instructor/index.html`: 별도 강사소개 및 주요 이력
- `ai-copyright/index.html`: 상상플레이 6차시 강의
- `ai-copyright/slides/`: 원본과 같은 순서의 슬라이드 48장 (WebP)
- `assets/`: 공통 스타일, 발표 조작 코드, 달항아 로고

## 확인

ZIP을 푼 뒤 `index.html`을 열면 됩니다. 발표 화면에서 좌우 화살표로 넘기고, 브라우저가 지원하면 F로 전체 화면을 켤 수 있습니다. 오른쪽 메뉴에서 목차와 공개 참고 자료를 볼 수 있습니다.

## GitHub Pages 배포

1. ZIP을 풀고, `index.html`, `assets/`, `instructor/`, `ai-copyright/` 등을 `lectures` 저장소 **최상위**에 그대로 커밋합니다. ZIP 파일 하나만 올리면 사이트가 열리지 않습니다.
2. 저장소 `Settings → Pages`에서 `Deploy from a branch → main → / (root)`를 선택하고 저장합니다.
3. 배포 완료 후 Pages 화면에 표시된 URL을 엽니다. 링크와 이미지가 저장소 하위 경로에서도 작동하도록 상대 경로를 사용합니다.

배포 전 슬라이드에 포함된 QR, 이미지, 사례 자료의 공개 범위를 확인하세요. 웹 파일 묶음에는 비공개 Drive 자료 링크나 자문 회신서를 별도로 포함하지 않았습니다. GitHub Pages 설정이나 저장소 공개 여부는 이 패키지가 변경하지 않습니다.

[GitHub 공식 배포 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
