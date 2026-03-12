/* ═══════════════════════════════════════
            UserFullNameResponseDTO.java
═══════════════════════════════════════ */
// UserDTO.java
package main.dto;

public class UserFullNameResponseDTO {

    private String fullname;

    

    public UserFullNameResponseDTO(String fullname) {
		super();
		this.fullname = fullname;
	}
	public String getFullname() { return fullname; }
    public void setFullname(String fullname) { this.fullname = fullname; }
}