package com.example.demo.controller;

import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.LoginResponse;
import com.example.demo.dto.UserDto;
import com.example.demo.entity.LoginLog;
import com.example.demo.entity.User;
import com.example.demo.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserDto.UserResponse>> register(@Valid @RequestBody UserDto.RegisterRequest request) {
        try {
            UserDto.UserResponse user = userService.register(request);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("회원가입이 성공적으로 완료되었습니다!", user));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Object>> login(@Valid @RequestBody UserDto.LoginRequest request, HttpServletRequest httpRequest) {
        try {
            String ipAddress = getClientIpAddress(httpRequest);
            String userAgent = httpRequest.getHeader("User-Agent");
            
            String token = userService.login(request, ipAddress, userAgent);
            
            // 사용자 정보 조회
            UserDto.UserResponse user = userService.getUserById(
                userService.getUserByEmail(request.getEmail()).getId()
            );
            
            LoginResponse loginResponse = new LoginResponse();
            loginResponse.token = token;
            loginResponse.user = user;
            
            return ResponseEntity.ok(ApiResponse.success("로그인 성공!", loginResponse));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(HttpServletRequest request) {
        try {
            String authHeader = request.getHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                userService.logout(token);
            }
            
            return ResponseEntity.ok(ApiResponse.success("로그아웃 성공!"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    @GetMapping("/verify")
    public ResponseEntity<ApiResponse<UserDto.UserResponse>> verify(Authentication authentication) {
        try {
            User user = (User) authentication.getPrincipal();
            UserDto.UserResponse userResponse = new UserDto.UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getIsActive(),
                user.getEmailVerified()
            );
            
            return ResponseEntity.ok(ApiResponse.success("유효한 세션입니다", userResponse));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("유효하지 않은 세션입니다"));
        }
    }
    
    @GetMapping("/login-history")
    public ResponseEntity<ApiResponse<List<LoginLog>>> getLoginHistory(
            Authentication authentication,
            @RequestParam(defaultValue = "10") int limit) {
        try {
            User user = (User) authentication.getPrincipal();
            List<LoginLog> history = userService.getUserLoginHistory(user.getId(), limit);
            
            return ResponseEntity.ok(ApiResponse.success("로그인 기록을 조회했습니다", history));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    @GetMapping("/profile/{id}")
    public ResponseEntity<ApiResponse<UserDto.UserResponse>> getProfile(@PathVariable Long id) {
        try {
            UserDto.UserResponse user = userService.getUserById(id);
            return ResponseEntity.ok(ApiResponse.success("사용자 정보를 조회했습니다", user));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserDto.UserResponse>>> getAllUsers() {
        try {
            List<UserDto.UserResponse> users = userService.getAllUsers();
            return ResponseEntity.ok(ApiResponse.success("사용자 목록을 조회했습니다", users, users.size()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("서버 오류가 발생했습니다"));
        }
    }
    
    private String getClientIpAddress(HttpServletRequest request) {
        String xForwardedForHeader = request.getHeader("X-Forwarded-For");
        if (xForwardedForHeader == null) {
            return request.getRemoteAddr();
        } else {
            return xForwardedForHeader.split(",")[0];
        }
    }
}
