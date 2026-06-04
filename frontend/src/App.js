import React, { useEffect, useState } from 'react';
import {
  getStudents,
  addStudent,
  deleteStudent
} from './api/api';

function App() {

  const [students, setStudents] = useState([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const response = await getStudents();
    setStudents(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = {
      name,
      email,
      age
    };

    await addStudent(student);

    setName('');
    setEmail('');
    setAge('');

    loadStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div style={{ padding: '20px' }}>

      <h1>Student Management System</h1>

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

      <hr />

      <h2>Students List</h2>

      <ul>
        {students.map((student) => (
          <li key={student.id}>

            {student.name} |
            {student.email} |
            Age: {student.age}

            <button
              onClick={() => handleDelete(student.id)}
              style={{ marginLeft: '10px' }}
            >
              Delete
            </button>

          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;