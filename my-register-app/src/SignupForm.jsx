import { useState } from 'react';
import { supabase } from './supabaseClient';
import './SignupForm.css';

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Spain",
  "Italy",
  "Netherlands",
  "Belgium",
  "Switzerland",
  "Austria",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Ireland",
  "Portugal",
  "Poland",
  "Czech Republic",
  "Japan",
  "South Korea",
  "Singapore",
  "New Zealand",
  "India",
  "Brazil",
  "Mexico",
  "Argentina",
  "Other"
];

function SignupForm({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    retypeEmail: '',
    password: '',
    retypePassword: '',
    firstName: '',
    lastName: '',
    country: '',
    receiveJobNotifications: true,
    receiveCareerOpportunities: true
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showRetypePassword, setShowRetypePassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validatePassword = (password) => {
    const errors = [];

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long.');
    }

    if (password.length > 20) {
      errors.push('Password must not be longer than 20 characters.');
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      errors.push('Password must contain at least one upper case and one lower case letter.');
    }

    if (!/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Password must contain at least one number or punctuation character.');
    }

    if (/\s/.test(password)) {
      errors.push('Password must not contain space or unicode characters.');
    }

    return errors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email Address is invalid';
    }

    if (!formData.retypeEmail) {
      newErrors.retypeEmail = 'Retype Email Address is required';
    } else if (formData.email !== formData.retypeEmail) {
      newErrors.retypeEmail = 'Email addresses do not match';
    }

    if (!formData.password) {
      newErrors.password = 'Choose Password is required';
    } else {
      const passwordErrors = validatePassword(formData.password);
      if (passwordErrors.length > 0) {
        newErrors.password = passwordErrors[0];
      }
    }

    if (!formData.retypePassword) {
      newErrors.retypePassword = 'Retype Password is required';
    } else if (formData.password !== formData.retypePassword) {
      newErrors.retypePassword = 'Passwords do not match';
    }

    if (!formData.firstName) {
      newErrors.firstName = 'First Name is required';
    }

    if (!formData.lastName) {
      newErrors.lastName = 'Last Name is required';
    }

    if (!formData.country) {
      newErrors.country = 'Country/Region of Residence is required';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert([{
            id: authData.user.id,
            first_name: formData.firstName,
            last_name: formData.lastName,
            country: formData.country,
            receive_job_notifications: formData.receiveJobNotifications,
            receive_career_opportunities: formData.receiveCareerOpportunities
          }]);

        if (profileError) throw profileError;

        setSuccessMessage('Account created successfully! You can now log in.');
        setFormData({
          email: '',
          retypeEmail: '',
          password: '',
          retypePassword: '',
          firstName: '',
          lastName: '',
          country: '',
          receiveJobNotifications: true,
          receiveCareerOpportunities: true
        });
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const passwordErrors = formData.password ? validatePassword(formData.password) : [];

  return (
    <div className="signup-container">
      <div className="signup-form">
        <h1>Career Opportunities: Create an Account</h1>

        <p className="login-link">
          Already a registered user? <a href="#">Please sign in</a>
        </p>
        <p className="case-sensitive">Login credentials are case-sensitive</p>

        <p className="required-note">*indicates a required field.</p>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errors.submit && (
          <div className="error-message">{errors.submit}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address: *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="retypeEmail">Retype Email Address: *</label>
            <input
              type="email"
              id="retypeEmail"
              name="retypeEmail"
              value={formData.retypeEmail}
              onChange={handleChange}
              className={errors.retypeEmail ? 'error' : ''}
            />
            {errors.retypeEmail && <div className="field-error">{errors.retypeEmail}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Choose Password: *</label>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
              <button
                type="button"
                className="show-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                Show
              </button>
            </div>
            <div className="password-requirements">
              <ul>
                <li className={formData.password.length >= 8 ? 'valid' : ''}>
                  Password must be at least 8 characters long.
                </li>
                <li className={formData.password.length <= 20 ? 'valid' : ''}>
                  Password must not be longer than 20 characters.
                </li>
                <li className={/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) ? 'valid' : ''}>
                  Password must contain at least one upper case and one lower case letter.
                </li>
                <li className={/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password) ? 'valid' : ''}>
                  Password must contain at least one number or punctuation character.
                </li>
                <li className={!/\s/.test(formData.password) || formData.password === '' ? 'valid' : ''}>
                  Password must not contain space or unicode characters.
                </li>
              </ul>
            </div>
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="retypePassword">Retype Password: *</label>
            <div className="password-field">
              <input
                type={showRetypePassword ? 'text' : 'password'}
                id="retypePassword"
                name="retypePassword"
                value={formData.retypePassword}
                onChange={handleChange}
                className={errors.retypePassword ? 'error' : ''}
              />
              <button
                type="button"
                className="show-button"
                onClick={() => setShowRetypePassword(!showRetypePassword)}
              >
                Show
              </button>
            </div>
            {errors.retypePassword && <div className="field-error">{errors.retypePassword}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="firstName">First Name: *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <div className="field-error">{errors.firstName}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name: *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <div className="field-error">{errors.lastName}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="country">Country/Region of Residence: *</label>
            <select
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className={errors.country ? 'error' : ''}
            >
              <option value="">- Select -</option>
              {COUNTRIES.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
            {errors.country && <div className="field-error">{errors.country}</div>}
          </div>

          <div className="form-group notification-group">
            <label>Notification:</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="receiveJobNotifications"
                  checked={formData.receiveJobNotifications}
                  onChange={handleChange}
                />
                Receive new job posting notifications
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="receiveCareerOpportunities"
                  checked={formData.receiveCareerOpportunities}
                  onChange={handleChange}
                />
                Hear more about career opportunities
              </label>
            </div>
          </div>

          <div className="form-group terms-group">
            <label>Terms of Use: *</label>
            <a href="#" className="terms-link">Read and accept the data privacy statement.</a>
          </div>

          <button type="submit" className="create-account-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignupForm;
