/* ═══════════════════════════════════════
            UserController.java
═══════════════════════════════════════ */
// UserController.java
package main.controller;

import jakarta.validation.Valid;
import main.dto.AuthResponse;
import main.dto.UserRequestDTO;
import main.dto.UserFullNameResponseDTO;
import main.dto.UserIdNameResponseDTO;
//import main.entity.AuthResponse;
import main.entity.UserEntity;
//import main.entity.UserDTO;
import main.service.UserAuth;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;
import java.util.Map;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class UserController {

    @Autowired
    private UserAuth service;
    
    @GetMapping("/users")
    public ResponseEntity<List<UserIdNameResponseDTO>> findUsersForAssign(){
    	return ResponseEntity.ok(service.findAllUsers());
    }
    
//    @GetMapping("/users/{userId}")
//    public ResponseEntity<UserFullNameResponseDTO> findUserNameById(@PathVariable Long userId) {
//        String fullname = service.findUserFullName(userId);
//        return ResponseEntity.ok(new UserFullNameResponseDTO(fullname));
//    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@Valid @RequestBody UserRequestDTO dto) {
        String result = service.register(dto);
        if ("EMAIL_EXISTS".equals(result)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Email already exists. Please use a different email."));
        }
        return ResponseEntity.status(201)
                .body(Map.of("message", "Registered successfully! Please log in."));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody UserEntity user) {
        AuthResponse res = service.login(user.getEmail(), user.getPassword());
        if (res != null) {
            return ResponseEntity.ok(res);
        }
        return ResponseEntity.status(401)
                .body(Map.of("message", "Invalid email or password. Please try again."));
    }
}