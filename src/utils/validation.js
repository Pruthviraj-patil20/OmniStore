export const INITIAL_CHECKOUT_FORM = {
  fullName: '',
  mobile: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
};

export const CHECKOUT_FIELD_ORDER = [
  'fullName',
  'mobile',
  'address',
  'city',
  'state',
  'pincode',
];

const DIGITS_ONLY_REGEX = /^\d+$/;

/**
 * Validates a single checkout delivery form field.
 * Returns an empty string when valid, or an accessible error message.
 *
 * @param {string} fieldName
 * @param {string} rawValue
 * @returns {string}
 */
export function validateCheckoutField(fieldName, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue : '';
  const trimmed = value.trim();

  switch (fieldName) {
    case 'fullName': {
      if (!trimmed) {
        return 'Full name is required.';
      }
      return '';
    }

    case 'mobile': {
      if (!trimmed) {
        return 'Mobile number is required.';
      }
      if (!DIGITS_ONLY_REGEX.test(trimmed)) {
        return 'Mobile number must contain numeric digits only.';
      }
      if (trimmed.length !== 10) {
        return 'Mobile number must be exactly 10 digits.';
      }
      return '';
    }

    case 'address': {
      if (!trimmed) {
        return 'Full delivery address is required.';
      }
      return '';
    }

    case 'city': {
      if (!trimmed) {
        return 'City is required.';
      }
      return '';
    }

    case 'state': {
      if (!trimmed) {
        return 'State is required.';
      }
      return '';
    }

    case 'pincode': {
      if (!trimmed) {
        return 'Pincode is required.';
      }
      if (!DIGITS_ONLY_REGEX.test(trimmed)) {
        return 'Pincode must contain numeric digits only.';
      }
      if (trimmed.length !== 6) {
        return 'Pincode must be exactly 6 digits.';
      }
      return '';
    }

    default:
      return '';
  }
}

/**
 * Validates all checkout delivery form fields and returns
 * an object containing per-field errors, validity flag, and first invalid field.
 *
 * @param {object} formValues
 * @returns {{ errors: object, isValid: boolean, firstInvalidField: string|null }}
 */
export function validateCheckoutForm(formValues) {
  const errors = {};
  let firstInvalidField = null;

  for (const fieldName of CHECKOUT_FIELD_ORDER) {
    const errorMessage = validateCheckoutField(
      fieldName,
      formValues?.[fieldName] ?? ''
    );
    if (errorMessage) {
      errors[fieldName] = errorMessage;
      if (!firstInvalidField) {
        firstInvalidField = fieldName;
      }
    }
  }

  return {
    errors,
    isValid: firstInvalidField === null,
    firstInvalidField,
  };
}
