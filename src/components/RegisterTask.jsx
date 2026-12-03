import React, { useState } from 'react';

function RegisterTask() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.includes('@')) {
      setMessage('Invalid email format');
    } else if (password.length < 6) {
      setMessage('Password must be at least 6 characters');
    } else {
      setMessage('Registration successful!');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit">Register</button>
      <p>{message}</p>
    </form>
  );
}

export default RegisterTask;
