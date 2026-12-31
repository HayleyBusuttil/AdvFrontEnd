# Technical Report

**Contents:** Task 3: State architecture · Task 4: Performance and security · Task 5: Testing strategies · Task 7: Performance case studies · Task 8: Production readiness

## Task 3: Optimised State Architecture

### Redux Store Architecture

The application uses Redux Toolkit to centralise global state management. The store is divided into three slices, each responsible for a specific application feature:

| Slice           | Responsibility                                                                         |
| --------------- | -------------------------------------------------------------------------------------- |
| `themeSlice`    | Manages light and dark theme preferences.                                              |
| `projectsSlice` | Manages project data, category filtering, project selection and asynchronous fetching. |
| `contactSlice`  | Manages contact form values, asynchronous submission status and errors.                |

### Contact Form State Management

The contact form uses Redux Toolkit to manage input values, submission status and asynchronous feedback in a centralised store. The contactSlice contains the form values, loading status and submission errors. The setContactField action updates individual fields, while createAsyncThunk handles asynchronous communication with the contact service.

### Asynchronous Action Handling

The contact form handles three asynchronous action states:

- Pending: The submission status changes to loading, and the form controls are disabled to prevent duplicate submissions.
- Fulfilled: A success message is displayed, and the form values are reset.
- Rejected: An error message is displayed, while the entered values are retained so the user can retry.

Validation errors remain local to the component because they concern its immediate presentation. Contact details are not persisted to localStorage.

This approach separates state management, validation, API communication and presentation, improving maintainability, testability and separation of concerns.

### Supporting Evidence

- Redux DevTools showing contact state when entering dummy contact details.

![Redux DevTools State tab showing the contact slice values, status and error](evidence-contact-state.png)

- Redux DevTools showing the setContactField action.

![Redux DevTools Action tab showing a setContactField payload](evidence-contact-action.png)

- Successful automated test results.
  ![alt text](image-1.png)
- Successful contact form submission and email delivery.

![Success message after sending the contact form](evidence-contact-success.png)

![Formspree email received with the submitted form values](evidence-email.png)

### Asynchronous Project State Management

Project data is managed through the projectsSlice, which contains the project list, selected project ID, active category filter, loading status and error information. The fetchProjects asynchronous thunk retrieves project data through a separate local project service.

The homepage FeaturedProjects section, Projects page and ProjectDetails page consume the same Redux state. Loading, success, error and empty states provide appropriate feedback throughout the application. When a request fails, users can retry fetching the project data without refreshing the website.

The thunk also prevents duplicate requests when project data is already loading or has been successfully retrieved. This centralised approach improves state consistency, maintainability and separation of concerns.

### Supporting Evidence

- Redux DevTools showing the project slice.

![Redux DevTools State tab showing the projects slice, including selectedProjectId](evidence-projects-state.png)

- Redux DevTools showing the fetchProjects action lifecycle.

![Redux DevTools showing fetchProjects pending followed by fulfilled with the project payload](evidence-fetch-lifecycle.png)

- Screenshot of project category filtering.

![Projects page filtered to Web Development, showing 2 of 5 projects](evidence-filtering.png)

- Screenshot of a simulated loading state. The project data request was delayed in the browser so the loading message stays visible.

![Loading projects message while fetchProjects is pending](evidence-loading.png)

- Screenshot of a simulated error state and retry functionality. The project data request was blocked in the browser, then allowed again before clicking Try again.

![Error message with a Try again button after the request failed](evidence-error.png)

![Projects loaded successfully after clicking Try again](evidence-error-retry.png)

### Theme State Management

The application's light and dark themes are managed through the themeSlice. The toggleTheme action updates the selected theme in the Redux store, while the ThemeProvider applies the corresponding theme to the application.

The selected preference is persisted using localStorage, ensuring that the user's preferred theme is maintained across page navigation and browser sessions. CSS custom properties allow reusable components to adapt to the selected theme without duplicating their styling.

### Supporting Evidence

- Redux DevTools showing the theme state.
- Redux DevTools showing the toggleTheme action.

![Redux DevTools Diff tab showing toggleTheme changing mode from dark to light](evidence-theme-action.png)

- Light and dark mode screenshots.

Dark:
![alt text](image-2.png)
Light:
![alt text](image-3.png)

- Browser DevTools showing the stored theme preference.

![Application tab showing the portfolio-theme key in local storage](evidence-theme-storage.png)

### Separation of Concerns

The application separates state management and business logic from presentational components.

The Projects page acts as a container component, retrieving data from Redux, applying category filtering and dispatching actions. It passes the relevant data and callback functions to reusable presentational components, including ProjectCard and ProjectFilters.

These presentational components are responsible for displaying information and handling user interactions through their props, without directly managing global application state.

This architecture improves component reusability, maintainability, independent testing and Storybook integration.

### Supporting Evidence

- Screenshot of ProjectFilters in Storybook.

![ProjectFilters story in Storybook with Web Development selected and its props in Controls](evidence-filters-storybook.png)

## Task 4: Front-End Performance and Security Best Practices

### Performance

#### 1. Route-level code splitting and lazy loading

App.tsx uses React.lazy and Suspense to lazy-load the About, Projects, ProjectDetails, Journey, Contact and NotFound pages, with PageLoader displayed while loading.

The production build generates separate JavaScript chunks for these pages, reducing the amount of JavaScript downloaded when initially accessing the portfolio.

![Production build output showing a separate JavaScript chunk for each lazy-loaded page](image-4.png)

#### 2. Image optimisation

