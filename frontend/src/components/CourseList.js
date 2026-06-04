import React from 'react';

function CourseList({ courses, handleDelete }) {

  return (
    <div>

      <h2>Courses List</h2>

      <ul>

        {courses.map((course) => (

          <li key={course.id}>

            {course.courseName} |
            Lecturer: {course.lecturer}

            <button
              onClick={() => handleDelete(course.id)}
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

export default CourseList;