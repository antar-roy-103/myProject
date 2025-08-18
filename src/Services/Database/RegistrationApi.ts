import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { navigate } from '../../Utils/NavigationService';
import { NameList } from '../../Utils/StaticDatas';
import { REACT_APP_APIBaseUrl } from '@env';
import RegistrationApiIn from '../../Interface/RegistrationApiIn';

const baseQuery = fetchBaseQuery({
  baseUrl: `${REACT_APP_APIBaseUrl}/wp-json/ghola/v1`,
});

const RegistrationApi = createApi({
  reducerPath: 'RegistrationApi',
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
  tagTypes: ['Registration'],
  endpoints: builder => ({
    insertRegistration: builder.mutation({
      query: (data: RegistrationApiIn) => ({
        url: NameList.DB_Registration,
        method: 'POST',
        headers: {
          Authorization: '',
          'Content-type': 'application/json',
        },
        body: data,
      }),
      invalidatesTags: ['Registration'],
    }),
  }),
});

export const { useInsertRegistrationMutation } = RegistrationApi;
export default RegistrationApi;
