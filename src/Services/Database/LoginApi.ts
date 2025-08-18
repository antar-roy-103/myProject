import {REACT_APP_APIBaseUrl} from '@env';
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {NameList} from '../../Utils/StaticDatas';
import {navigate} from '../../Utils/NavigationService';
import LoginApiIn from '../../Interface/LoginApiIn';


const baseQuery = fetchBaseQuery({
  baseUrl: `${REACT_APP_APIBaseUrl}/wp-json/ghola/v1`,
});

const LoginApi = createApi({
  reducerPath: 'LoginApi',
  baseQuery: async (args, api, extraOptions) => {
    try {
      const result = await baseQuery(args, api, extraOptions);
      return result;
    } catch (error: any) {
      if (error.status === 401) {
        // localStorage.removeItem('userAuth');
        navigate('Login');
      }
      throw error;
    }
  },
  tagTypes: ['Login'],
  endpoints: builder => ({
    insertLogin: builder.mutation({
      query: (data: LoginApiIn) => ({
        url: NameList.DB_Login,
        method: 'POST',
        headers: {
          Authorization: '',
          'Content-type': 'application/json',
        },
        body: data,
      }),
      invalidatesTags: ['Login'],
    }),
  }),
});

export const {useInsertLoginMutation} = LoginApi;
export default LoginApi;
