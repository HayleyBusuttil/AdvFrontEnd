# Technical Report — Task 3: Optimised State Architecture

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