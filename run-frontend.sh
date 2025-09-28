#!/bin/bash

# React 프론트엔드 실행 스크립트

echo "🚀 React 프론트엔드를 시작합니다..."

# 프론트엔드 디렉토리로 이동
cd frontend

# Node.js가 설치되어 있는지 확인
if ! command -v node &> /dev/null; then
    echo "❌ Node.js가 설치되어 있지 않습니다. Node.js를 설치해주세요."
    exit 1
fi

# npm이 설치되어 있는지 확인
if ! command -v npm &> /dev/null; then
    echo "❌ npm이 설치되어 있지 않습니다. npm을 설치해주세요."
    exit 1
fi

echo "✅ Node.js 버전 확인 완료: $(node --version)"
echo "✅ npm 버전 확인 완료: $(npm --version)"

# 의존성이 설치되어 있는지 확인
if [ ! -d "node_modules" ]; then
    echo "📦 의존성을 설치합니다..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo "❌ 의존성 설치 실패"
        exit 1
    fi
fi

echo "✅ 의존성 확인 완료"

# React 개발 서버 실행
echo "🎉 React 개발 서버를 실행합니다..."
echo "📍 프론트엔드 주소: http://localhost:3000"
echo "📍 백엔드 API 주소: http://localhost:8080"
echo "=" | cat - /dev/stdin | head -c 60 && echo ""

npm start
