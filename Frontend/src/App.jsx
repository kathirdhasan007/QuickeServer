
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Banner from './Components/Banner/Banner'
import Login from './Components/Login/Login'
import Navbar from './Components/Navbar/NavBar'
import RouterCom from './Router'
import Home from './Components/Home/Home'
import ViewRecipe from './Components/ViewRecipe/ViewRecipe'

function App() {

  return (
    <>
    <BrowserRouter>
      <RouterCom/>
    </BrowserRouter>
    {/* <ViewRecipe/> */}
    </>
  )
}

export default App
