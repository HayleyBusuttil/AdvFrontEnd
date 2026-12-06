import { useLayoutEffect } from "react";
import type { ReactNode } from "react";

import { useAppSelector } from "../../store/hooks";

interface ThemeProviderProps {
  children: ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useAppSelector((state) => state.theme.mode);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return <>{children}</>;
}

export default ThemeProvider;
