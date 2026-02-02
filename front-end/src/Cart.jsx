import amountFormatter from "./useCurrency";

export default function Cart({ items, checkout }) {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].pizza.sizes[items[i].size];
    }

    return (
        <div className="cart">
            <h2>Cart</h2>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        <span className="size">{item.size}</span> -
                        <span className="type">{" " + item.pizza.name}</span> -
                        <span className="price">
                            {" " + amountFormatter(item.pizza.sizes[item.size])}
                        </span>
                    </li>
                ))}
            </ul>
            <p>Total: {amountFormatter(total)}</p>
            <button onClick={checkout}>Checkout</button>
        </div>
    );
}
