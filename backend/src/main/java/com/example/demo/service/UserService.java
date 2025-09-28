package com.example.demo.service;

import com.example.demo.dto.UserDto;
import com.example.demo.entity.LoginLog;
import com.example.demo.entity.User;
import com.example.demo.entity.UserSession;
import com.example.demo.repository.LoginLogRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.UserSessionRepository;
import com.example.demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private UserSessionRepository userSessionRepository;
    
    @Autowired
    private LoginLogRepository loginLogRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    public UserDto.UserResponse register(UserDto.RegisterRequest request) {
        // 이메일 중복 확인
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("이미 사용 중인 이메일입니다");
        }
        
        // 사용자명 중복 확인
        if (userRepository.existsByName(request.getUsername())) {
            throw new RuntimeException("이미 사용 중인 사용자명입니다");
        }
        
        // 사용자 생성
        User user = new User();
        user.setName(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        
        User savedUser = userRepository.save(user);
        
        return new UserDto.UserResponse(
            savedUser.getId(),
            savedUser.getName(),
            savedUser.getEmail(),
            savedUser.getPhone(),
            savedUser.getRole(),
            savedUser.getIsActive(),
            savedUser.getEmailVerified()
        );
    }
    
    public String login(UserDto.LoginRequest request, String ipAddress, String userAgent) {
        // 최근 로그인 시도 횟수 확인 (보안)
        LocalDateTime fifteenMinutesAgo = LocalDateTime.now().minusMinutes(15);
        long recentAttempts = loginLogRepository.countFailedAttemptsByIpAddress(ipAddress, fifteenMinutesAgo);
        
        if (recentAttempts >= 5) {
            loginLogRepository.save(new LoginLog(null, request.getEmail(), request.getEmail(), LoginLog.LoginType.FAILED));
            throw new RuntimeException("너무 많은 로그인 시도가 있었습니다. 15분 후 다시 시도해주세요.");
        }
        
        // 사용자 찾기
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isEmpty()) {
            loginLogRepository.save(new LoginLog(null, request.getEmail(), request.getEmail(), LoginLog.LoginType.FAILED));
            throw new RuntimeException("이메일 또는 비밀번호가 올바르지 않습니다");
        }
        
        User user = userOpt.get();
        
        // 사용자 활성화 상태 확인
        if (!user.getIsActive()) {
            loginLogRepository.save(new LoginLog(user.getId(), user.getName(), user.getEmail(), LoginLog.LoginType.FAILED));
            throw new RuntimeException("비활성화된 계정입니다");
        }
        
        // 비밀번호 검증
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            loginLogRepository.save(new LoginLog(user.getId(), user.getName(), user.getEmail(), LoginLog.LoginType.FAILED));
            throw new RuntimeException("이메일 또는 비밀번호가 올바르지 않습니다");
        }
        
        // 로그인 성공 로그
        LoginLog successLog = new LoginLog(user.getId(), user.getName(), user.getEmail(), LoginLog.LoginType.SUCCESS);
        successLog.setIpAddress(ipAddress);
        successLog.setUserAgent(userAgent);
        loginLogRepository.save(successLog);
        
        // 마지막 로그인 시간 업데이트
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
        
        // JWT 토큰 생성
        return jwtUtil.generateToken(user.getName());
    }
    
    public void logout(String token) {
        try {
            String username = jwtUtil.getUsernameFromToken(token);
            Optional<User> userOpt = userRepository.findByName(username);
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                LoginLog logoutLog = new LoginLog(user.getId(), user.getName(), user.getEmail(), LoginLog.LoginType.LOGOUT);
                loginLogRepository.save(logoutLog);
            }
        } catch (Exception e) {
            // 토큰이 유효하지 않은 경우 무시
        }
    }
    
    public UserDto.UserResponse getUserById(Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("사용자를 찾을 수 없습니다");
        }
        
        User user = userOpt.get();
        return new UserDto.UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getRole(),
            user.getIsActive(),
            user.getEmailVerified()
        );
    }
    
    public List<UserDto.UserResponse> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(user -> new UserDto.UserResponse(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getPhone(),
                    user.getRole(),
                    user.getIsActive(),
                    user.getEmailVerified()
                ))
                .collect(Collectors.toList());
    }
    
    public List<LoginLog> getUserLoginHistory(Long userId, int limit) {
        return loginLogRepository.findByUserIdOrderByLoginAtDesc(userId, 
            org.springframework.data.domain.PageRequest.of(0, limit));
    }
    
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email).orElse(null);
    }
}
