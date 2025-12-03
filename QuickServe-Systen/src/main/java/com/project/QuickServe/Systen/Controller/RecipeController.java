package com.project.QuickServe.Systen.Controller;

import com.project.QuickServe.Systen.Models.Recipe;
import com.project.QuickServe.Systen.Service.RecipeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/recipes")
public class RecipeController {
    private final RecipeService recipeService;

    public RecipeController(RecipeService recipeService) {
        this.recipeService = recipeService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Recipe> getRecipe(@PathVariable Long id){
        return recipeService.getRecipeById(id)
                .map(recipe -> ResponseEntity.ok(recipe))
                .orElseGet(()->ResponseEntity.notFound().build());
    }

    @GetMapping
    public Map<String, List<Recipe>> getAllRecipes() {
        return Map.of("recipes", recipeService.getAllRecipes());
    }

    @GetMapping("/name")
    public String name(){
        return "kathir";
    }

    //    @GetMapping("/import")
//    public String importRecipes() {
//        recipeService.importRecipesFromDummyJson();
//        return "Recipes imported successfully!";
//    }
}