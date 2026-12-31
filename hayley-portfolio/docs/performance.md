# Performance Log (Task 7)

This log records how the portfolio's performance was measured before and after two optimisations, using the same conditions every time and the median of three runs. React Compiler is disabled for both versions (see the README).

**Contents:** Test environment · Test conditions · Timeline · Case Study 1: React rendering · Case Study 2: Loading and assets

## Test environment

| Item                          | Value                                                                    |
| ----------------------------- | ------------------------------------------------------------------------ |
| Device                        | Laptop, AMD Ryzen AI 7 445 with Radeon 840M (2.00 GHz), 16 GB RAM        |
| Operating system              | Windows 11 Home 24H2                                                     |
| Browser                       | Chrome 155.0.8059.40 (Official Build) (64-bit)                           |
| Lighthouse version            | 13.4.1 (Chrome DevTools)                                                 |
| React Developer Tools version | Version 8.0.1                                                            |
| Node.js / npm                 | Node v26.11.1 / npm 11.20.0                                              |
| React / React DOM             | 19.3.1                                                                   |
| Vite                          | 8.4.1                                                                    |
| React Compiler                | Disabled (no compiler plugin in vite.config.ts)                          |
| Strict Mode                   | ON in src/main.tsx (development only; production does not double-render) |
| Baseline tag                  | perf-baseline-2 (commit 0ae8a30)                                         |

## Test conditions (same for every run)

- Loading (Lighthouse): live site https://hayleybusuttil.github.io/AdvFrontEnd/, Chrome Incognito window, Lighthouse panel, Navigation mode, Mobile, Performance only, simulated throttling (Lighthouse default: emulated Moto G Power, 412 px wide; Slow 4G at 150 ms RTT and 1.6 Mbps; 4× CPU slowdown). Laptop on charger, other tabs and apps closed.
- Rendering (React Profiler): npm run dev on localhost, React DevTools Profiler with "Record why each component rendered" on, same click sequence every time.
- Every measurement is repeated 3 times and the median is reported.

## Timeline

The work was done in this order. Each step has a commit or tag, so any version can be checked out and measured again.

| Order | Commit / tag                      | What happened                                                                     |
| ----- | --------------------------------- | --------------------------------------------------------------------------------- |
| 1     | `0ae8a30` (tag `perf-baseline-2`) | Baseline frozen. Lighthouse ×3 and Profiler ×3 measured.                          |
| 2     | `94b510a`                         | Portrait and logos converted to resized WebP (Case Study 2).                      |
| 3     | `2fe7000`                         | Lighthouse ×3 measured again on the deployed site.                                |
| 4     | `b6669e9` (tag `optimised`)       | `ProjectCard` wrapped in `React.memo` (Case Study 1). Profiler ×3 measured again. |

The case studies are numbered as in the brief (1 = React rendering, 2 = loading and assets), although the image optimisation was done first.

## Case Study 1: React Rendering (Projects Filter)

### Problem

The React DevTools Profiler identified unnecessary re-rendering within the Projects page. Whenever a filter was selected, all visible `ProjectCard` components re-rendered because their parent component rendered, even when their props remained unchanged. The project cards accounted for approximately 2.9 ms of the total 6.9 ms rendering time.

### Hypothesis

Wrapping the `ProjectCard` component in `React.memo` should prevent unnecessary re-renders when its props remain unchanged, reducing the overall rendering time of the Projects page.

### Code and commits

The optimisation was implemented by wrapping the exported `ProjectCard` component in `memo`.

**File:** `src/components/ProjectCard/ProjectCard.tsx`

```tsx
export default memo(ProjectCard);
```

| Reference             | Value             |
| --------------------- | ----------------- |
| Implementation commit | `b6669e9`         |
| Baseline tag          | `perf-baseline-2` |
| Optimised tag         | `optimised`       |

### How to reproduce

The following procedure was used for both the baseline and optimised versions:

1. Run the application using `npm run dev`.
2. Navigate to the `/projects` page.
3. Open the React DevTools Profiler.
4. Start recording.
5. Select the Web Development, Creative Technology and All filters.
6. Stop recording and inspect the first commit.
7. Repeat the process three times and record the median result.

### Before and after

| Measurement                            | Before |  After |   Improvement |
| -------------------------------------- | -----: | -----: | ------------: |
| Commit 1 render duration (median of 3) | 6.9 ms | 2.5 ms | 64% reduction |

Following the optimisation, unchanged `ProjectCard` components appear greyed out in the Profiler flame graph, indicating that unnecessary re-renders were avoided.

![Before: both ProjectCards re-render when a filter is clicked](performance/baseline-profiler-ranked-1.png)

![After: ProjectCards are skipped and only Projects and ProjectFilters render](performance/optimised-profiler-ranked-1.png)

#### Detailed measurements (3 runs each)

