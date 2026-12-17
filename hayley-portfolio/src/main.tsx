import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import { store } from "./store/store.ts";

import SmoothScroll from "./components/SmoothScroll/SmoothScroll.tsx";

import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
