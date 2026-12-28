import { describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ContactForm from "./ContactForm";
import { renderWithProviders } from "../../test/test-utils";
import { sendContactMessage } from "../../services/contactService";

// Replace the real Formspree call with a fake, so tests are fast,
// work offline and never send you real emails.
vi.mock("../../services/contactService", () => ({
  sendContactMessage: vi.fn(),
}));

async function fillForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Full Name"), "Hayley");
  await user.type(screen.getByLabelText("Email Address"), "hayley@example.com");
  await user.type(screen.getByLabelText("Subject"), "Hello");
  await user.type(screen.getByLabelText("Your Message"), "I would like to work with you.");
}

describe("ContactForm", () => {
  it("shows errors and does not send when submitted empty", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email address.")).toBeInTheDocument();
    expect(screen.getByLabelText("Full Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Full Name")).toHaveFocus();
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it("updates the Redux store when a user types", async () => {
    const user = userEvent.setup();
    const { store } = renderWithProviders(<ContactForm />);

    await user.type(screen.getByLabelText("Subject"),"Job offer",);

    expect(screen.getByLabelText("Subject")).toHaveValue("Job offer",);
    expect(store.getState().contact.values.subject).toBe("Job offer",);
  });

  it("sends valid data and shows the success message", async () => {
    vi.mocked(sendContactMessage).mockResolvedValueOnce();
    const user = userEvent.setup();
    const { store } = renderWithProviders(<ContactForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
    expect(store.getState().contact.status).toBe("succeeded");
    expect(screen.getByLabelText("Full Name")).toHaveValue(""); // form cleared
  });

  it("shows an error when sending fails", async () => {
    vi.mocked(sendContactMessage).mockRejectedValueOnce(new Error("Server unavailable"));
    const user = userEvent.setup();
    renderWithProviders(<ContactForm />);

    await fillForm(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Server unavailable");
  });
});
