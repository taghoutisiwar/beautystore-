package com.cosmetics.beautystore;

import com.cosmetics.beautystore.entity.Produit;
import com.cosmetics.beautystore.repository.ProduitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

import com.cosmetics.beautystore.entity.Utilisateur;
import com.cosmetics.beautystore.repository.UtilisateurRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProduitRepository produitRepository;
    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        // ── Produits ──
        if (produitRepository.count() == 0) {
            produitRepository.saveAll(List.of(
                    Produit.builder().nom("Crème Hydratante Apaisante").marque("La Roche-Posay")
                            .description("Formule enrichie en eau thermale, idéale pour les peaux sensibles.")
                            .prix(new BigDecimal("48")).prixAncien(new BigDecimal("60"))
                            .categorie("VISAGE").imageEmoji("🧴").badge("-20%").disponible(true).build(),

                    Produit.builder().nom("Sérum Éclat à la Rose").marque("Caudalie")
                            .description("Concentré de polyphénols et d'acide hyaluronique pour un teint lumineux.")
                            .prix(new BigDecimal("95"))
                            .categorie("VISAGE").imageEmoji("🌹").badge("Nouveau").disponible(true).build(),

                    Produit.builder().nom("Huile Prodigieuse Or").marque("Nuxe")
                            .description("Huile sèche multi-usages visage, corps et cheveux aux reflets dorés.")
                            .prix(new BigDecimal("72"))
                            .categorie("CORPS").imageEmoji("✨").disponible(true).build(),

                    Produit.builder().nom("Eau Micellaire Sensibio").marque("Bioderma")
                            .description("Démaquillant doux et apaisant, respectueux des peaux réactives.")
                            .prix(new BigDecimal("32"))
                            .categorie("VISAGE").imageEmoji("🫧").disponible(true).build(),

                    Produit.builder().nom("Crème Mains à la Rose").marque("L'Occitane")
                            .description("Texture fondante enrichie en beurre de karité, parfumée à la rose.")
                            .prix(new BigDecimal("38")).prixAncien(new BigDecimal("45"))
                            .categorie("CORPS").imageEmoji("🌺").badge("-15%").disponible(true).build(),

                    Produit.builder().nom("Masque Purifiant Argile").marque("Vichy")
                            .description("Masque bi-hebdomadaire à l'argile kaolin pour purifier les pores.")
                            .prix(new BigDecimal("55"))
                            .categorie("VISAGE").imageEmoji("💆").badge("Nouveau").disponible(true).build()
            ));
            System.out.println("✅ Produits initialisés");
        }

        // ── Admin ──
        if (!utilisateurRepository.existsByEmail("admin@beautystore.tn")) {
            utilisateurRepository.save(
                    Utilisateur.builder()
                            .nom("Admin")
                            .prenom("BeautyStore")
                            .email("admin@beautystore.tn")
                            .motDePasse(passwordEncoder.encode("admin123"))
                            .role(Utilisateur.Role.ADMIN)
                            .build()
            );
            System.out.println("✅ Admin créé : admin@beautystore.tn / admin123");
        }
    }
}