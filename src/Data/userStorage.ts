import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'app_users';

// Load all users
export const loadUsers = async (): Promise<any[]> => {
  const stored = await AsyncStorage.getItem(USER_KEY);
  return stored ? JSON.parse(stored) : [];
};

// Save all users
export const saveUsers = async (users: any[]) => {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(users));
};

// Add a user (during register)
export const addUser = async (user: any) => {
  const users = await loadUsers();
  users.push({ ...user });
//   console.log({users})
  await saveUsers(users);
};

// Mark user as verified (after OTP verification)
export const verifyUser = async (email: string) => {
  const users = await loadUsers();
  const user = users.find((u) => u.email === email);
  if (user) {
    user.isVerified = true;
    await saveUsers(users);
  }
};

// Check if a user is verified (for login)
export const isUserVerified = async (email: string, password: string): Promise<boolean> => {
  const users = await loadUsers();
  console.log({users})
  const user = users.find((u) => u.email === email && u.password === password);
  return !!(user && user.isVerified);
};

// Get user by email
export const getUser = async (email: string): Promise<any | undefined> => {
  const users = await loadUsers();
  return users.find((u) => u.email === email);
};
