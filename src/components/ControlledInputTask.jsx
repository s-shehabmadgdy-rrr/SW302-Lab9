import React, { useState } from 'react';

function ControlledInputTask() {
  const [username, setUsername] = useState('');

  return (
    <div>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <p>Current value: {username}</p>
    </div>
  );
}

export default ControlledInputTask;
