// components/ProjectsPage.tsx
import React from 'react';

const ProjectsPage: React.FC = () => {
  return (
    <div className="main-content">
      <div className="project-section card">
        <h2 className="section-title">📋 프로젝트 관리</h2>
        <div className="project-list">
          <div className="project-item card">
            <div className="project-name">React + Spring Boot 로그인 시스템</div>
            <div className="project-description">사용자 인증 및 세션 관리를 위한 웹 애플리케이션 개발</div>
          </div>
          <div className="project-item card">
            <div className="project-name">팀 관리 시스템</div>
            <div className="project-description">팀원 정보 관리 및 조직도 구축 프로젝트</div>
          </div>
          <div className="project-item card">
            <div className="project-name">프로젝트 대시보드</div>
            <div className="project-description">프로젝트 진행 상황을 시각화하는 대시보드 개발</div>
          </div>
        </div>
      </div>
      
      <div className="stats-section card">
        <h2 className="stats-title">📈 프로젝트 통계</h2>
        <div className="grid grid-4">
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">진행 중인 프로젝트</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1</div>
            <div className="stat-label">완료된 프로젝트</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div className="stat-label">전체 진행률</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2</div>
            <div className="stat-label">이번 주 완료 예정</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
