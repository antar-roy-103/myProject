import { configureStore } from '@reduxjs/toolkit';

import { CategoriesApi, RegistrationApi } from '../../Services';
import LoginApi from '../../Services/Database/LoginApi';

export const store = configureStore({
  reducer: {
    [RegistrationApi.reducerPath]: RegistrationApi.reducer,
    [LoginApi.reducerPath]: LoginApi.reducer,
     [CategoriesApi.reducerPath]: CategoriesApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      RegistrationApi.middleware,
      LoginApi.middleware,
      CategoriesApi.middleware,
    ),
});
