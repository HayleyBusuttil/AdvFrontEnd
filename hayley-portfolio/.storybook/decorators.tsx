import type { Decorator } from "@storybook/react-vite";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

import { makeStore } from "../src/store/store";
import type { RootState } from "../src/store/store";
import ThemeProvider from "../src/components/ThemeProvider/ThemeProvider";

// Stories can pass two extra parameters:
//   redux: starting Redux state
//   route: the URL the story starts on
interface ProviderParameters {
  redux?: Partial<RootState>;
  route?: string;
}

export const withProviders: Decorator = (Story, context) => {
  const { redux, route = "/" } = context.parameters as ProviderParameters;

  // A fresh store for every story, so stories never affect each other.
  // The theme comes from the "Theme" button in the Storybook toolbar.
  const store = makeStore({
    theme: { mode: context.globals.theme ?? "light" },
    ...redux,
  });

  return (
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <ThemeProvider>
          <Story />
        </ThemeProvider>
      </MemoryRouter>
    </Provider>
  );
};