**Interaction:** on `/projects`, record, then click **Web Development → Creative Technology → All**, stop. That gives 3 commits. The measured commit is **commit 1** (the "Web Development" click). Development build (`npm run dev`), as the Profiler needs it.

##### Baseline (`perf-baseline-2`)

| Measurement                   | Run 1 | Run 2 | Run 3 | **Median** |
| ----------------------------- | ----- | ----- | ----- | ---------- |
| Commit 1 render duration (ms) | 6.9   | 7.4   | 6.7   | **6.9**    |

In run 1, the Ranked view shows the two visible cards (`ProjectCard key="chefnotes"` 1.5 ms and `ProjectCard key="studynest"` 1.4 ms) as the most expensive components in the commit. That is about **2.9 ms of the 6.9 ms**, more than `Projects` itself (1.5 ms). For each card, "Why did this render?" says **"The parent component rendered."** The card's props (its project data) did not change. The cards only re-rendered because `Projects` re-rendered when the active filter changed in Redux.

Evidence: `performance/baseline-profiler-1.png` to `-3.png`, `performance/baseline-profiler-ranked-1.png` and `performance/baseline-profiler-why.png`.

##### Optimised (`React.memo` on `ProjectCard`)

Change: `export default memo(ProjectCard);` in `src/components/ProjectCard/ProjectCard.tsx`. `useCallback` was **not** needed, because `ProjectCard` takes no function props. Its props are a project object from Redux (the same reference when only the filter changes), a number (`index`) and a string (`headingLevel`), so the shallow comparison done by `memo` succeeds.

| Measurement                   | Run 1 | Run 2 | Run 3 | **Median** | Baseline median | Change             |
| ----------------------------- | ----- | ----- | ----- | ---------- | --------------- | ------------------ |
| Commit 1 render duration (ms) | 4.1   | 2.4   | 2.5   | **2.5**    | 6.9             | **−4.4 ms (−64%)** |

After the change, the Ranked view for commit 1 lists only `Projects` (2.5 ms) and `ProjectFilters` (0.7 ms). The cards no longer appear in the list. In the flame graph, `ProjectCard (Memo)` is greyed out, and the panel says "Did not render on the client during this profiling session".

Evidence: `performance/optimised-profiler-1.png` to `-3.png`, `performance/optimised-profiler-ranked-1.png` and `performance/optimised-profiler-why.png`.

### Outcome and limitations

The results supported the hypothesis, with a 64% reduction in rendering time. However, several limitations were identified:

- Measurements were collected in development mode with React Strict Mode enabled. Production results may differ.
- The portfolio currently contains only five projects, meaning the performance improvement is unlikely to be noticeable to users.
- Memoisation introduces additional overhead through prop comparisons.

The optimisation is expected to become more beneficial as the number of projects increases.

### Retained or reverted?

The optimisation was retained because it requires minimal code changes, the component's props remain stable, and the results demonstrate a measurable reduction in unnecessary rendering.

---

## Case Study 2: Loading and Assets (Image Optimisation)

### Problem

An initial Lighthouse performance audit identified 2,263 KiB in potential savings under its image delivery recommendations. Several images were considerably larger than their displayed dimensions.

For example, the logo had an original resolution of 1536 × 1024 pixels but was displayed at only 78 × 52 pixels. Additionally, the portrait occupied 1,090 KiB. Images accounted for approximately 84% of the total page size, making them a significant contributor to the amount of data downloaded.

### Hypothesis

Resizing images to approximately twice their displayed dimensions and converting them from PNG to WebP should reduce the total page size, decrease the amount of downloaded data and improve Largest Contentful Paint (LCP).

### Code and commits

Three optimised WebP image assets were introduced, replacing the original PNG files. The corresponding image imports were updated within the following components:

- `Navbar.tsx`
- `Hero.tsx`
- `AboutIntro.tsx`

| Reference              | Value             |
| ---------------------- | ----------------- |
| Implementation commit  | `94b510a`         |
| Baseline tag           | `perf-baseline-2` |
| Optimised tag          | `optimised`       |
| Original image format  | PNG               |
| Optimised image format | WebP              |

### How to reproduce

The following procedure was used to evaluate the baseline and optimised versions:

1. After the deploy has finished, open https://hayleybusuttil.github.io/AdvFrontEnd/ in an incognito browser window.
2. Open Chrome DevTools and navigate to Lighthouse.
3. Select Navigation mode.
4. Select Mobile as the device type.
5. Enable the Performance category and generate the report.
6. Repeat the audit three times and record the median results.

### Before and after

| Measurement                    |    Before |   After |    Change |
| ------------------------------ | --------: | ------: | --------: |
| Total page size                | 2,723 KiB | 514 KiB |      −81% |
| Total image size               | 2,277 KiB |  69 KiB |      −97% |
| Lighthouse performance score   |        72 |      69 | −3 points |
| Largest Contentful Paint (LCP) |     4.1 s |   4.2 s |    +0.1 s |

