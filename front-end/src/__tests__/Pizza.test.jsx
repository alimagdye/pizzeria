import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import Pizza from "../Pizza";
afterEach(cleanup);

test("alt text renders on pizza image on pizza component", () => {
    const name = "placeholder name";
    const src = "https://picsum.photos/200";
    const screen = render(
        <Pizza name={name} description="placeholder description" image={src} />,
    );
    const image = screen.getByRole("img");

    expect(image.src).toBe(src); // Verify the image source is correct
    expect(image.alt).toBe(name); // Verify the alt text is correct
});

test("to have default image when no image prop is provided", () => {
    const screen = render(<Pizza name="placeholder name" description="placeholder description" />);
    const image = screen.getByRole('img');

    expect(image.src).not.toBe(''); // Verify that the image source is not empty
});
