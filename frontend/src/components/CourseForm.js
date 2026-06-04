import React from 'react';

function CourseForm({
  courseName,
  setCourseName,
  lecturer,
  setLecturer,
  handleSubmit
}) {

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="text"
        placeholder="Lecturer Name"
        value={lecturer}
        onChange={(e) => setLecturer(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">
        Add Course
      </button>

    </form>
  );
}

export default CourseForm;