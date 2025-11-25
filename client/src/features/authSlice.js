import { createSlice } from "@reduxjs/toolkit" 

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    user: null,
  },
  reducers: {
    userLoggedOut: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    userLoggedIn: (state, action) => {
      state.user = action.payload.user
      state.isAuthenticated = true
    },
  },
});

export const { userLoggedIn, userLoggedOut } = authSlice.actions;
export default authSlice.reducer;