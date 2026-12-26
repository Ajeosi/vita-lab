# VITA LAB 홈페이지 관리

[웹 편집기](https://app.pagescms.org/github/Ajeosi/vita-lab) · [홈페이지](https://ajeosi.github.io/vita-lab/) · [배포 상태](https://github.com/Ajeosi/vita-lab/actions)

## 다른 컴퓨터에서 편집하기

1. 위의 웹 편집기를 열고 **Sign in with GitHub**로 로그인합니다. 프로젝트를 고르는 화면에서는 **Ajeosi/vita-lab**을 선택합니다.
2. **논문** 또는 **구성원**을 엽니다. 기존 항목을 펼쳐 수정하거나 **Add item**으로 새 항목을 추가합니다.
3. **Save**를 누르면 저장 내역이 GitHub에 남고 홈페이지가 갱신됩니다. [변경 내역](https://github.com/Ajeosi/vita-lab/commits/main/)에서 저장을 확인할 수 있습니다. 배포에는 몇 분이 걸릴 수 있습니다.

공용 컴퓨터에서는 작업을 마친 뒤 Pages CMS와 GitHub 양쪽에서 로그아웃하세요.

### 논문

발행일은 2026.05.22, 2026.05 또는 2026처럼 입력하세요. 홈페이지에는 날짜순으로 정렬되며, 최신 논문 세 편이 첫 화면에 나옵니다. PubMed 번호를 입력하면 원문 정보로 연결됩니다. 번호가 없으면 DOI를 사용하고, 둘 다 없으면 제목으로 PubMed를 검색합니다. 중복 등록을 피하려면 먼저 [논문 목록](https://ajeosi.github.io/vita-lab/#publication)에서 DOI나 제목으로 찾아보세요.

### 구성원

직책이나 연구 분야를 수정할 수 있습니다. 졸업한 분은 구분을 **이전 구성원**으로 변경하면 사진과 이력이 유지됩니다. 사진을 비우면 물고기 그림이 나옵니다. 업로드는 8MB 이내 JPG, PNG, WebP를 지원합니다.

사진은 업로드하는 즉시 공개될 수 있습니다. 공개에 동의한 자료만 사용하세요. 목록에서 사진을 바꿔도 이전 파일과 변경 이력이 저장소에 남을 수 있습니다.

## 관리 파일

Pages CMS가 읽고 쓰는 파일은 `papers.json`과 `members.json`입니다. 사진은 `portraits/`에 저장하며 입력 양식은 `.pages.yml`에서 관리합니다. 기존 웹 편집기 주소는 로그인 안내 화면으로 연결됩니다.
