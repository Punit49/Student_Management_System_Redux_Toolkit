import { createSlice } from "@reduxjs/toolkit";

const Students = createSlice({
    name: "Students",
    initialState: {
        Students: []
    },
    reducers: {
        addStudent: (state, actions) => {
            state.Students.push(actions.payload)
        }, 
        updateStudent: (state, actions) => {
            state.Students = state.Students.map((s) => {
                return s.id === actions.payload.id ? actions.payload : s;
            });
        }, 
        deleteStudent: (state, actions) => {
            state.Students = state.Students.filter((s) => s.id !== actions.payload);
        }
    }
});

export const { addStudent, updateStudent, deleteStudent } = Students.actions;
export default Students.reducer;