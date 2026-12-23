import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { getProjects } from "../services/projectService";
import type { Project, ProjectCategory } from "../data/projects";

export type FilterCategory = "All" | ProjectCategory;

interface ProjectsState {
    items: Project[];
    selectedProjectId: string | null;
    activeCategory: FilterCategory;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: ProjectsState = {
    items: [],
    selectedProjectId: null,
    activeCategory: "All",
    status: "idle",
    error: null,
};

export const fetchProjects = createAsyncThunk(
  "projects/fetchProjects",
  async () => {
    return await getProjects();
  },
  {
    condition: (_, { getState }) => {
      const state = getState() as {
        projects: ProjectsState;
      };

      return (
        state.projects.status !== "loading" &&
        state.projects.status !== "succeeded"
      );
    },
  },
);

const projectsSlice = createSlice({
    name: "projects",
    initialState,

    reducers: {
        setActiveCategory: (
            state,
            action: PayloadAction<FilterCategory>,
        ) => {
            state.activeCategory = action.payload;
        },

        setSelectedProject: (
            state,
            action: PayloadAction<string | null>,
        ) => {
            state.selectedProjectId = action.payload;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchProjects.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })

            .addCase(fetchProjects.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })

            .addCase(fetchProjects.rejected, (state, action) => {
                state.status = "failed";
                state.error =
                    action.error.message ?? "Unable to load projects.";
            });
    },
});

export const { setActiveCategory, setSelectedProject } =
    projectsSlice.actions;

export default projectsSlice.reducer;