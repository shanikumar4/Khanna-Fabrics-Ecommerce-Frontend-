/** Email regex */
export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Indian mobile number */
export const isValidMobile = (v) => /^[6-9]\d{9}$/.test(v.replace(/\s+/g, ''));

/** PIN code */
export const isValidPin = (v) => /^\d{6}$/.test(v);

/** Password: 8+ chars, uppercase, lowercase, number & special char — must match backend regex */
export const isValidPassword = (v) =>
  v && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(v);

/** Required field */
export const isRequired = (v) => v != null && String(v).trim().length > 0;

/**
 * Validate address form fields.
 * Returns an errors object; empty object means valid.
 */
export const validateAddress = (form) => {
  const errors = {};
  if (!isRequired(form.fullName))   errors.fullName   = 'Full name is required';
  if (!isValidMobile(form.phone))   errors.phone      = 'Enter a valid 10-digit mobile number';
  if (!isRequired(form.addressLine))errors.addressLine= 'Address is required';
  if (!isRequired(form.city))       errors.city       = 'City is required';
  if (!isRequired(form.state))      errors.state      = 'State is required';
  if (!isValidPin(form.postalCode)) errors.postalCode = 'Enter a valid 6-digit PIN code';
  return errors;
};

/**
 * Validate login form — granular per-field messages.
 */
export const validateLogin = (form) => {
  const errors = {};

  // Email
  if (!isRequired(form.email))
    errors.email = 'Email address is required';
  else if (!isValidEmail(form.email))
    errors.email = 'Enter a valid email address (e.g. priya@example.com)';

  // Password
  if (!isRequired(form.password))
    errors.password = 'Password is required';
  else if (form.password.length < 8)
    errors.password = 'Password must be at least 8 characters';

  return errors;
};

/**
 * Validate register form — granular per-field messages matching backend rules.
 */
export const validateRegister = (form) => {
  const errors = {};

  // Full Name
  if (!isRequired(form.fullName))
    errors.fullName = 'Full name is required';
  else if (form.fullName.trim().length < 3)
    errors.fullName = 'Name must be at least 3 characters';
  else if (form.fullName.trim().length > 50)
    errors.fullName = 'Name must not exceed 50 characters';

  // Email
  if (!isRequired(form.email))
    errors.email = 'Email address is required';
  else if (!isValidEmail(form.email))
    errors.email = 'Enter a valid email address (e.g. priya@example.com)';

  // Mobile
  if (!isRequired(form.mobile))
    errors.mobile = 'Mobile number is required';
  else if (!isValidMobile(form.mobile))
    errors.mobile = 'Enter a valid 10-digit Indian mobile number (starts with 6-9)';

  // Password
  if (!isRequired(form.password))
    errors.password = 'Password is required';
  else if (form.password.length < 8)
    errors.password = 'Password must be at least 8 characters';
  else if (!isValidPassword(form.password))
    errors.password = 'Must include uppercase, lowercase, number & special character (@$!%*?&)';

  // Confirm Password
  if (!isRequired(form.confirmPassword))
    errors.confirmPassword = 'Please confirm your password';
  else if (form.password !== form.confirmPassword)
    errors.confirmPassword = 'Passwords do not match';

  return errors;
};
