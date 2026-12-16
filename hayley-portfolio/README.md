## Technology Stack

| Technology        | Version |
| ----------------- | ------- |
| React             | 19.3.1  |
| React DOM         | 19.3.1  |
| Vite              | 8.4.1   |
| Vite React Plugin | 6.3.1   |
| Redux Toolkit     | 2.16.0  |
| React Redux       | 9.3.1   |
| React Router DOM  | 7.18.7  |
| GSAP React        | 2.1.2   |
| Lenis             | 1.3.30  |
| Lucide React      | 1.88.0  |

## React Compiler Configuration

React Compiler is disabled in this project in accordance with the Advanced Front-End Development assessment requirements.

The project uses the standard Vite React plugin without React Compiler integration.

The `vite.config.ts` configuration is:

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
});
```

The absence of the React Compiler Babel plugin was verified using:

```bash
npm list babel-plugin-react-compiler
```

The command returned `(empty)`, confirming that the package is not installed.

React Compiler will remain disabled in both baseline and optimised versions used for performance comparisons.
