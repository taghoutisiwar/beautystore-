package com.cosmetics.beautystore.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(origins = "http://localhost:5173")
public class TestController {

    @GetMapping("/hello")
    public String hello(Authentication auth) {
        return "✅ Connecté en tant que : " + auth.getName()
                + " | Rôle : " + auth.getAuthorities();
    }
}