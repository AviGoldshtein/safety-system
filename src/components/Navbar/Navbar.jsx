import styles from './Navbar.module.css'
import { Link } from "react-router-dom";


export default function Navbar(){
    return(
        <div className={styles.navbarContainer}>
            <div className={styles.navBtns}>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/new-person">Contact Us</Link>
            </div>
            <button>Exemple</button>
        </div>
    )
}