/**
 * Central place for auth form submit handling.
 * Currently logs form data; later will call APIs and Redux.
 */

export function handleLoginForm(data: { email: string; password: string }) {
  // TODO: replace with API call and Redux
  // eslint-disable-next-line no-console
  console.log("Login form submitted", data);
}

export function handleForgotPasswordForm(data: { email: string }) {
  // eslint-disable-next-line no-console
  console.log("Forgot password form submitted", data);
}

export function handleSignupForm(data: {
  fullName: string;
  email: string;
  password: string;
}) {
  // eslint-disable-next-line no-console
  console.log("Signup form submitted", data);
}

export function handleVerifyCodeForm(data: { code: string }) {
  // eslint-disable-next-line no-console
  console.log("Verify code form submitted", data);
}

export function handlePersonalInfoForm(data: {
  companyName: string;
  companyWebsiteUrl: string;
  vatId: string;
}) {
  // eslint-disable-next-line no-console
  console.log("Personal information form submitted", data);
}
