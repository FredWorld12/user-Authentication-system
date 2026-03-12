import { useState } from 'react';
import { supabase } from './supabaseClient';
import './Auth.css';

function Register({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    confirmEmail: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const fields = [
    { name: 'firstName', label: 'First Name', required: true, type: 'text' },
    { name: 'lastName', label: 'Last Name', required: true, type: 'text' },
    { name: 'email', label: 'Email Address', required: true, type: 'email', validate: (val) => !/^\S+@\S+\.\S+$/.test(val) ? 'Email is invalid' : '' },
    { name: 'confirmEmail', label: 'Confirm Email', required: true, type: 'email', validate: (val) => val !== formData.email ? 'Emails do not match' : '' },
    { name: 'password', label: 'Password', required: true, type: 'password', validate: (val) => val.length < 8 ? 'Password must be at least 8 characters' : '' },
    { name: 'confirmPassword', label: 'Confirm Password', required: true, type: 'password', validate: (val) => val !== formData.password ? 'Passwords do not match' : '' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    fields.forEach(({ name, required, validate }) => {
      const value = formData[name];
      if (required && !value.trim()) {
        newErrors[name] = `${fields.find(f => f.name === name).label} is required`;
      } else if (validate && validate(value)) {
        newErrors[name] = validate(value);
      }
    });
    return newErrors;
  };

  const handleRegister = async (e) => {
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
            country: 'Not specified',
            receive_job_notifications: false,
            receive_career_opportunities: false
          }]);

        if (profileError) throw profileError;

        setSuccessMessage('Registration successful! You can now log in.');
        setFormData({
          email: '', confirmEmail: '', password: '', confirmPassword: '', firstName: '', lastName: ''
        });
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Create Account</h1>
        <p className="login-link">
          Already have an account? <button type="button" className="signup-link" onClick={onSwitchToLogin}>Sign In</button>
        </p>

        {errors.submit && <div className="error-message">{errors.submit}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}

        <form onSubmit={handleRegister} className="register-form">
          {fields.map(({ name, label, type }) => (
            <div key={name} className="form-group">
              <input
                type={type}
                name={name}
                placeholder={label}
                value={formData[name]}
                onChange={handleChange}
                className={errors[name] ? 'error' : ''}
              />
              {errors[name] && <div className="field-error">{errors[name]}</div>}
            </div>
          ))}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
