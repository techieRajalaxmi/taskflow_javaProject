/* ═══════════════════════════════════════
            UserAuth.java
═══════════════════════════════════════ */
// UserAuth.java
package main.service;

import main.config.JwtUtil;
import main.dto.AuthResponse;
import main.dto.UserRequestDTO;
import main.dto.UserIdNameResponseDTO;
//import main.entity.AuthResponse;
import main.entity.UserEntity;
//import main.entity.UserDTO;
import main.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class UserAuth {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    /**
     * Register a new user.
     * Returns success message or error string.
     */
    public String register(UserRequestDTO dto) {
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            return "EMAIL_EXISTS";
        }
        UserEntity user = new UserEntity();
        user.setFullname(dto.getFullname());
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword())); // BCrypt hash
        user = userRepository.save(user);
        return "OK:" + user.getId();
    }

    /**
     * Login — returns AuthResponse on success, null on failure.
     */
    public AuthResponse login(String email, String rawPassword) {
        Optional<UserEntity> opt = userRepository.findByEmail(email);
        if (opt.isPresent()) {
            UserEntity user = opt.get();
            if (passwordEncoder.matches(rawPassword, user.getPassword())) {
                String token = jwtUtil.generateToken(email);
                return new AuthResponse(token, "Login Successful",
                        user.getEmail(), user.getFullname(),user.getId());
            }
        }
        return null;
    }
    
    public List<UserIdNameResponseDTO> findAllUsers(){
    	List<UserIdNameResponseDTO> list=new ArrayList<>();
    	List<UserEntity> userList= userRepository.findAll();
    	for (UserEntity user : userList) {
			list.add(new UserIdNameResponseDTO(user.getId(),user.getFullname()));
		}
    	return list;
    }
    	
//		public String findUserFullName(Long id) {
//			if (!userRepository.existsById(id)) {
//				return "User not found";
//			}
//		    UserEntity user = userRepository.findById(id)
//		            .orElseThrow(() -> new RuntimeException("User not found"));
//		    return user.getFullname();
//		}
}