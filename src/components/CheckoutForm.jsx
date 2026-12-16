import { useState, useRef, useId } from 'react';
import { MapPin, ShieldCheck, AlertCircle } from 'lucide-react';
import {
  INITIAL_CHECKOUT_FORM,
  validateCheckoutField,
  validateCheckoutForm,
} from '../utils/validation';
import '../styles/CheckoutForm.css';

function CheckoutForm({
  formId = 'checkout-form',
  isSubmitting = false,
  isCartEmpty = false,
  onValidSubmit,
}) {
  const [formValues, setFormValues] = useState(INITIAL_CHECKOUT_FORM);
  const [errors, setErrors] = useState({});

  const baseId = useId();
  const fieldRefs = useRef({});

  const setFieldRef = (fieldName) => (element) => {
    fieldRefs.current[fieldName] = element;
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      const nextError = validateCheckoutField(name, value);
      setErrors((prev) => {
        if (!nextError) {
          const updated = { ...prev };
          delete updated[name];
          return updated;
        }
        return {
          ...prev,
          [name]: nextError,
        };
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isSubmitting || isCartEmpty) {
      return;
    }

    const { errors: validationErrors, isValid, firstInvalidField } =
      validateCheckoutForm(formValues);

    if (!isValid) {
      setErrors(validationErrors);
      if (firstInvalidField && fieldRefs.current[firstInvalidField]) {
        fieldRefs.current[firstInvalidField].focus();
      }
      return;
    }

    setErrors({});
    onValidSubmit({
      fullName: formValues.fullName.trim(),
      mobile: formValues.mobile.trim(),
      address: formValues.address.trim(),
      city: formValues.city.trim(),
      state: formValues.state.trim(),
      pincode: formValues.pincode.trim(),
    });
  };

  return (
    <form
      id={formId}
      className="checkout-form-card"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="checkout-card-header">
        <div className="checkout-card-title-row">
          <span className="checkout-card-icon" aria-hidden="true">
            <MapPin size={19} strokeWidth={2} />
          </span>
          <div>
            <h2 className="checkout-card-title">Delivery Information</h2>
            <p className="checkout-card-subtitle">
              Enter where your demonstration order should be delivered.
            </p>
          </div>
        </div>
      </div>

      <div className="checkout-demo-notice" role="note">
        <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />
        <p>
          <strong>Demonstration Checkout:</strong> No real payment will be
          collected, and your delivery details are never stored in browser
          storage.
        </p>
      </div>

      <div className="checkout-fields-grid">
        <div className="form-field form-field--full">
          <label htmlFor={`${baseId}-fullName`} className="form-label">
            Full Name <span className="form-required">*</span>
          </label>
          <input
            ref={setFieldRef('fullName')}
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
            value={formValues.fullName}
            onChange={handleFieldChange}
            placeholder="e.g. Pruthviraj Patil"
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? `${baseId}-fullName-error` : undefined
            }
          />
          {errors.fullName && (
            <p
              id={`${baseId}-fullName-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${baseId}-mobile`} className="form-label">
            Mobile Number <span className="form-required">*</span>
          </label>
          <input
            ref={setFieldRef('mobile')}
            id={`${baseId}-mobile`}
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            className={`form-input ${errors.mobile ? 'is-invalid' : ''}`}
            value={formValues.mobile}
            onChange={handleFieldChange}
            placeholder="10-digit mobile number"
            autoComplete="tel-national"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={
              errors.mobile ? `${baseId}-mobile-error` : undefined
            }
          />
          {errors.mobile && (
            <p
              id={`${baseId}-mobile-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.mobile}</span>
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${baseId}-address`} className="form-label">
            Full Delivery Address <span className="form-required">*</span>
          </label>
          <textarea
            ref={setFieldRef('address')}
            id={`${baseId}-address`}
            name="address"
            rows={3}
            className={`form-input form-textarea ${
              errors.address ? 'is-invalid' : ''
            }`}
            value={formValues.address}
            onChange={handleFieldChange}
            placeholder="House / Flat No., Building, Street, Landmark"
            autoComplete="street-address"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={
              errors.address ? `${baseId}-address-error` : undefined
            }
          />
          {errors.address && (
            <p
              id={`${baseId}-address-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.address}</span>
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${baseId}-city`} className="form-label">
            City <span className="form-required">*</span>
          </label>
          <input
            ref={setFieldRef('city')}
            id={`${baseId}-city`}
            name="city"
            type="text"
            className={`form-input ${errors.city ? 'is-invalid' : ''}`}
            value={formValues.city}
            onChange={handleFieldChange}
            placeholder="e.g. Pune"
            autoComplete="address-level2"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? `${baseId}-city-error` : undefined}
          />
          {errors.city && (
            <p
              id={`${baseId}-city-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.city}</span>
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${baseId}-state`} className="form-label">
            State <span className="form-required">*</span>
          </label>
          <input
            ref={setFieldRef('state')}
            id={`${baseId}-state`}
            name="state"
            type="text"
            className={`form-input ${errors.state ? 'is-invalid' : ''}`}
            value={formValues.state}
            onChange={handleFieldChange}
            placeholder="e.g. Maharashtra"
            autoComplete="address-level1"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.state)}
            aria-describedby={
              errors.state ? `${baseId}-state-error` : undefined
            }
          />
          {errors.state && (
            <p
              id={`${baseId}-state-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.state}</span>
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${baseId}-pincode`} className="form-label">
            Pincode <span className="form-required">*</span>
          </label>
          <input
            ref={setFieldRef('pincode')}
            id={`${baseId}-pincode`}
            name="pincode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            className={`form-input ${errors.pincode ? 'is-invalid' : ''}`}
            value={formValues.pincode}
            onChange={handleFieldChange}
            placeholder="6-digit postal pincode"
            autoComplete="postal-code"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.pincode)}
            aria-describedby={
              errors.pincode ? `${baseId}-pincode-error` : undefined
            }
          />
          {errors.pincode && (
            <p
              id={`${baseId}-pincode-error`}
              className="form-error-msg"
              role="alert"
            >
              <AlertCircle size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>{errors.pincode}</span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

export default CheckoutForm;
