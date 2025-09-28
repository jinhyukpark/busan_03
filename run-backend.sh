#!/bin/bash

# Spring Boot 백엔드 실행 스크립트

echo "🚀 Spring Boot 백엔드를 시작합니다..."

# 백엔드 디렉토리로 이동
cd backend

# Maven이 설치되어 있는지 확인
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven이 설치되어 있지 않습니다. Maven을 설치해주세요."
    exit 1
fi

# Java가 설치되어 있는지 확인
if ! command -v java &> /dev/null; then
    echo "❌ Java가 설치되어 있지 않습니다. Java 17 이상을 설치해주세요."
    exit 1
fi

# Java 버전 확인
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | awk -F '.' '{print $1}')
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo "❌ Java 17 이상이 필요합니다. 현재 버전: $JAVA_VERSION"
    exit 1
fi

echo "✅ Java 버전 확인 완료: $(java -version 2>&1 | head -n 1)"

# 의존성 다운로드 및 컴파일
echo "📦 의존성을 다운로드하고 컴파일합니다..."
mvn clean compile

if [ $? -ne 0 ]; then
    echo "❌ 컴파일 실패"
    exit 1
fi

echo "✅ 컴파일 완료"

# Spring Boot 애플리케이션 실행
echo "🎉 Spring Boot 애플리케이션을 실행합니다..."
echo "📍 서버 주소: http://localhost:8080"
echo "📍 API 정보: http://localhost:8080/api/info"
echo "=" | cat - /dev/stdin | head -c 60 && echo ""

mvn spring-boot:run
