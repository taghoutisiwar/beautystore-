package com.cosmetics.beautystore.controller;

import com.cosmetics.beautystore.entity.Produit;
import com.cosmetics.beautystore.repository.ProduitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/produits")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ProduitController {

    private final ProduitRepository produitRepository;

    @GetMapping
    public List<Produit> getAll() {
        return produitRepository.findByDisponibleTrue();
    }

    @GetMapping("/categorie/{cat}")
    public List<Produit> getByCategorie(@PathVariable String cat) {
        return produitRepository.findByCategorieIgnoreCase(cat);
    }
}