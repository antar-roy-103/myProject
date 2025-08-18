import {combineReducers, configureStore} from '@reduxjs/toolkit';
import * as AllAPis from '../../Services';
import { createRootReducer } from '../../Utils/createRootReducer';
import { createMiddleware } from '../../Utils/createMiddleware';


const apiReducers = createRootReducer({
  ...AllAPis,
});
const rootReducer: any = combineReducers({
  ...apiReducers,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(createMiddleware(AllAPis)),
  devTools: true,
});

export type IRootState = ReturnType<typeof rootReducer>;
export default store;
