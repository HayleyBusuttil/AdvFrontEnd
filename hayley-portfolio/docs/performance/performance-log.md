# Performance Log

## Test environment

| Item                          | Value                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| Device                        | <!-- Settings → System → About: device name, CPU, RAM -->                                               |
| Operating system              | <!-- Windows edition + version (run `winver`) -->                                                       |
| Browser                       | <!-- chrome://version, first line, e.g. Chrome 1xx.0.xxxx.xx -->                                        |
| Lighthouse version            | <!-- bottom of any Lighthouse report -->                                                                |
| React Developer Tools version | <!-- chrome://extensions → React Developer Tools → Details -->                                          |
| Node.js / npm                 | <!-- `node -v` and `npm -v` -->                                                                         |
| React / React DOM             | 19.3.1                                                                                                  |
| Vite                          | 8.4.1                                                                                                   |
| React Compiler                | Disabled (no compiler plugin in `vite.config.ts`)                                                       |
| Strict Mode                   | ON (`<StrictMode>` in `src/main.tsx`). Affects development only; production builds don't double-render. |
| Baseline tag                  | `perf-baseline` (commit `xxxxxxx`)                                                                      |

## Test conditions (same for every run)

- **Loading (Lighthouse):** live production build at https://hayleybusuttil.github.io/AdvFrontEnd/, Chrome DevTools Lighthouse panel, Incognito window (no extensions), Mode: Navigation, Device: Mobile, Category: Performance only, Simulated throttling (Lighthouse default). Laptop on charger, other tabs and apps closed.
- **Throttling values** (copied from the report footer): <!-- e.g. "Emulated Moto G Power, Slow 4G throttling" and the CPU slowdown shown -->
- **Rendering (React Profiler):** `npm run dev` on localhost, normal Chrome window, React DevTools Profiler, "Record why each component rendered" ON. Same interaction script every time (see below).
- Each measurement is repeated **3 times**; the **median** is reported.

## Loading performance: Home page (Lighthouse, mobile)

| Metric                       | Baseline 1 | Baseline 2 | Baseline 3 | **Baseline median** |
| ---------------------------- | ---------- | ---------- | ---------- | ------------------- |
| Performance score            | 55         | 59         | 57         | **57**              |
| First Contentful Paint (s)   | 2.7        | 2.4        | 2.1        | **2.4**             |
| Largest Contentful Paint (s) | 14.7       | 14.7       | 14.6       | **14.7**            |
| Total Blocking Time (ms)     | 600        | 500        | 640        | **600**             |
| Cumulative Layout Shift      | 0          | 0          | 0          | **0**               |
| Speed Index (s)              | 3.2        | 3.2        | 2.6        | **3.2**             |
| Total transfer size (KiB)    | 2,479      | 2,480      | 2,479      | **2,479**           |

LCP element (all 3 runs): the Hero portrait image (Hayley_portrait-eYg57VZk.png).
"Improve image delivery" estimated savings: 2,255 KiB of 2,277 KiB of images.

| Browser | Chrome 155 (Windows, 64-bit) |
| Lighthouse version | 13.4.1 |
| Throttling | Mobile emulation (412 px wide), simulated throttling: 150 ms RTT, 1,638 Kbps download, 4× CPU slowdown |
