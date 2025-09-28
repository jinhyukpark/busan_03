// components/Header.tsx
import React from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  user?: any;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>NAVER</h1>
          <p>React + Spring Boot</p>
        </div>
        
        <nav className="nav-menu">
          <Link to="/" className="nav-item">홈</Link>
          <Link to="/projects" className="nav-item">프로젝트 관리</Link>
          <Link to="/team" className="nav-item">팀원정보</Link>
        </nav>
        
        <div className="user-info">
          <div className="user-avatar">
            {user ? user.name.charAt(0) : '?'}
          </div>
          {user ? (
            <button className="btn btn-outline" onClick={onLogout}>
              로그아웃
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary">
              로그인
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
