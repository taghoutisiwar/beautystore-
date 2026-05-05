package com.cosmetics.beautystore.repository;

import com.cosmetics.beautystore.entity.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProduitRepository extends JpaRepository<Produit, Long> {
    List<Produit> findByDisponibleTrue();
    List<Produit> findByCategorieIgnoreCase(String categorie);
}