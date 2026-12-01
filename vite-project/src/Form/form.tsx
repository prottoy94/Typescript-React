import { useState, type ChangeEvent, type FormEvent } from 'react';
import './form.css';

// All the values the form collects.
type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: string;
  phone: string;
  gender: string;
  country: string;
  agreeToTerms: boolean;
};

// Error messages are optional because only invalid fields need one.
type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  age?: string;
  phone?: string;
  gender?: string;
  country?: string;
  agreeToTerms?: string;
};

const emptyForm: FormData = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  phone: '',
  gender: '',
  country: '',
  agreeToTerms: false,
};

// Checks every field and returns the error messages.
// If the returned object is empty, the form is valid.
function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (data.name.trim().length < 3)
  {
    errors.name = 'Name must be at least 3 characters.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
 {
    errors.email = 'Please enter a valid email address.';
  }

  if (data.password.length < 8)
  {
    errors.password = 'Password must be at least 8 characters.';
  } 
  else if (!/[A-Z]/.test(data.password) || !/[0-9]/.test(data.password)) 
  {
    errors.password = 'Password must contain an uppercase letter and a number.';
  }

  if (data.confirmPassword !== data.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  const age = Number(data.age);
  if (!data.age || !Number.isInteger(age) || age < 13 || age > 120) {
    errors.age = 'Age must be a whole number between 13 and 120.';
  }

  if (!/^(?:01[3-9]\d{8}|\+8801[3-9]\d{8})$/.test(data.phone.trim())) {
    errors.phone = 'Enter a valid Bangladesh mobile number (01XXXXXXXXX or +8801XXXXXXXXX).';
  }

  if (!data.gender) {
    errors.gender = 'Please select a gender.';
  }

  if (!data.country) {
    errors.country = 'Please select a country.';
  }

  if (!data.agreeToTerms) {
    errors.agreeToTerms = 'You must agree to the terms.';
  }

  return errors;
}

function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');

  // Saves the new value AND checks that field right away (live validation while typing).
  function updateField(field: keyof FormData, value: string | boolean) {
    const newData = { ...formData, [field]: value };
    setFormData(newData);

    const newErrors = validate(newData);
    setErrors((current) => ({ ...current, [field]: newErrors[field] }));
  }

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('name', event.target.value);
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('email', event.target.value);
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('password', event.target.value);
  }

  function handleConfirmPasswordChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('confirmPassword', event.target.value);
  }

  function handleAgeChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('age', event.target.value);
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('phone', event.target.value);
  }

  function handleMaleChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('gender', event.target.value);
  }

  function handleFemaleChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('gender', event.target.value);
  }

  function handleOtherChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('gender', event.target.value);
  }

  function handleCountryChange(event: ChangeEvent<HTMLSelectElement>) {
    updateField('country', event.target.value);
  }

  function handleAgreeToTermsChange(event: ChangeEvent<HTMLInputElement>) {
    updateField('agreeToTerms', event.target.checked);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setMessage('');
      return; // there are errors, so do not save
    }

    // The password is NOT sent to the file. Saving passwords as plain text is unsafe.
    const { password, confirmPassword, ...dataToSave } = formData;

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave),
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      setMessage('Registration successful! Your information was saved.');
      setFormData(emptyForm);
    } catch {
      setMessage('Could not save. Make sure the dev server is running (npm run dev).');
    }
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit} noValidate>
      <h2>Registration Form</h2>

      <label>
        Name
        <input name="name" value={formData.name} onChange={handleNameChange} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}

      <label>
        Email
        <input type="email" name="email" value={formData.email} onChange={handleEmailChange} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}

      <label>
        Password
        <input type="password" name="password" value={formData.password} onChange={handlePasswordChange} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}

      <label>
        Confirm Password
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleConfirmPasswordChange}
        />
      </label>
      {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

      <label>
        Age
        <input type="number" name="age" value={formData.age} onChange={handleAgeChange} />
      </label>
      {errors.age && <p className="error">{errors.age}</p>}

      <label>
        Phone
        <input type="tel" name="phone" value={formData.phone} onChange={handlePhoneChange} />
      </label>
      {errors.phone && <p className="error">{errors.phone}</p>}

      <div className="radio-group">
        Gender
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === 'Male'}
            onChange={handleMaleChange}
          />
          Male
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === 'Female'}
            onChange={handleFemaleChange}
          />
          Female
        </label>
        <label>
          <input
            type="radio"
            name="gender"
            value="Other"
            checked={formData.gender === 'Other'}
            onChange={handleOtherChange}
          />
          Other
        </label>
      </div>
      {errors.gender && <p className="error">{errors.gender}</p>}

      <label>
        Country
        <select name="country" value={formData.country} onChange={handleCountryChange}>
          <option value="">Select a country</option>
          <option value="Bangladesh">Bangladesh</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
          <option value="Other">Other</option>
        </select>
      </label>
      {errors.country && <p className="error">{errors.country}</p>}

      <label className="checkbox">
        <input
          type="checkbox"
          name="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleAgreeToTermsChange}
        />
        I agree to the terms and conditions
      </label>
      {errors.agreeToTerms && <p className="error">{errors.agreeToTerms}</p>}

      <button type="submit" className="button">Register</button>

      {message && <p className="form-message">{message}</p>}
    </form>
  );
}

export default RegistrationForm;
