import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

import { makeStore } from "../store/store";
import type { RootState } from "../store/store";

interface Options {
  preloadedState?: Partial<RootState>;
  route?: string;
}

// Renders a component inside a fresh Redux store and an in-memory router,
// just like the real app does in main.tsx.
export function renderWithProviders(
  ui: ReactElement,
  { preloadedState, route = "/" }: Options = {},
) {
  const store = makeStore(preloadedState);

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>,
    ),
  };
}
