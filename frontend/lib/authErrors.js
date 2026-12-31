// Turns Supabase error codes into simple messages.
const MESSAGES = {
  invalid_credentials: "The email or password is wrong.",
  email_not_confirmed:
    "Please confirm your email first. Open the link we sent you.",
  user_already_exists: "This email already has an account. Sign in instead.",
  email_exists: "This email already has an account. Sign in instead.",
  weak_password: "Choose a stronger password.",
  same_password: "Choose a password that is different from the old one.",
  email_address_invalid: "Please enter a real email address.",
  email_address_not_authorized:
    "We can't send email to this address yet. Please tell the BreatheSafe team.",
  over_email_send_rate_limit:
    "Too many emails were sent. Please try again in an hour.",
  over_request_rate_limit: "Too many tries. Please wait a few minutes.",
  signup_disabled: "New accounts are closed right now.",
};

export function getAuthMessage(error) {
  return (
    MESSAGES[error.code] ??
    "Something went wrong. Check your internet and try again."
  );
}
