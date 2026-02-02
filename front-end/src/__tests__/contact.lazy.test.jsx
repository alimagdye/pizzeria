import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import createFetchMock from "vitest-fetch-mock";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Route } from "../routes/contact.lazy";
afterEach(cleanup);

const queryClient = new QueryClient();

const fetchMocker = createFetchMock(vi);
fetchMocker.enableMocks();

test("can submit contact form", async () => {
    fetchMocker.mockResponse(JSON.stringify({ status: "ok" }));
    const screen = render(
        <QueryClientProvider client={queryClient}>
            <Route.options.component />
        </QueryClientProvider>,
    );
    const nameInput = screen.getByPlaceholderText("Enter your name");
    const emailInput = screen.getByPlaceholderText("Enter your email");
    const messageTextArea = screen.getByPlaceholderText("Enter your message");
    const testData = {
        name: "Ali Magdy",
        email: "ali@example.com",
        message: "Hello, this is a test message.",
    };

    nameInput.value = testData.name;
    emailInput.value = testData.email;
    messageTextArea.value = testData.message;

    const button = screen.getByRole("button");
    await button.click();

    const heading = await screen.findByRole("heading", { level: 3 });

    expect(heading.textContent).toContain("Thank you for contacting us!");

    const requests = fetchMocker.requests();
    expect(requests.length).toBe(1);
    expect(requests[0].url).toBe("/api/contact");
    expect(fetchMocker).toHaveBeenCalledWith("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(testData),
    });
});
