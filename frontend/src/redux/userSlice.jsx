import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: {
        name: "",
        email: "",
        phone: "",
        isLoggedIn: false,
        token: ""
    }
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            console.log("Reducer updating state with:", action.payload); // Debugging
            state.user.name = action.payload.name;
            state.user.email = action.payload.email;
            state.user.phone = action.payload.phone;
            state.user.token = action.payload.token;
            state.user.isLoggedIn = true;
        }
    }
});

export const { loginSuccess } = userSlice.actions;
export default userSlice.reducer;
