import { useState, useEffect, useDebugValue } from "react";
// Custom hook to fetch the pizza of the day
export default function usePizzaOfTheDay() {
    const [pizzaOfTheDay, setPizzaOfTheDay] = useState(null);

    useDebugValue(
        pizzaOfTheDay ? pizzaOfTheDay.name : "Loading Pizza of the Day...",
    );

    useEffect(() => {
        async function fetchPizzaOfTheDay() {
            const response = await fetch("/api/pizza-of-the-day");
            const data = await response.json();
            setPizzaOfTheDay(data);
        }
        fetchPizzaOfTheDay();
    }, []);

    return pizzaOfTheDay;
}
