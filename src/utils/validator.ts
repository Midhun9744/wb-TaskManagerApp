export const validateEmail = (email: string) => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
};

export const validatePassword = (
  password: string,
) => {
  return password.length >= 6;
};

export const validateName = (
  name: string,
) => {
  return name.trim().length >= 3;
};