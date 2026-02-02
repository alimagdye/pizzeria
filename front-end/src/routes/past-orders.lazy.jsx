import { createLazyFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import getPastOrders from "../api/getPastOrders";
import getPastOrder from "../api/getPastOrder.js";
import Modal from "../Modal";
import amountFormatter from "../useCurrency";
import ErrorBoundary from "../ErrorBoundary.jsx";

export const Route = createLazyFileRoute("/past-orders")({
    component: PastOrdersErrorHandledRoute,
});

function PastOrdersErrorHandledRoute() {
    return (
        <ErrorBoundary>
            <PastOrdersRoute />
        </ErrorBoundary>
    );
}

// this component shows how caching works with React Query, and portal modals
function PastOrdersRoute() {
    // throw new Error("Test error boundary");
    const [page, setPage] = useState(1);
    const [focusedOrderId, setFocusedOrderId] = useState(null);
    const { isLoading, data } = useQuery({
        queryKey: ["pastOrders", page],
        queryFn: () => getPastOrders(page),
        staleTime: 30_000,
    });
    const { isLoading: isLoadingPastOrder, data: pastOrderData } = useQuery({
        queryKey: ["pastOrder", focusedOrderId],
        queryFn: () => getPastOrder(focusedOrderId),
        staleTime: 24 * 60 * 60 * 1000, // 24 hours
        enabled: Boolean(focusedOrderId),
    });

    if (isLoading) {
        return (
            <div className="past-orders">
                <h2>Loading past orders...</h2>
            </div>
        );
    }

    return (
        <div className="past-orders">
            <table>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Date</td>
                        <td>Time</td>
                    </tr>
                </thead>
                <tbody>
                    {data.map((order) => (
                        <tr key={order.order_id}>
                            <td>
                                <button
                                    onClick={() => {
                                        setFocusedOrderId(order.order_id);
                                    }}
                                >
                                    {order.order_id}
                                </button>
                            </td>
                            <td>{order.date}</td>
                            <td>{order.time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="pages">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
                    Previous
                </button>
                <button
                    disabled={data.length < 10}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
            {focusedOrderId ? (
                <Modal>
                    <h2>Order #{focusedOrderId}</h2>
                    {!isLoadingPastOrder ? (
                        <table>
                            <thead>
                                <tr>
                                    <td>Image</td>
                                    <td>Name</td>
                                    <td>Size</td>
                                    <td>Quantity</td>
                                    <td>Price</td>
                                    <td>Total</td>
                                </tr>
                            </thead>
                            <tbody>
                                {pastOrderData.orderItems.map((item) => (
                                    <tr
                                        key={`${item.pizzaTypeId}_${item.size}`}
                                    >
                                        <td>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                            />
                                        </td>
                                        <td>{item.name}</td>
                                        <td>{item.size}</td>
                                        <td>{item.quantity}</td>
                                        <td>{amountFormatter(item.price)}</td>
                                        <td>{amountFormatter(item.total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p>Loading order details...</p>
                    )}
                    <button onClick={() => setFocusedOrderId(null)}>
                        Close
                    </button>
                </Modal>
            ) : null}
        </div>
    );
}
