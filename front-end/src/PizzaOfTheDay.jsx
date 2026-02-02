import usePizzaOfTheDay from "./usePizzaOfTheDay";

const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});

export default function PizzaOfTheDay() {
    const pizzaOfTheDay = usePizzaOfTheDay();

    return (
        <div className="pizza-of-the-day">
            <h2>Pizza of the Day</h2>
            <div>
                <div className="pizza-of-the-day-info">
                    <h3>
                        {pizzaOfTheDay
                            ? pizzaOfTheDay.name
                            : "Loading Pizza of the Day name..."}
                    </h3>
                    <p>
                        {pizzaOfTheDay
                            ? pizzaOfTheDay.description
                            : "Loading Pizza of the Day description..."}
                    </p>
                    <p className="pizza-of-the-day-price">
                        From:
                        {pizzaOfTheDay
                            ? " " + intl.format(pizzaOfTheDay.sizes.S)
                            : "Loading Pizza of the Day price..."}
                    </p>
                </div>
                <img
                    src={pizzaOfTheDay ? pizzaOfTheDay.image : ""}
                    alt={
                        pizzaOfTheDay
                            ? pizzaOfTheDay.name + " image"
                            : "Loading Pizza of the Day image"
                    }
                    className="pizza-of-the-day-image"
                />
            </div>
        </div>
    );
}
