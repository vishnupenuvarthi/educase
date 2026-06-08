import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Radio from '../components/Radio';
import Button from '../components/Button';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes'
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full Name is required';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.email) newErrors.email = 'Email address is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    navigate('/settings', { state: { name: formData.fullName, email: formData.email } });
  };

  return (
    <div className="page-container register-page fade-in">
      <h1>Create your<br/>PopX account</h1>
      
      <form onSubmit={handleSubmit} className="register-form">
        <Input label="Full Name" name="fullName" placeholder="Marry Doe" value={formData.fullName} onChange={handleChange} required error={errors.fullName} />
        <Input label="Phone number" name="phone" placeholder="Marry Doe" value={formData.phone} onChange={handleChange} required error={errors.phone} />
        <Input label="Email address" name="email" type="email" placeholder="Marry Doe" value={formData.email} onChange={handleChange} required error={errors.email} />
        <Input label="Password" name="password" type="password" placeholder="Marry Doe" value={formData.password} onChange={handleChange} required error={errors.password} />
        <Input label="Company name" name="company" placeholder="Marry Doe" value={formData.company} onChange={handleChange} />
        
        <div className="radio-group-container">
          <label className="radio-group-label">Are you an Agency?<span className="required">*</span></label>
          <div className="radio-group">
            <Radio label="Yes" name="isAgency" value="yes" checked={formData.isAgency === 'yes'} onChange={handleChange} />
            <Radio label="No" name="isAgency" value="no" checked={formData.isAgency === 'no'} onChange={handleChange} />
          </div>
        </div>

        <div className="mt-auto">
          <Button fullWidth variant="primary" type="submit">
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Register;
