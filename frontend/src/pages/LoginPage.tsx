// pages/LoginPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { LoginRequest, RegisterRequest } from '../types';

const LoginPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loginData, setLoginData] = useState<LoginRequest>({
    email: 'testuser@example.com',
    password: 'password123'
  });
  const [registerData, setRegisterData] = useState<RegisterRequest>({
    username: '',
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // 저장된 사용자 정보 확인
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setLoginData(prev => ({ ...prev, email: user.email }));
    }
  }, []);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await authService.login(loginData);
      if (response.success && response.data) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        showMessage('success', `로그인 성공! 환영합니다, ${response.data.user.name}님!`);
        
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        showMessage('error', response.message || '로그인에 실패했습니다.');
      }
    } catch (error: any) {
      showMessage('error', error.response?.data?.message || '네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await authService.register(registerData);
      if (response.success) {
        showMessage('success', `회원가입 성공! 이메일: ${registerData.email}`);
        setRegisterData({ username: '', email: '', password: '', phone: '' });
        setTimeout(() => {
          setActiveTab('login');
        }, 2000);
      } else {
        showMessage('error', response.message || '회원가입에 실패했습니다.');
      }
    } catch (error: any) {
      showMessage('error', error.response?.data?.message || '네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page">
      <Link to="/" className="back-btn">← 메인으로</Link>
      
      <div className="login-container">
        <div className="logo">
          <h1>NAVER</h1>
          <p>React + Spring Boot 로그인</p>
        </div>
        
        <div className="tab-container">
          <div 
            className={`tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            로그인
          </div>
          <div 
            className={`tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            회원가입
          </div>
        </div>
        
        {message && (
          <div className={`message ${message.type} ${message.type === 'success' ? 'success' : 'error'}`}>
            {message.text}
          </div>
        )}
        
        {/* 로그인 폼 */}
        {activeTab === 'login' && (
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-container">
              <div className="input-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="아이디 또는 이메일"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="비밀번호"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  required
                />
                <span 
                  className="password-toggle"
                  onClick={togglePassword}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </span>
              </div>
              
              <div className="options">
                <label className="keep-login">
                  <input type="checkbox" defaultChecked />
                  로그인 상태 유지
                </label>
                <div className="ip-security">
                  IP보안
                  <div className="toggle-switch"></div>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary login-btn"
                disabled={loading}
              >
                {loading ? '로그인 중...' : '로그인'}
              </button>
              
              <div className="biometric-text">지문·얼굴 인증을 설정했다면</div>
              <button type="button" className="btn btn-outline passkey-btn">
                패스키 로그인
              </button>
            </div>
          </form>
        )}
        
        {/* 회원가입 폼 */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="register-form">
            <div className="form-container">
              <div className="input-group">
                <input
                  type="text"
                  className="form-input"
                  placeholder="이름"
                  value={registerData.username}
                  onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <input
                  type="email"
                  className="form-input"
                  placeholder="이메일"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="비밀번호"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  required
                />
                <span 
                  className="password-toggle"
                  onClick={togglePassword}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </span>
              </div>
              
              <div className="input-group">
                <input
                  type="tel"
                  className="form-input"
                  placeholder="전화번호 (선택사항)"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary login-btn"
                disabled={loading}
              >
                {loading ? '가입 중...' : '회원가입'}
              </button>
            </div>
          </form>
        )}
        
        <div className="footer-links">
          <button type="button" className="footer-link-btn" onClick={() => alert('비밀번호 찾기 기능은 준비 중입니다.')}>비밀번호 찾기</button>
          <button type="button" className="footer-link-btn" onClick={() => alert('아이디 찾기 기능은 준비 중입니다.')}>아이디 찾기</button>
          <button type="button" className="footer-link-btn" onClick={() => setActiveTab('register')}>회원가입</button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
