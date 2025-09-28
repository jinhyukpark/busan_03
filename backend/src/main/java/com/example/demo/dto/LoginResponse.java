package com.example.demo.dto;

public class LoginResponse {
    public String token;
    public UserDto.UserResponse user;
    
    public LoginResponse() {}
    
    public LoginResponse(String token, UserDto.UserResponse user) {
        this.token = token;
        this.user = user;
    }
}
