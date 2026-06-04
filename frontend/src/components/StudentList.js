import React from 'react';

function StudentList({ students, handleDelete }) {

  return (
    <div>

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

export default StudentList;