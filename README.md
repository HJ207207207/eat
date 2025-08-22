# 경기도의회 오늘 뭐 먹지? 🍽️

광교중앙역 주변 식당 랜덤 추천 웹서비스

## 소개

경기도의회 직원들의 점심 메뉴 선택을 도와주는 웹서비스입니다. 광교중앙역 주변의 다양한 식당들 중에서 랜덤으로 추천해드립니다.

## 주요 기능

### 1. 랜덤 음식 추천
- "랜덤 추천받기" 버튼을 클릭하면 전체 식당 중에서 하나를 랜덤으로 추천

### 2. 음식 종류 필터링
- 원하지 않는 음식 종류를 클릭하여 제외 가능
- 제외된 카테고리는 붉은색으로 표시되며 취소선이 적용됨
- 다시 클릭하면 필터 해제

### 3. 식당 직접 선택 후 랜덤 선정
- 식당 카드를 클릭하여 후보 선택
- 선택된 식당들 중에서 랜덤으로 하나 선정

## 사용 방법

1. 웹사이트에 접속합니다
2. 싫어하는 음식 종류가 있다면 필터에서 클릭하여 제외합니다
3. 다음 중 하나를 선택합니다:
   - 전체 랜덤 추천: "랜덤 추천받기" 버튼 클릭
   - 선택 후 랜덤: 원하는 식당들을 클릭 후 "선택한 식당 중 랜덤 선정" 버튼 클릭

## 기술 스택

- HTML5
- CSS3 (반응형 디자인)
- Vanilla JavaScript

## 로컬 실행 방법

1. 리포지토리를 클론합니다
```bash
git clone [repository-url]
```

2. 프로젝트 폴더로 이동합니다
```bash
cd 250728-todaymenu
```

3. 웹 브라우저에서 `index.html` 파일을 엽니다

## GitHub Pages 배포

1. GitHub 리포지토리 Settings로 이동
2. Pages 섹션에서 Source를 "Deploy from a branch"로 설정
3. Branch를 main (또는 master)로 설정하고 Save
4. 배포된 URL로 접속

## 포함된 식당 목록

- 한식: 백채김치찌개, 육전면사무소, 국수나무
- 중식: 홍콩반점
- 일식: 돈까스클럽, 역전우동
- 분식: 김밥천국, 신전떡볶이
- 샌드위치: 서브웨이, 에그드랍
- 도시락: 한솥도시락, 토마토도시락
- 패스트푸드: 맘스터치, 버거킹
- 기타: 본죽, 포베이, 샐러디, 파리바게뜨, 이삭토스트, 미스터피자

## 기여 방법

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.