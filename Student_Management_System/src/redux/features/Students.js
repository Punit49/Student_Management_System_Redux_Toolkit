import { createSlice } from "@reduxjs/toolkit";

const Students = createSlice({
    name: "Students",
    initialState: {
        Students: JSON.parse(localStorage.getItem("students")) || []
    },
    reducers: {
        addStudent: (state, action) => {
            state.Students.push(action.payload);
            localStorage.setItem("students", JSON.stringify(state.Students));
        },
        updateStudent: (state, action) => {
            state.Students = state.Students.map((s) => {
                return s.id === action.payload.id ? action.payload : s;
            });
            localStorage.setItem("students", JSON.stringify(state.Students));
        },
        deleteStudent: (state, action) => {
            state.Students = state.Students.filter((s) => s.id !== action.payload);
            localStorage.setItem("students", JSON.stringify(state.Students));
        }
    }
});

export const { addStudent, updateStudent, deleteStudent } = Students.actions;
export default Students.reducer;
