import React, { useState } from 'react';

function UserCardTask() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [show, setShow] = useState(false);

  return (
    <div>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(event) => setAge(event.target.value)}
      />
      <button onClick={() => setShow(!show)}>Toggle Info</button>
      {show && <p>{name} is {age} years old.</p>}
    </div>
  );
}

export default UserCardTask;
