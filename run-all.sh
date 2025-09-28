#!/bin/bash

# 전체 프로젝트 실행 스크립트 (React + Spring Boot)

echo "🚀 React + Spring Boot 프로젝트를 시작합니다..."
echo "=" | cat - /dev/stdin | head -c 60 && echo ""

# 현재 디렉토리 확인
PROJECT_DIR="/Users/jin/devdevil0625/sourceTest/cursor/test01_next_spring2"
cd "$PROJECT_DIR"

# 백그라운드에서 백엔드 실행
echo "🔧 Spring Boot 백엔드를 백그라운드에서 시작합니다..."
./run-backend.sh &
BACKEND_PID=$!

# 백엔드가 시작될 때까지 잠시 대기
echo "⏳ 백엔드 시작을 기다립니다..."
sleep 10

# 프론트엔드 실행
echo "🎨 React 프론트엔드를 시작합니다..."
./run-frontend.sh &
FRONTEND_PID=$!

echo "=" | cat - /dev/stdin | head -c 60 && echo ""
echo "🎉 프로젝트가 성공적으로 시작되었습니다!"
echo "📍 프론트엔드: http://localhost:3000"
echo "📍 백엔드 API: http://localhost:8080"
echo "📍 API 정보: http://localhost:8080/api/info"
echo "=" | cat - /dev/stdin | head -c 60 && echo ""

# 프로세스 종료 함수
cleanup() {
    echo ""
    echo "🛑 프로젝트를 종료합니다..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ 모든 프로세스가 종료되었습니다."
    exit 0
}

# Ctrl+C 신호 처리
trap cleanup SIGINT

# 프로세스들이 실행 중인지 확인
while true; do
    if ! kill -0 $BACKEND_PID 2>/dev/null; then
        echo "❌ 백엔드 프로세스가 종료되었습니다."
        cleanup
    fi
    if ! kill -0 $FRONTEND_PID 2>/dev/null; then
        echo "❌ 프론트엔드 프로세스가 종료되었습니다."
        cleanup
    fi
    sleep 5
done
