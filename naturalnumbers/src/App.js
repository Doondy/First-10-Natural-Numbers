import React from 'react';

function App() {
  // Generate an array of the first 10 natural numbers
  const naturalNumbers = Array.from({ length: 10 }, (_, index) => index + 1);

  return (
    <div className="App">
      <h1>First 10 Natural Numbers</h1>
      <ul>
        {naturalNumbers.map((number, index) => (
          <li key={index}>{number}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
