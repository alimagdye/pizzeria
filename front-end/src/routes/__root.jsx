import { useState } from "react";
import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import PizzaOfTheDay from "./../PizzaOfTheDay";
import Header from "./../Header";
import { cartItemsContext } from "./../context";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export const Route = createRootRoute({
    component: () => {
        const cartItemshook = useState([]);

        return (
            <>
                (
                    <cartItemsContext.Provider value={cartItemshook}>
                        <div>
                            <Header />
                            <Outlet />
                            <PizzaOfTheDay />
                        </div>
                    </cartItemsContext.Provider>
                    <TanStackRouterDevtools />
                    <ReactQueryDevtools />)
            </>
        );
    },
});
