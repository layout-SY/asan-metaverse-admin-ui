export type SignInDto = {
  loginId: string;
  password: string;
};

export type ChangePasswordDto = {
  token: string;
  password: string;
  passwordConfirm: string;
};

export type ChangePasswordEmailByLoginIdDto = {
  loginId: string;
};
