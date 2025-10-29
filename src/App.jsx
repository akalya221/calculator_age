import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const calculateToAge = (e) => {
    e.preventDefault();
    if (!name || !dob) {
      setMessage("Please enter both name and date of birth.");
      setAge("");
      return;
    }
    const birthDate = new Date(dob);
    if (isNaN(birthDate.getTime())) {
      setMessage("Please enter a valid date of birth (YYYY-MM-DD).");
      setAge("");
      return;
    }
    const calculatedAge = calculateAge(dob);
    setAge(calculatedAge);
    
  };

  return (
    <>
      <h1>Age Calculator</h1>
      <form onSubmit={calculateToAge}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="date"
          placeholder="Date of Birth"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <button type="submit">Calculate Age</button>
      </form>
      {message && <p>{message}</p>}
      {age && <p>Your age is: {age}</p>}
    </>
  );
}

export default App;
