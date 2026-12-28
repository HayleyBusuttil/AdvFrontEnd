import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { sendContactMessage } from "../services/contactService";
import type { ContactFormValues } from "../services/contactService";

type Status = "idle" | "loading" | "succeeded" | "failed";

interface ContactState {
  values: ContactFormValues;
  status: Status;
  error: string | null;
}

export const emptyContactForm: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const initialState: ContactState = {
  values: emptyContactForm,
  status: "idle",
  error: null,
};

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
    setContactField: (
      state,
      action: PayloadAction<{
        name: keyof ContactFormValues;
        value: string;
      }>,
    ) => {
      const { name, value } = action.payload;

      state.values[name] = value;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(submitContact.fulfilled, (state) => {
        state.status = "succeeded";
        state.values = emptyContactForm;
      })

      .addCase(submitContact.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.error.message ?? "Something went wrong.";
      });
  },
});

export const { setContactField } = contactSlice.actions;
export default contactSlice.reducer;