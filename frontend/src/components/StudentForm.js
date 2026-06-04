import React from 'react';

function StudentForm({
  name,
  setName,
  email,
  setEmail,
  age,
  setAge,
  handleSubmit
}) {

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="email"
        placeholder="Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="number"
        placeholder="Student Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">
        Add Student
      </button>

    </form>
  );
}

export default StudentForm;