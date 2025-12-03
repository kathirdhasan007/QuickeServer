import { Route, Routes } from "react-router-dom";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Navbar from "./Components/Navbar/NavBar";
import Home from "./Components/Home/Home";
import ViewRecipe from "./Components/ViewRecipe/ViewRecipe";
import ProtectedRoute from "./Components/Auth/ProtectectedRoute";


function RouterCom() {
    return (
       <Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/home" element={<Home />} />
  <Route
    path="/recipes/:id"
    element={
      
        <ViewRecipe />
      
    }
  />
</Routes>

    );
}

export default RouterCom