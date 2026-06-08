import React from 'react';
import './Radio.css';

const Radio = ({ label, name, value, checked, onChange }) => {
  return (
    <label className="radio-container">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="radio-input"
      />
      <span className="radio-custom"></span>
      <span className="radio-label">{label}</span>
    </label>
  );
};

export default Radio;
