import { useState } from "react"
import { Link } from "react-router-dom"
import { IoMdMenu, IoMdClose } from "react-icons/io";
import "./index.css"


const Navbar = () => {
    const [isMenu, setIsMenu] = useState(false)


    console.log(isMenu)
    return (
        <div>
            <div className="navbar-container">

                <div>


                    <Link to="/" className="link" >
                        <h1 className="title"> JACK</h1>
                    </Link>

                </div>
                <div>
                    {
                        isMenu ? <button type="button" className="menu-button" onClick={() => setIsMenu(!isMenu)}   ><IoMdClose className="menu-icon" /></button>
                            : <button type="button" className="menu-button" onClick={() => setIsMenu(!isMenu)}  ><IoMdMenu className="menu-icon" /></button>

                    }


                    <div className="nav-items">

                        <Link to="/profile" className="link"  >Profile</Link>
                        <Link to="/clothing" className="link" >Clothing</Link>
                        <Link to="/footwear" className="link" >Footwear</Link>
                        <Link to="/electronics" className="link" >Electronics</Link>
                        <Link to="/register" className="link" >Register</Link>
                        <Link to="/login" className="link" >Login</Link>


                    </div>
                </div>
            </div>

            {
                isMenu && <div className="list-of-items" onClick={() => setIsMenu(!isMenu)} >
                    <Link to="/profile" className="link"  >Profile</Link>
                    <Link to="/clothing" className="link" >Clothing</Link>
                    <Link to="/footwear" className="link" >Footwear</Link>
                    <Link to="/Electronics" className="link" >Electronics</Link>
                    <Link to="/register" className="link" >Register</Link>
                    <Link to="/login" className="link" >Login</Link>

                </div>
            }
        </div >
    )
}



export default Navbar