export type AuthStackParamList = {
  Onboarding: undefined;

  Login: undefined;

  Register: undefined;

  ForgotPassword: undefined;
};

export type AppStackParamList = {
  Home: undefined;

  AddTask: undefined;

  EditTask: {
    taskId: string;
  };

  Profile: undefined;
};