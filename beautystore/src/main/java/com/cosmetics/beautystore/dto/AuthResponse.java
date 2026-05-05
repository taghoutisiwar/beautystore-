package com.cosmetics.beautystore.dto;

import lombok.*;

@Data
@AllArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String email;
    private String nom;
    private String prenom;
    private String role;
}