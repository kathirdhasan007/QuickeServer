package com.project.QuickServe.Systen.Repository;

import com.project.QuickServe.Systen.Models.OrderItem;
import com.project.QuickServe.Systen.Models.Recipe;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecipeRepository extends JpaRepository<Recipe,Long> {
}
