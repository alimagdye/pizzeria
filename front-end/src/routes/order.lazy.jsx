import { useState, useEffect, useContext } from "react";
import { createLazyFileRoute } from "@tanstack/react-router";
import Pizza from "../Pizza";
import Cart from "../Cart";
import { cartItemsContext } from "../context";
import amountFormatter from "../useCurrency";

// must be named export "Route" don't change the name
export const Route = createLazyFileRoute("/order")({
    component: Order,
});

function Order() {
    const [pizzaData, setPizzaData] = useState([]);
    const [pizzaType, setPizzaType] = useState("pepperoni");
    const [pizzaSize, setPizzaSize] = useState("M");
    const [loading, setLoading] = useState(true);
    const [cartItems, setCartItems] = useContext(cartItemsContext);
    let price, selectedPizza;
    // if api data has been loaded, find the selected pizza and its price
    if (!loading) {
        selectedPizza = pizzaData.find((pizza) => pizza.id === pizzaType);
        price = amountFormatter(selectedPizza.sizes[pizzaSize]);
    }
    async function fetchPizzaData() {
        const response = await fetch("/api/pizzas");
        if (!response.ok) {
            throw new Error("Failed to fetch pizza data");
        }
        const data = await response.json();
        setPizzaData(data);
        setLoading(false);
    }

    async function checkout() {
        setLoading(true);

        const response = await fetch("/api/order", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({ cart: cartItems }),
        });
        if (!response.ok) {
            throw new Error("Failed to place order");
        }

        setCartItems([]);
        setLoading(false);
    }

    useEffect(() => {
        fetchPizzaData();
    }, []);
    return (
        <div className="order-page">
            <div className="order">
                <h2>Create Order</h2>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setCartItems([
                            ...cartItems,
                            { pizza: selectedPizza, size: pizzaSize, price },
                        ]);
                    }}
                >
                    <div>
                        <div>
                            <label htmlFor="pizza-type">Pizza Type</label>
                            <select
                                name="pizza-type"
                                value={pizzaType}
                                onChange={(e) => setPizzaType(e.target.value)}
                            >
                                {loading ? (
                                    <option>Loading pizza types...</option>
                                ) : (
                                    pizzaData.map((pizza) => (
                                        <option key={pizza.id} value={pizza.id}>
                                            {pizza.name}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="pizza-size">Pizza Size</label>
                            <div>
                                <span>
                                    <input
                                        checked={pizzaSize === "S"}
                                        type="radio"
                                        name="pizza-size"
                                        value="S"
                                        id="pizza-s"
                                        onChange={() => setPizzaSize("S")}
                                    />
                                    <label htmlFor="pizza-s">Small</label>
                                </span>
                                <span>
                                    <input
                                        checked={pizzaSize === "M"}
                                        type="radio"
                                        name="pizza-size"
                                        value="M"
                                        id="pizza-m"
                                        onChange={() => setPizzaSize("M")}
                                    />
                                    <label htmlFor="pizza-m">Medium</label>
                                </span>
                                <span>
                                    <input
                                        checked={pizzaSize === "L"}
                                        type="radio"
                                        name="pizza-size"
                                        value="L"
                                        id="pizza-l"
                                        onChange={() => setPizzaSize("L")}
                                    />
                                    <label htmlFor="pizza-l">Large</label>
                                </span>
                            </div>
                        </div>
                        <button type="submit">Add to Cart</button>
                    </div>
                    <div className="order-pizza">
                        <Pizza
                            name={
                                loading
                                    ? "Loading pizza name..."
                                    : selectedPizza.name
                            }
                            description={
                                loading
                                    ? "Loading pizza description..."
                                    : selectedPizza.description
                            }
                            image={
                                loading
                                    ? "Loading pizza image..."
                                    : selectedPizza.image
                            }
                        />
                        <p>{loading ? "Loading price..." : price}</p>
                    </div>
                </form>
            </div>
            {loading ? (
                <h2>Loading Cart...</h2>
            ) : (
                <Cart items={cartItems} checkout={checkout} />
            )}
        </div>
    );
}
