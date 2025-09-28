# React + Spring Boot 프로젝트

Express + Node.js 프로젝트를 React 프론트엔드와 Spring Boot 백엔드로 마이그레이션한 프로젝트입니다.

## 🏗️ 프로젝트 구조

```
test01_next_spring2/
├── backend/                 # Spring Boot 백엔드
│   ├── src/main/java/com/example/demo/
│   │   ├── entity/         # JPA 엔티티
│   │   ├── repository/     # 데이터 접근 계층
│   │   ├── service/        # 비즈니스 로직
│   │   ├── controller/     # REST API 컨트롤러
│   │   ├── config/         # 설정 클래스
│   │   ├── security/       # 보안 설정
│   │   └── dto/           # 데이터 전송 객체
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/               # React 프론트엔드
│   ├── src/
│   │   ├── components/     # React 컴포넌트
│   │   ├── pages/         # 페이지 컴포넌트
│   │   ├── services/      # API 서비스
│   │   ├── types/         # TypeScript 타입 정의
│   │   └── styles/         # CSS 스타일
│   ├── package.json
│   └── public/
├── run-backend.sh         # 백엔드 실행 스크립트
├── run-frontend.sh        # 프론트엔드 실행 스크립트
├── run-all.sh            # 전체 프로젝트 실행 스크립트
└── README.md
```

## 🚀 실행 방법

### 1. 전체 프로젝트 실행 (권장)
```bash
./run-all.sh
```

### 2. 개별 실행

#### 백엔드만 실행
```bash
./run-backend.sh
```

#### 프론트엔드만 실행
```bash
./run-frontend.sh
```

## 📋 사전 요구사항

### 백엔드 (Spring Boot)
- Java 17 이상
- Maven 3.6 이상
- MariaDB (MySQL 호환)

### 프론트엔드 (React)
- Node.js 16 이상
- npm 8 이상

## 🗄️ 데이터베이스 설정

MariaDB가 설치되어 있고 다음 설정으로 구성되어 있어야 합니다:

```sql
-- 데이터베이스 생성
CREATE DATABASE IF NOT EXISTS busan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 사용자 생성 (이미 존재하는 경우 생략)
CREATE USER IF NOT EXISTS 'jin'@'localhost' IDENTIFIED BY 'park2213';
GRANT ALL PRIVILEGES ON busan.* TO 'jin'@'localhost';
FLUSH PRIVILEGES;
```

## 🌐 접속 주소

- **프론트엔드**: http://localhost:3000
- **백엔드 API**: http://localhost:8080
- **API 정보**: http://localhost:8080/api/info

## 📚 API 엔드포인트

### 인증 관련
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃
- `GET /api/auth/verify` - 세션 검증
- `GET /api/auth/profile/{id}` - 사용자 정보 조회
- `GET /api/auth/users` - 모든 사용자 조회
- `GET /api/auth/login-history` - 로그인 기록 조회

### 기타
- `GET /api/info` - API 정보

## 🔧 주요 기능

### 백엔드 (Spring Boot)
- JWT 기반 인증 시스템
- Spring Security 설정
- JPA/Hibernate를 통한 데이터베이스 연동
- CORS 설정
- 비밀번호 암호화 (BCrypt)
- 로그인 로그 및 세션 관리

### 프론트엔드 (React)
- TypeScript 기반 React 애플리케이션
- React Router를 통한 라우팅
- Axios를 통한 API 통신
- JWT 토큰 기반 인증
- 반응형 디자인
- 컴포넌트 기반 아키텍처

## 🎨 UI/UX

기존 Express 프로젝트의 디자인을 그대로 유지하면서 React 컴포넌트로 재구성했습니다:

- **메인 페이지**: 시스템 현황 및 기능 소개
- **로그인 페이지**: 회원가입/로그인 폼
- **팀원정보 페이지**: 팀원 목록 및 통계
- **프로젝트 관리 페이지**: 프로젝트 목록 및 통계

## 🔒 보안 기능

- JWT 토큰 기반 인증
- 비밀번호 해싱 (BCrypt)
- CORS 설정
- 로그인 시도 제한 (15분 내 5회 실패 시 차단)
- 로그인 로그 기록

## 📝 개발 노트

이 프로젝트는 기존 Express + Node.js 프로젝트를 React + Spring Boot로 완전히 마이그레이션한 것입니다. 

- 데이터베이스 스키마는 동일하게 유지
- API 엔드포인트는 기존과 호환되도록 설계
- UI/UX는 기존 디자인을 그대로 유지
- 기능적으로는 기존 프로젝트와 동일한 수준

## 🐛 문제 해결

### 백엔드 실행 오류
1. Java 17 이상이 설치되어 있는지 확인
2. Maven이 설치되어 있는지 확인
3. MariaDB가 실행 중인지 확인
4. 데이터베이스 연결 정보가 올바른지 확인

### 프론트엔드 실행 오류
1. Node.js 16 이상이 설치되어 있는지 확인
2. npm이 설치되어 있는지 확인
3. `npm install`로 의존성을 설치했는지 확인

### 데이터베이스 연결 오류
1. MariaDB 서비스가 실행 중인지 확인
2. 데이터베이스 `busan`이 생성되어 있는지 확인
3. 사용자 `jin`의 비밀번호가 `park2213`인지 확인