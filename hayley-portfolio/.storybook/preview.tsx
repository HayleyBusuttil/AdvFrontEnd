import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonPseudoStates from "storybook-addon-pseudo-states";

import { withProviders } from "./decorators";

// Your fonts, colour variables and light/dark theme rules
import "../src/styles/global.css";

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonPseudoStates()],

  // Wrap every story in Redux + Router + ThemeProvider
  decorators: [withProviders],

  // Adds a "Theme" switch to the Storybook toolbar
  globalTypes: {
    theme: {
      description: "Portfolio colour theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Show accessibility problems in the a11y panel as warnings, without failing the tests
    a11y: { test: "todo" },
  },
});
