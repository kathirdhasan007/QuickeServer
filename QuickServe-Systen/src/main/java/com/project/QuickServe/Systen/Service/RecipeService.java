package com.project.QuickServe.Systen.Service;

import com.project.QuickServe.Systen.DTOs.RecipeDTO;
import com.project.QuickServe.Systen.DTOs.RecipesResponse;
import com.project.QuickServe.Systen.Models.Recipe;
import com.project.QuickServe.Systen.Repository.RecipeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RecipeService {
    private final RecipeRepository recipeRepository;

    public RecipeService(RecipeRepository recipeRepository) {
        this.recipeRepository = recipeRepository;
    }


    public List<Recipe> getAllRecipes() {
        return recipeRepository.findAll();
    }

    public Optional<Recipe> getRecipeById(Long id){
        return recipeRepository.findById(id);
    }

    public void importRecipesFromDummyJson() {
        RestTemplate restTemplate = new RestTemplate();
        String url = "https://dummyjson.com/recipes";

        RecipesResponse response = restTemplate.getForObject(url, RecipesResponse.class);

        if (response != null && response.getRecipes() != null) {
            List<Recipe> entities = response.getRecipes().stream()
                    .map(this::convertToEntity)
                    .collect(Collectors.toList());


            recipeRepository.saveAll(entities);
        }
    }

    public Recipe convertToEntity(RecipeDTO dto) {
        Recipe recipe = new Recipe();
//        recipe.setId(dto.getId());
        recipe.setName(dto.getName());
        recipe.setCuisine(dto.getCuisine());
        recipe.setDifficulty(dto.getDifficulty());
        recipe.setPrepTimeMinutes(dto.getPrepTimeMinutes());
        recipe.setCookTimeMinutes(dto.getCookTimeMinutes());
        recipe.setServings(dto.getServings());
        recipe.setCaloriesPerServing(dto.getCaloriesPerServing());
        recipe.setImage(dto.getImage());
        recipe.setPrice(dto.getPrice());
        recipe.setRating(dto.getRating());
        recipe.setReviewCount(dto.getReviewCount());
        recipe.setIngredients(dto.getIngredients());
        recipe.setInstructions(dto.getInstructions());
        recipe.setTags(dto.getTags());
        recipe.setMealType(dto.getMealType());
        return recipe;
    }
}

