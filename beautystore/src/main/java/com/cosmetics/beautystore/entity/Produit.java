package com.cosmetics.beautystore.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "produits")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Produit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    private String description;

    @Column(nullable = false)
    private BigDecimal prix;

    private BigDecimal prixAncien; // pour les promos

    private String marque;
    private String categorie;   // VISAGE, CORPS, MAQUILLAGE, PARFUM
    private String imageEmoji;  // ex: 🧴 (temporaire sans upload)
    private String badge;       // "Nouveau", "-20%", null

    private boolean disponible;
}