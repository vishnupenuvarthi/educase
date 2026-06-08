import React from 'react';
import './Input.css';

const Input = ({ label, type = 'text', placeholder, value, onChange, required = false, name, error }) => {
  return (
    <div className={`input-group ${error ? 'has-error' : ''}`}>
      <div className="input-label-container">
        <label className="input-label" htmlFor={name}>
          {label}
          {required && <span className="required">*</span>}
        </label>
      </div>
      <input
        id={name}
        name={name}
        type={type}
        className="input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Input;
