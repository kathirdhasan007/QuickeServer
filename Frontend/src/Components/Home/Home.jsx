import { useEffect, useState } from "react";
import Navbar from "../Navbar/NavBar";
import Banner from "../Banner/Banner";
import 'bootstrap/dist/css/bootstrap.min.css';
import RecipeList from "./RecipeList";
import { Link } from "react-router-dom";

function Home() {
  const [recipe, setRecipe] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/recipes")
      .then((res) => res.json())
      .then((data) => setRecipe(data.recipes));
  }, []);

  
  return (
    <>
      <Navbar />
      <Banner />


      <div className="container mt-3">
        <div className="row">
          {recipe.map((recipes) => (
            <div className="col-md-3 mb-3" key={recipes.id}>
              <div className="card h-100">
                <img
                  src={recipes.image}
                  className="card-img-top"
                  alt={recipes.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{recipes.name}</h5>
                  <p className="card-text">⭐ {recipes.rating}</p>
                  <Link to={`/recipes/${recipes.id}`} className="btn btn-primary">
                    View Recipe
                  </Link>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;