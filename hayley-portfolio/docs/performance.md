# Performance Log

## Test environment

| Item | Value |
| --- | --- |
| Device | Laptop, AMD Ryzen AI 7 445 with Radeon 840M (2.00 GHz), 16 GB RAM |
| Operating system | Windows 11 Home 24H2 |
| Browser | Chrome 155.0.8059.40 (Official Build) (64-bit) |
| Lighthouse version | 13.4.1 (Chrome DevTools) |
| React Developer Tools version | Version 8.0.1 |
| Node.js / npm | Node v26.11.1 / npm 11.20.0 |
| React / React DOM | 19.3.1 |
| Vite | 8.4.1 |
| React Compiler | Disabled (no compiler plugin in vite.config.ts) |
| Strict Mode | ON in src/main.tsx (development only; production does not double-render) |
| Baseline tag | perf-baseline-2 (commit 0ae8a30) |

## Test conditions (same for every run)

- Loading (Lighthouse): live site https://hayleybusuttil.github.io/AdvFrontEnd/, Chrome Incognito window, Lighthouse panel, Navigation mode, Mobile, Performance only, simulated throttling (Lighthouse default: emulated Moto G Power, 412 px wide; Slow 4G at 150 ms RTT and 1.6 Mbps; 4× CPU slowdown). Laptop on charger, other tabs and apps closed.
- Rendering (React Profiler): npm run dev on localhost, React DevTools Profiler with "Record why each component rendered" on, same click sequence every time.
- Every measurement is repeated 3 times and the median is reported.

## Loading performance: Home page (Lighthouse, mobile)

### Baseline (`perf-baseline-2`, 29 Dec 2026)

| Metric | Run 1 | Run 2 | Run 3 | **Median** |
| --- | --- | --- | --- | --- |
| Performance score | 58 | 72 | 73 | **72** |
| First Contentful Paint (s) | 3.4 | 3.8 | 3.5 | **3.5** |
| Largest Contentful Paint (s) | 8.8 | 4.1 | 3.8 | **4.1** |
| Total Blocking Time (ms) | 400 | 310 | 370 | **370** |
| Cumulative Layout Shift | 0 | 0 | 0 | **0** |
| Speed Index (s) | 3.4 | 3.8 | 3.5 | **3.5** |
| Total transfer size (KiB) | 2,723 | 2,724 | 2,723 | **2,723** |

Run 1 had a much slower LCP (8.8 s) than runs 2 and 3. Using the median of three runs stops one unusual run from skewing the result.

Lighthouse's "Improve image delivery" audit estimates **2,263 KiB** of possible savings from two images:

| Image | Downloaded | Natural size | Displayed at |
| --- | --- | --- | --- |
| `Logo_light.png` | 1,187 KiB | 1536 × 1024 | 78 × 52 |
| `Hayley_portrait.png` | 1,090 KiB | 719 × 960 | 259 × 320 |

Together these two images are about **84%** of the page's 2,723 KiB.

Evidence: `performance/baseline-lighthouse-1.png` to `-3.png`, the full reports `performance/baseline-lighthouse-1.html` to `-3.html`, and `performance/baseline-lighthouse-images.png`.

## React rendering: Projects filter (React DevTools Profiler)

**Interaction:** on `/projects`, record, then click **Web Development → Creative Technology → All**, stop. That gives 3 commits. The measured commit is **commit 1** (the "Web Development" click). Development build (`npm run dev`), as the Profiler needs it.

### Baseline (`perf-baseline-2`)

| Measurement | Run 1 | Run 2 | Run 3 | **Median** |
| --- | --- | --- | --- | --- |
| Commit 1 render duration (ms) | 6.9 | 7.4 | 6.7 | **6.9** |

In run 1, the Ranked view shows the two visible cards (`ProjectCard key="chefnotes"` 1.5 ms and `ProjectCard key="studynest"` 1.4 ms) as the most expensive components in the commit. That is about **2.9 ms of the 6.9 ms**, more than `Projects` itself (1.5 ms). For each card, "Why did this render?" says **"The parent component rendered."** The card's props (its project data) did not change. The cards only re-rendered because `Projects` re-rendered when the active filter changed in Redux.

Evidence: `performance/baseline-profiler-1.png` to `-3.png`, `performance/baseline-profiler-ranked-1.png` and `performance/baseline-profiler-why.png`.
