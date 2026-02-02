import { useContext } from "react";
import { cartItemsContext } from "./context";
import { Link } from "@tanstack/react-router";

export default function Header() {
    const [cartItems] = useContext(cartItemsContext);

    return (
        <nav>
            <Link to="/">
                <h1 className="logo">Padre Gino's</h1>
            </Link>
            <div className="nav-cart">
                <Link to="/order">🛒</Link>
                <span className="nav-cart-number">{cartItems.length}</span>
            </div>
        </nav>
    );
}
