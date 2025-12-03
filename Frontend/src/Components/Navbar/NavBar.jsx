import { useState} from 'react';
import DropDown from '../DropDown/DropDown';
import './Navbar.css';
import Login from '../Login/Login';

function Navbar() {
  const [islogin, setIsLogin] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const checkLogin = () => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLogin(true);
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className='Nav'>
        <div className='left-section'>
          <h1>QuickServe.</h1>
        </div>
        <div className="middle-section">
          <a href="">Home</a>
          <a href="">Foods</a>
          <a href="">Restaurant</a>
        </div>
        <div className='right-section'>
          <div className='search'>
            <button className='search-btn'>
              <img src="/public/search.svg" alt="search" />
            </button>
          </div>
          <div className='cart'>
            <button className='cart-btn'>
              <img src="/public/shopping-cart.svg" alt="cart" />
            </button>
          </div>
          {islogin ? (
            <div className='Dropdown'>
              <DropDown />
            </div>
          ) : (
            <div className='sign-in'>
              <button className='sign-in-btn' onClick={openModal}>Sign In</button>
            </div>
          )}
        </div>
      </div>


      <Login isOpen={isModalOpen} closeModal={closeModal} checkLogin={checkLogin} />
    </>
  );
}

export default Navbar;