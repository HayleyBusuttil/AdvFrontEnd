import { combineReducers, configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import contactReducer from "./contactSlice";
import projectsReducer from "./projectsSlice";

const rootReducer = combineReducers({
  theme: themeReducer,
  contact: contactReducer,
  projects: projectsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

// makeStore creates a new store. Tests and Storybook can pass in starting state.
export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({ reducer: rootReducer, preloadedState });
}

// The single store the real app uses.
export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
