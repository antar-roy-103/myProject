import { Middleware } from '@reduxjs/toolkit';

export const createMiddleware = (
  apiModules: any,
  customMiddleware?: Middleware
) => {
  const middlewareArray: Middleware[] = [];
  const addedMiddleware = new Set();

  Object.keys(apiModules).forEach((key) => {
    const api = apiModules[key];
    if (api?.middleware && !addedMiddleware.has(api.middleware)) {
      middlewareArray.push(api.middleware);
      addedMiddleware.add(api.middleware);
    }
  });

  if (customMiddleware) {
    middlewareArray.push(customMiddleware);
  }

  return middlewareArray;
};
