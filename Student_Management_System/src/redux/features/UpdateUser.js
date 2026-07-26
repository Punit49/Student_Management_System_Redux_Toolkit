import { createSlice } from "@reduxjs/toolkit";

const updateUser = createSlice({
    name: "updateUser",
    initialState: {
        updateUser: null
    }, 
    reducers: {
        setUpdateUser: (state, actions) => {
            state.updateUser = actions.payload;
        }
    }
});

export const { setUpdateUser } = updateUser.actions;
export default updateUser.reducer;