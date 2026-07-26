import { configureStore } from "@reduxjs/toolkit";
import Form from "./features/Form";
import Students from "./features/Students";
import UpdateUser from "./features/UpdateUser";

export const store = configureStore({
    reducer: {
        formChange: Form, 
        students: Students, 
        updateUser: UpdateUser
    }
});