Portfolio images, including the portrait and logos, were resized and converted from PNG to WebP. This reduced the combined image size from 2,277 KiB to 69 KiB (97% reduction) and reduced the total page weight by 81% (2,723 → 514 KiB).

The Largest Contentful Paint (LCP) did not improve because the largest content element was text rather than an image (see Case Study 2 in the [performance log](performance.md)).

#### 3. Manual memoisation (and its trade-offs)

Using memo(ProjectCard) reduced the filter re-render time from 6.9 ms to 2.5 ms. However, memo adds extra prop comparisons and is most effective when props remain unchanged. Therefore, it was only used where the Profiler showed unnecessary re-renders. useCallback was not needed because no functions were passed as props.

#### 4. Manual memoisation vs the React Compiler

The React Compiler adds memoisation automatically at build time. It was disabled for the assignment purpose so every optimisation is a deliberate, measurable decision.

#### 5. Cleaning up event listeners and animations

- `NavigationMenu` removes its `keydown` and `pointerdown` listeners.
- `useActiveSection` removes its `scroll` and `resize` listeners.
- The Hero calls `mm.revert()`, and `useGSAP` reverts animations when the component unmounts.

This prevents memory leaks and duplicate animations.

#### 6. Bundle size

The main JavaScript bundle is 459 kB (154 kB when compressed using gzip).

The bundle size is minimised through three techniques:

- Route-level code splitting, which loads pages only when needed.
- Tree shaking, which removes unused code from the production build.
- Minification, which reduces file size by removing unnecessary characters from the code.

### Security

#### 1. Input validation

`validateContact.ts` checks required fields, email format and message length, and removes unnecessary spaces. Validation runs on the client, while Formspree also validates on the server.

#### 2. Protection against XSS

Cross-Site Scripting (XSS) occurs when someone attempts to inject malicious code into a website. React helps prevent this by automatically treating values displayed within {} as plain text rather than executable code.

The application also avoids dangerouslySetInnerHTML, as this allows HTML to be rendered directly and could create security risks when handling untrusted content.

#### 3. Environment variables

The Formspree URL is stored in .env.local, excluded from Git, and configured through GitHub Actions. However, VITE_ variables are visible in the production build, so sensitive keys should never be stored in them.

## Task 5: Testing Strategies

### Unit testing

Unit testing checks individual pieces of logic in isolation without rendering the user interface. These tests are fast and help identify logic errors early in development.

Vitest was used to implement four tests in validateContact.test.ts, covering empty fields, invalid email addresses, short messages and valid input.

### Component testing

Component testing checks how individual components render and respond to user interactions.Each component is rendered on its own in jsdom, a simulated browser, so it can be tested in isolation without running the whole application.

Vitest, React Testing Library, jest-dom and user-event were used to implement the following tests:

- ThemeToggle.test.tsx – Two tests verifying that clicking the theme toggle updates the aria-pressed attribute and Redux theme state.
- ContactForm.test.tsx – Four tests verifying input updates and the display of validation messages.
  React Testing Library locates elements using their roles and labels, helping verify accessibility alongside functionality.

### Integration testing

Integration testing verifies that different parts of the application work together correctly.

A reusable renderWithProviders function was implemented in test-utils.tsx to render components with a Redux store and MemoryRouter.

Three tests in Navbar.test.tsx verify navigation through React Router. The contact form tests also use the actual contactSlice to verify its integration with Redux.

### The role of Storybook

Storybook allows components to be developed, previewed and tested independently without running the entire application.

Eight components are documented through approximately 46 stories, covering different states such as default, hover, active, disabled and mobile layouts.

The accessibility addon identifies potential accessibility issues, while addon-vitest runs each story as a smoke test using npm run test:stories. Storybook also provides reusable component documentation.

### Testing applied to this portfolio

A total of 13 automated tests across four test files were implemented, with all tests passing. These tests run automatically through GitHub Actions before deployment, preventing deployment when tests fail.

GSAP animations and Lenis smooth scrolling were not covered by automated tests because their visual behaviour is difficult to evaluate using jsdom. Instead, visual behaviour was verified manually, with Storybook supporting isolated component verification.

The testing pyramid recommends many fast unit tests, fewer component tests and a small number of slower integration tests. This portfolio has 4 unit, 6 component and 3 integration tests. There are slightly more component tests than unit tests because most of the logic lives inside components and is best tested through what the user sees.
![alt text](image-5.png)

## Task 7: Performance Optimisation Strategies

The measurements, timeline and both case studies are in the [performance log](performance.md).

## Task 8: Scalable, Accessible and Production-Ready Application

### Accessibility

#### Colour Contrast

During the accessibility review, the original contact form error colour was identified as having insufficient contrast when the portfolio was in dark mode.

Theme-specific error colours were introduced using CSS custom properties to improve readability while maintaining consistency with the portfolio's light and dark themes.

### Browser Autofill

Browser Autofill styling was overriding the application's theme, resulting in inconsistent input backgrounds.
Custom autofill styling was introduced using theme variables to maintain consistent background and text colours in supported browsers without disabling autofill functionality.

### Supporting Evidence

- Screenshot of light mode validation.

![Contact form validation errors in light mode](evidence-validation-light.png)

- Screenshot of dark mode validation.

![Contact form validation errors in dark mode](evidence-validation-dark.png)

- Screenshot of autofill styling.

![Chrome autofill suggestion on the contact form, keeping the theme colours (email hidden)](evidence-autofill.png)

- Colour contrast verification

![Chrome DevTools colour picker showing the contrast ratio of the error message colour](evidence-contrast.png)
