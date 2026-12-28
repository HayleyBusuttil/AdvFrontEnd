import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";

import ContactForm from "./ContactForm";
import { emptyContactForm } from "../../store/contactSlice";

const meta = preview.meta({
  title: "Components/ContactForm",
  component: ContactForm,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
});

// Default: empty form, ready to type
export const Default = meta.story();

// Validation errors: submit an empty form
export const ValidationErrors = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /send message/i }));

    await expect(canvas.getByText("Please enter your name.")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Full Name")).toHaveAttribute("aria-invalid", "true");
  },
});

// Filled in by a "user" (controlled inputs)
export const Filled = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText("Full Name"), "Hayley");
    await userEvent.type(canvas.getByLabelText("Email Address"), "hayley@example.com");
    await userEvent.type(canvas.getByLabelText("Subject"), "Hello");
    await userEvent.type(canvas.getByLabelText("Your Message"), "I would like to work with you.");

    await expect(canvas.getByLabelText("Subject")).toHaveValue("Hello");
  },
});

// Disabled state: while sending, inputs and button are disabled
export const Sending = meta.story({
  parameters: {
    redux: {contact: {values: emptyContactForm, status: "loading", error: null},},
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /sending/i })).toBeDisabled();
    await expect(canvas.getByLabelText("Full Name")).toBeDisabled();
  },
});

// Success state
export const Success = meta.story({
  parameters: {
    redux: {contact: {values: emptyContactForm, status: "succeeded", error: null,},
  },
  },
});

// Error state: e.g. Formspree is down
export const SendFailed = meta.story({
  parameters: {
    redux: { contact: {values: emptyContactForm, status: "failed", error: "Server unavailable. Please try again later."},},
  },
});

// Hover on the Send button
export const ButtonHover = meta.story({
  parameters: { pseudo: { hover: "button[type=submit]" } },
});

// Keyboard focus ring on the first input
export const InputFocus = meta.story({
  parameters: { pseudo: { focusVisible: "#name" } },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});

export const Tablet = meta.story({
  globals: { viewport: { value: "tablet", isRotated: false } },
});
