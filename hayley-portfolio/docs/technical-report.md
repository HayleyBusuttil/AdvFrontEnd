# Technical Report 

## Task 3: Optimised State Architecture

### Redux Store Architecture
The application uses Redux Toolkit to centralise global state management. The store is divided into three slices, each responsible for a specific application feature:
| Slice | Responsibility |
| --- | --- |
| `themeSlice` | Manages light and dark theme preferences. |
| `projectsSlice` | Manages project data, category filtering, project selection and asynchronous fetching. |
| `contactSlice` | Manages contact form values, asynchronous submission status and errors. |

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
- Redux DevTools showing the setContactField action.
- Successful automated test results.
![alt text](image-1.png)
- Successful contact form submission and email delivery.

Successful email delivery and the remaining screenshots will be verified on the home PC, where the contact endpoint is configured.

### Asynchronous Project State Management
Project data is managed through the projectsSlice, which contains the project list, selected project ID, active category filter, loading status and error information. The fetchProjects asynchronous thunk retrieves project data through a separate local project service. 

The homepage FeaturedProjects section, Projects page and ProjectDetails page consume the same Redux state. Loading, success, error and empty states provide appropriate feedback throughout the application. When a request fails, users can retry fetching the project data without refreshing the website. 

The thunk also prevents duplicate requests when project data is already loading or has been successfully retrieved. This centralised approach improves state consistency, maintainability and separation of concerns.

### Supporting Evidence
- Redux DevTools showing the project slice.
- Redux DevTools showing the fetchProjects action lifecycle.
- Screenshot of project category filtering.
- Screenshot of a simulated loading state. 
- Screenshot of a simulated error state and retry functionality. 

### Theme State Management 
The application's light and dark themes are managed through the themeSlice. The toggleTheme action updates the selected theme in the Redux store, while the ThemeProvider applies the corresponding theme to the application. 

The selected prederence is persisted using localStorage, ensuring that the user's preferred theme is maintained across page navigation and browser sessions. CSS custom properties allow reusable components to adapt to the selected theme without duplicating their styling.

### Supporting Evidence
- Redux DevTools showing the theme state.
- Redux DevTools showing the toggleTheme action.
- Light and dark mode screeshots.

Dark:
![alt text](image-2.png)
Light:
![alt text](image-3.png)

- Browser DevTools showing the stored theme preference

### Separation of Concerns 
The application separates state management and business logic from presentational components. 

The Projects page acts as a  container component, retrieving data from Redux, applying category filtering and dispatching actions. It passes the relevant data and callback functions to reusable presentational components, including ProjectCard and ProjectFilters. 

These presentational components are responsible for displaying information and handling user interactions through their props, without directly managing global application state. 

This architecture improves component reusability, maintainability, independent testing and Storybook integration. 

### Supporting Evidence
- Screenshot of the Projects container implementation. 
- Screenshot of ProjectFilters receiving typed props.
- Screenshot of ProjectFilters in Storybook.

## Task 8: Scalable, Accessible and Production-Ready Application
### Accessibility 
#### Colour Contrast
During the accessibility review, the original contact form error colour was identified as having insufficient contrast when the portfolio was in dark mode. 

Theme-specific error colours were introduced using CSS custom properties to improve readability while maintaining consistency with the portfolio's light and dark themes. 

### Browser Autofill 
Browser Autofill styling was overriding the application's theme, resulting in inconsistent input backgrounds. 
Custom autofill styling was introduced using theme variables to maintain consistent background and text colours in supported browsers without disabiling autofill functionality. 

### Supporting Evidence
- Screenshot of light mode validation.
- Screenshot of dark mode validation.
- Screenshot of autofill styling.
- Colour contrast verification