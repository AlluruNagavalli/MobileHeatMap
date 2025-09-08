import React from 'react';

function Greeting({ name, timeOfDay }) {
  return (
    <div>
      {timeOfDay ? `Good ${timeOfDay}, ${name}!` : `Hello, ${name}!`}
    </div>
  );
}

// Usage examples:
export default function App() {
  return (
    <div>
      <h4><Greeting name="Nagavalli" timeOfDay="Morning" /></h4>
      <h4><Greeting name="Yamini" timeOfDay="Afternoon" /></h4>
      <h4><Greeting name="Bhavana" /> {/* No timeOfDay passed */}</h4>
    </div>
  )
}