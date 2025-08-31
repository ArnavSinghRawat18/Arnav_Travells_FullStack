import React from 'react';

export const Test = () => {
  const handleClick = () => {
    console.log('Test button clicked!');
    alert('Test button works!');
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Test Page</h1>
      <button onClick={handleClick} style={{ padding: '1rem 2rem', fontSize: '16px' }}>
        Click Me to Test
      </button>
      <p>If you can see this and the button works, React is functioning properly.</p>
    </div>
  );
};
