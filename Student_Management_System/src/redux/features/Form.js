import { createSlice } from "@reduxjs/toolkit";

const isFormVisible = createSlice({
    name: "Form",
    initialState: {
        isFormOpen: false
    },
    reducers: {
        toggleForm: (state) => {
            state.isFormOpen = !state.isFormOpen;
        }
    }
});

export const { toggleForm } = isFormVisible.actions;
export default isFormVisible.reducer;

