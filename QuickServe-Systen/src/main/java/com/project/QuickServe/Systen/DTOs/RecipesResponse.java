package com.project.QuickServe.Systen.DTOs;

import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class RecipesResponse {
    private List<RecipeDTO> recipes;

    public List<RecipeDTO> getRecipes() {
        return recipes;
    }

    public void setRecipes(List<RecipeDTO> recipes) {
        this.recipes = recipes;
    }
}