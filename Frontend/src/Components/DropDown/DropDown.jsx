import {  useState } from "react";
import './DropDown.css'

function DropDown() {

    const [isOpen, setIsOpen] = useState(true);

    const Dropmenu = () => {
        setIsOpen(!isOpen)
    }

    return (
        <>
            {isOpen ?
                <button className="Dropdown-btn" onClick={Dropmenu}><img src="/public/vite.svg" alt="" /></button> :
                <div className="menu">
                    <button className="Dropdown-btn" onClick={Dropmenu}><img src="/public/vite.svg" alt="" /></button> 

                    <a href="">Settings</a>
                    <a href="">HelpCenter</a>
                    <a href="">LogOut</a>
                </div>
            }
        </>
    );
}

export default DropDown;