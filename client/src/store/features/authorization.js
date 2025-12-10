import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: localStorage.getItem('isLoggedIn') !== null,
};

const authorizationSlice = createSlice({
  name: 'authorization',
  initialState,
  reducers: {
    login: state => {
      state.isLoggedIn = true;
      localStorage.setItem('isLoggedIn', true);
    },
    logout: state => {
      state.isLoggedIn = false;
      localStorage.removeItem('isLoggedIn');
    }
  }
});

export const { login, logout } = authorizationSlice.actions

export default authorizationSlice.reducer;
