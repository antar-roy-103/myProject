export default interface RegistrationApiIn {
  first_name?: string;
  last_name?: string;
  mobile_number: string;
  email: string;
  address: string,
  bank_name: string,
  bank_account_number: string,
  ifsc_code: string,
  password: string;
  confirm_password: string;
}
