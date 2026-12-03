import React from 'react';

function CounterButton({ increase }) {
  return <button onClick={increase}>Increase Count</button>;
}

export default CounterButton;
