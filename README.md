# 상세 페이지 생성하기 프로젝트

React + Vite를 사용한 상세 페이지 생성 및 관리 시스템입니다.

## 프로젝트 구조

```
detailpage/
├── frontend/          # React + Vite 프론트엔드
│   ├── src/
│   │   ├── components/    # React 컴포넌트
│   │   │   ├── ui/        # 재사용 가능한 UI 컴포넌트
│   │   │   ├── Sidebar.tsx
│   │   │   ├── ProductList.tsx
│   │   │   └── ProductForm.tsx
│   │   ├── App.tsx        # 메인 앱 컴포넌트
│   │   ├── main.tsx       # 앱 진입점
│   │   └── index.css      # 글로벌 스타일
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── backend/           # Express.js 백엔드
    ├── src/
    │   ├── routes/        # API 라우트
    │   ├── models/        # 데이터 모델
    │   ├── middleware/    # 미들웨어
    │   ├── utils/         # 유틸리티 함수
    │   └── app.js         # 메인 서버 파일
    ├── package.json
    └── env.example
```

## 기술 스택

### Frontend

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링
- **Radix UI** - 접근성 좋은 UI 컴포넌트
- **Lucide React** - 아이콘

### Backend

- **Node.js** - 런타임 환경
- **Express.js** - 웹 프레임워크
- **CORS** - 크로스 오리진 요청 처리
- **Helmet** - 보안 헤더 설정

## 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd detailpage
```

### 2. 프론트엔드 설정

```bash
cd frontend
npm install
npm run dev
```

### 3. 백엔드 설정

```bash
cd ../backend
npm install
cp env.example .env
npm run dev
```

## 주요 기능

### 프론트엔드

- **사이드바**: 워킹스페이스 관리 및 네비게이션
- **상품 목록**: 상품 데이터를 테이블 형태로 표시
- **상품 등록**: 새로운 상품 정보 입력 폼
- **반응형 디자인**: 다양한 화면 크기 지원

### 백엔드

- **RESTful API**: 상품 CRUD 작업
- **미들웨어**: CORS, 보안 헤더 설정
- **에러 핸들링**: 체계적인 에러 처리

## 개발 가이드

### 프론트엔드 개발

```bash
cd frontend
npm run dev        # 개발 서버 실행
npm run build      # 프로덕션 빌드
npm run preview    # 빌드 결과 미리보기
```

### 백엔드 개발

```bash
cd backend
npm run dev        # 개발 서버 실행 (nodemon)
npm start          # 프로덕션 서버 실행
```

## API 엔드포인트

- `GET /` - 서버 상태 확인
- `GET /api/health` - 헬스 체크
- `GET /api/products` - 상품 목록 조회
- `POST /api/products` - 상품 생성
- `PUT /api/products/:id` - 상품 수정
- `DELETE /api/products/:id` - 상품 삭제

## 환경 변수

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 라이센스

MIT License

## 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
