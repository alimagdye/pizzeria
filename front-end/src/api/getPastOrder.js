export default async function getPastOrder(order) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay
    const response = await fetch(`/api/past-order/${order}`);
    if (!response.ok) {
        throw new Error("Failed to fetch past order");
    }
    const data = await response.json();
    return data;
}