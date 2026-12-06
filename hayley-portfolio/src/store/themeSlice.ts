import {createSlice} from '@reduxjs/toolkit'
import type {PayloadAction} from '@reduxjs/toolkit'

export type ThemeMode = 'light' | 'dark'

interface ThemeState {
  mode: ThemeMode
}

const getInitialTheme = (): ThemeMode =>{
    const savedTheme = localStorage.getItem('portfolio-theme')

    if(savedTheme === 'light' || savedTheme === 'dark'){
        return savedTheme;
    }

    return 'light';
};

const initialState: ThemeState = {
    mode: getInitialTheme(),
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,

    reducers: {
        toggleTheme: (state) => {
            state.mode = 
                state.mode === 'light' ? 'dark' : 'light';
        },

        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
        }
    }
});

export const {toggleTheme, setTheme} = themeSlice.actions;
export default themeSlice.reducer;