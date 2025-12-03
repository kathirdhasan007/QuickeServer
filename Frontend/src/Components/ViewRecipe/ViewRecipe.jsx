import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ViewRecipe() {

    const params = useParams();
console.log("Params:", params);
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  console.log(id)

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`http://localhost:8080/recipes/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => setRecipe(data))
      .catch((error) => console.error("Error fetching recipe:", error));
  }, [id]);

  console.log(recipe)

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <h2>{recipe.name}</h2>
      <img src={recipe.image} alt={recipe.name} className="img-fluid mb-3" />
      <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
      <p><strong>Difficulty:</strong> {recipe.difficulty}</p>
      <p><strong>Prep Time:</strong> {recipe.prepTimeMinutes} mins</p>
      <p><strong>Cook Time:</strong> {recipe.cookTimeMinutes} mins</p>
      <p><strong>Servings:</strong> {recipe.servings}</p>
      <p><strong>Calories/Serving:</strong> {recipe.caloriesPerServing}</p>
      <p><strong>Rating:</strong> ⭐ {recipe.rating} ({recipe.reviewCount} reviews)</p>
      <p><strong>Price:</strong> ₹{recipe.price}</p>

      <h4>Ingredients</h4>
      <ul>
        {recipe.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Instructions</h4>
      <ol>
        {recipe.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <h5>Tags: {recipe.tags.join(", ")}</h5>
      <h5>Meal Type: {recipe.mealType.join(", ")}</h5>
    </div>
  );
}

export default ViewRecipe;