import { useMutation } from "@tanstack/react-query";
import { createLazyFileRoute } from "@tanstack/react-router";
import postContact from "../api/postContact";

export const Route = createLazyFileRoute("/contact")({
    component: Contact,
});

function Contact() {
    const mutation = useMutation({
        mutationFn: async ({ name, email, message }) =>
            await postContact(name, email, message),
    });

    if (mutation.isError) {
        return (
            <div className="contact">
                <h2>Contact Us</h2>
                <h3>
                    An error occurred while submitting the form. Please try
                    again.
                </h3>
            </div>
        );
    }

    return (
        <div className="contact">
            <h2>Contact Us</h2>
            {mutation.isSuccess ? (
                <h3>
                    Thank you for contacting us! We will get back to you
                    shortly.
                </h3>
            ) : (
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target);

                        mutation.mutate({
                            name: formData.get("name"),
                            email: formData.get("email"),
                            message: formData.get("message"),
                        });
                    }}
                >
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                    />
                    <textarea
                        name="message"
                        placeholder="Enter your message"
                    ></textarea>
                    <button type="submit" disabled={mutation.isPending}>
                        {mutation.isPending ? "Sending..." : "Send"}
                    </button>
                </form>
            )}
        </div>
    );
}
