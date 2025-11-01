import React, { useState } from 'react';
import './Registration.css';

function Registration() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    
    if (firstName.length < 6) {
      alert('First name must be at least 6 characters');
      return;
    }
    
    if (lastName === '') {
      alert('Last name cannot be empty');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      alert('Please enter valid email');
      return;
    }
    
    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }
    
    if (mobile.length !== 10) {
      alert('Mobile number must be 10 digits');
      return;
    }
    
    if (address === '') {
      alert('Address cannot be empty');
      return;
    }
    
    alert('Registration Successful!');
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Mobile:', mobile);
    console.log('Address:', address);
  }

  return (
    <div className="container">
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-box">
          <label>First Name:</label>
          <input 
            type="text" 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className="input-box">
          <label>Last Name:</label>
          <input 
            type="text" 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="input-box">
          <label>Email:</label>
          <input 
            type="text" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-box">
          <label>Password:</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-box">
          <label>Mobile Number:</label>
          <input 
            type="text" 
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        <div className="input-box">
          <label>Address:</label>
          <textarea 
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Registration;