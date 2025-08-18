import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLoggedIn: true,
  userData: {
    email: '',
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.isLoggedIn = true;
      state.userData.email = action.payload.email;
    },
    clearUser: state => {
      state.isLoggedIn = false;
      state.userData.email = '';
    },
  },
});

export const {setUser, clearUser} = userSlice.actions;
export default userSlice.reducer;
