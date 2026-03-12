/* ═══════════════════════════════════════
            AuthResponse.java
═══════════════════════════════════════ */
// AuthResponse.java
package main.dto;

public class AuthResponse {
    private String token;
    private String message;
    private String email;
    private String fullname;
    private Long id;

    public AuthResponse(String token, String message, String email, String fullname,Long id) {
        this.token    = token;
        this.message  = message;
        this.email    = email;
        this.fullname = fullname;
        this.id		  = id;
    }

    public String getToken()    { return token; }
    public String getMessage()  { return message; }
    public String getEmail()    { return email; }
    public String getFullname() { return fullname; }
    public Long   getId()       { return id; }
}