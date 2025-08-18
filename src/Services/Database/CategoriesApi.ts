import { REACT_APP_APIBaseUrl } from '@env';
import {
  BaseQueryApi,
  createApi,
  FetchArgs,
  fetchBaseQuery,
} from '@reduxjs/toolkit/query/react';
// import {NameList} from '../../Utils/StaticDatas';
import { navigate } from '../../Utils/NavigationService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NameList } from '../../Utils/StaticDatas';

const baseQuery = fetchBaseQuery({
  baseUrl: `${REACT_APP_APIBaseUrl}/wp-json/ghola/v1`,
  prepareHeaders: async headers => {
    const token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vbG9jYWxob3N0L2Jhbmstc2hvcHBpbmctYXBwL2JhY2tlbmQiLCJpYXQiOjE3NTM4ODIwNDQsImV4cCI6MTc1Mzk5MDA0NCwic3ViIjozfQ.yjjXwXZxFe5_K6jDF3oOPmVgxaRRbPMx9rEJYNWRe8g';
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

// Wrapper to handle error and redirection
const baseQueryWithReauth = async (
  args: string | FetchArgs,
  api: BaseQueryApi,
  extraOptions: {},
) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    await AsyncStorage.removeItem('token');
    navigate('Login');
  }

  return result;
};

const CategoriesApi = createApi({
  reducerPath: 'CategoriesApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Categories'],
  endpoints: builder => ({
    allCategories: builder.query({
      query: () => NameList.DB_Categories,
    }),
    productByCategory: builder.query({
      query: ({ category }) =>
        `get-products-by-categories?category=${category}`,
    }),
    productById: builder.query({
      query: ({ id }) => `get-product-by-id?id=${id}`,
    }),
  }),
});

export const {
  useAllCategoriesQuery,
  useProductByCategoryQuery,
  useProductByIdQuery,
} = CategoriesApi;
export default CategoriesApi;
