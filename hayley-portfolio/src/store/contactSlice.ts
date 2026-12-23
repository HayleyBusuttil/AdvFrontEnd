import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { sendContactMessage } from "../services/contactService";
import type { ContactFormValues } from "../services/contactService";

type Status = "idle" | "loading" | "succeeded" | "failed";

interface ContactState {
  status: Status;
  error: string | null;
}

const initialState: ContactState = {
  status: "idle",
  error: null,
};

// The async action. Redux Toolkit dispatches pending → fulfilled or rejected for us.
export const submitContact = createAsyncThunk(
  "contact/submitContact",
  async (values: ContactFormValues) => {
    await sendContactMessage(values);
  },
);

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    // Lets the form go back to "idle", e.g. when the user starts typing again.
    resetContactStatus: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(submitContact.fulfilled, (state) => {
        state.status = "succeeded";
      })
      .addCase(submitContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Something went wrong.";
      });
  },
});

export const { resetContactStatus } = contactSlice.actions;
export default contactSlice.reducer;