![Before: Lighthouse flags 2,263 KiB of image savings](performance/baseline-lighthouse-images.png)

![After: the same audit flags only 59 KiB](performance/optimised-lighthouse-images.png)

#### Detailed measurements (3 runs each)

##### Baseline (`perf-baseline-2`, 29 Dec 2026)

| Metric                       | Run 1 | Run 2 | Run 3 | **Median** |
| ---------------------------- | ----- | ----- | ----- | ---------- |
| Performance score            | 58    | 72    | 73    | **72**     |
| First Contentful Paint (s)   | 3.4   | 3.8   | 3.5   | **3.5**    |
| Largest Contentful Paint (s) | 8.8   | 4.1   | 3.8   | **4.1**    |
| Total Blocking Time (ms)     | 400   | 310   | 370   | **370**    |
| Cumulative Layout Shift      | 0     | 0     | 0     | **0**      |
| Speed Index (s)              | 3.4   | 3.8   | 3.5   | **3.5**    |
| Total transfer size (KiB)    | 2,723 | 2,724 | 2,723 | **2,723**  |

Run 1 had a much slower LCP (8.8 s) than runs 2 and 3. Using the median of three runs stops one unusual run from skewing the result.

Lighthouse's "Improve image delivery" audit estimates **2,263 KiB** of possible savings from two images:

| Image                 | Downloaded | Natural size | Displayed at |
| --------------------- | ---------- | ------------ | ------------ |
| `Logo_light.png`      | 1,187 KiB  | 1536 × 1024  | 78 × 52      |
| `Hayley_portrait.png` | 1,090 KiB  | 719 × 960    | 259 × 320    |

Together these two images are about **84%** of the page's 2,723 KiB.

Evidence: `performance/baseline-lighthouse-1.png` to `-3.png`, the full reports `performance/baseline-lighthouse-1.html` to `-3.html`, and `performance/baseline-lighthouse-images.png`.

##### Optimised (WebP images, 29 Dec 2026)

| Metric                       | Run 1 | Run 2 | Run 3 | **Median** | Baseline median | Change   |
| ---------------------------- | ----- | ----- | ----- | ---------- | --------------- | -------- |
| Performance score            | 68    | 76    | 69    | **69**     | 72              | −3       |
| First Contentful Paint (s)   | 3.6   | 3.8   | 3.7   | **3.7**    | 3.5             | +0.2     |
| Largest Contentful Paint (s) | 4.2   | 4.2   | 4.2   | **4.2**    | 4.1             | +0.1     |
| Total Blocking Time (ms)     | 410   | 110   | 370   | **370**    | 370             | 0        |
| Cumulative Layout Shift      | 0     | 0     | 0     | **0**      | 0               | 0        |
| Speed Index (s)              | 3.6   | 3.9   | 3.7   | **3.7**    | 3.5             | +0.2     |
| Total transfer size (KiB)    | 514   | 513   | 514   | **514**    | 2,723           | **−81%** |

The "Improve image delivery" estimate dropped from **2,263 KiB to 59 KiB**. The two images on the home page now download **68.7 KiB instead of 2,277 KiB (−97%)**. The remaining 59 KiB is on purpose: the images are kept at about 2× their display size, so they stay sharp on high-density (retina) screens.

**Why the timing metrics did not improve:** Lighthouse reports that the LCP element is the hero heading text (`h1#home-heading > span`), not an image. Its LCP time is mostly "element render delay" (about 1.0–1.4 s). That delay comes from the render-blocking Google Fonts stylesheet (Lighthouse estimates about 1.0–1.7 s) and the GSAP entrance animation of the name. Smaller images can't change either of those. The differences in score, FCP and LCP (±0.2 s, −3 points) are within the run-to-run variation seen in the baseline (scores of 58–73). So they are noise, not a regression.

Evidence: `performance/optimised-lighthouse-1.png` to `-3.png`, the reports `-1.html` to `-3.html`, `performance/optimised-lighthouse-images.png` and `performance/optimised-build-output.png`.

### Outcome and limitations

The hypothesis was partially supported. Image optimisation reduced the total image size by 97% and the overall page size by 81%. However, the expected improvement in LCP was not achieved.

Further inspection identified the heading text as the LCP element rather than an image. The render-blocking Google Fonts stylesheet and GSAP animation were identified as potential contributors to its rendering delay.

The following limitations were identified:

- Lighthouse measurements vary between runs, with baseline performance scores ranging between 58 and 73.
- The reduction in page size did not resolve the primary LCP bottleneck.
- The small changes in the performance score and LCP are insufficient to establish a meaningful performance regression.

Future improvements could include preloading or self-hosting fonts to reduce font-related rendering delays.

### Retained or reverted?

The optimisation was retained despite the lack of improvement in LCP. The significant reduction in page size was achieved without noticeable loss of image quality. This is particularly beneficial for users accessing the portfolio through mobile data or slower internet connections, as approximately 2.2 MB less data needs to be downloaded.
