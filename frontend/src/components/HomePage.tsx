// components/HomePage.tsx
import React, { useState, useEffect } from 'react';
import { authService } from '../services/api';

const HomePage: React.FC = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeProjects: 3,
    teamMembers: 10,
    systemUptime: '99.9%'
  });

  useEffect(() => {
    loadSystemStats();
  }, []);

  const loadSystemStats = async () => {
    try {
      const response = await authService.getAllUsers();
      if (response.success) {
        setStats(prev => ({
          ...prev,
          totalUsers: response.count || 0
        }));
      }
    } catch (error) {
      console.error('사용자 수 로드 실패:', error);
    }
  };

  return (
    <div className="main-content">
      <div className="welcome-section card">
        <h1 className="welcome-title">🚀 환영합니다!</h1>
        <p className="welcome-subtitle">React + Spring Boot로 구축된 통합 관리 시스템</p>
        
        <div className="grid grid-3">
          <div className="feature-card card">
            <div className="feature-icon">👥</div>
            <h3 className="feature-title">팀원 관리</h3>
            <p className="feature-description">팀원 정보를 체계적으로 관리하고 조직도를 확인할 수 있습니다.</p>
            <a href="/team" className="btn btn-primary">팀원정보 보기</a>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">📋</div>
            <h3 className="feature-title">프로젝트 관리</h3>
            <p className="feature-description">프로젝트를 효율적으로 관리하고 진행 상황을 추적할 수 있습니다.</p>
            <a href="/projects" className="btn btn-primary">프로젝트 관리</a>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">🔐</div>
            <h3 className="feature-title">보안 시스템</h3>
            <p className="feature-description">안전한 로그인 시스템과 사용자 인증을 제공합니다.</p>
            <a href="/login" className="btn btn-primary">로그인하기</a>
          </div>
        </div>
      </div>
      
      <div className="stats-section card">
        <h2 className="stats-title">📊 시스템 현황</h2>
        <div className="grid grid-4">
          <div className="stat-item">
            <div className="stat-number">{stats.totalUsers}</div>
            <div className="stat-label">총 사용자 수</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.activeProjects}</div>
            <div className="stat-label">진행 중인 프로젝트</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.teamMembers}</div>
            <div className="stat-label">팀원 수</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.systemUptime}</div>
            <div className="stat-label">시스템 가동시간</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
