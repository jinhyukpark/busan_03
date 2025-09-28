// components/TeamPage.tsx
import React, { useState, useEffect } from 'react';
import { authService } from '../services/api';
import { User } from '../types';

const TeamPage: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    try {
      const response = await authService.getAllUsers();
      if (response.success && response.data) {
        setTeamMembers(response.data);
      } else {
        // 기본 팀원 데이터
        const defaultMembers = [
          { id: 1, name: '김개발', email: 'kim@example.com', role: '개발팀장', isActive: true, emailVerified: true },
          { id: 2, name: '이디자인', email: 'lee@example.com', role: '디자인팀장', isActive: true, emailVerified: true },
          { id: 3, name: '박기획', email: 'park@example.com', role: '기획팀장', isActive: true, emailVerified: true },
          { id: 4, name: '최백엔드', email: 'choi@example.com', role: '백엔드 개발자', isActive: true, emailVerified: true },
          { id: 5, name: '정프론트', email: 'jung@example.com', role: '프론트엔드 개발자', isActive: true, emailVerified: true }
        ];
        setTeamMembers(defaultMembers);
      }
    } catch (error) {
      console.error('팀원 정보 로드 실패:', error);
      // 기본 팀원 데이터
      const defaultMembers = [
        { id: 1, name: '김개발', email: 'kim@example.com', role: '개발팀장', isActive: true, emailVerified: true },
        { id: 2, name: '이디자인', email: 'lee@example.com', role: '디자인팀장', isActive: true, emailVerified: true },
        { id: 3, name: '박기획', email: 'park@example.com', role: '기획팀장', isActive: true, emailVerified: true },
        { id: 4, name: '최백엔드', email: 'choi@example.com', role: '백엔드 개발자', isActive: true, emailVerified: true },
        { id: 5, name: '정프론트', email: 'jung@example.com', role: '프론트엔드 개발자', isActive: true, emailVerified: true }
      ];
      setTeamMembers(defaultMembers);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center">로딩 중...</div>;
  }

  return (
    <div className="main-content">
      <div className="team-section card">
        <h2 className="section-title">👥 팀원정보</h2>
        <div className="grid grid-3">
          {teamMembers.map(member => (
            <div key={member.id} className="team-member card">
              <div className="member-avatar">
                {member.name ? member.name.charAt(0) : '?'}
              </div>
              <div className="member-name">{member.name || '이름 없음'}</div>
              <div className="member-role">{member.role || '사용자'}</div>
              <div className="member-email">{member.email}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="stats-section card">
        <h2 className="stats-title">👨‍💼 팀 현황</h2>
        <div className="grid grid-4">
          <div className="stat-item">
            <div className="stat-number">{teamMembers.length}</div>
            <div className="stat-label">총 팀원 수</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5</div>
            <div className="stat-label">개발팀</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">디자인팀</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2</div>
            <div className="stat-label">기획팀</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
