const inputHelper = (
  data: any,
  updatedField: { [key: string]: string }
) => {
  return {
    ...data,
    ...updatedField,
  };
};

export default inputHelper;
