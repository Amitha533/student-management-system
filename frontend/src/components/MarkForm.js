import React from 'react';

function MarkForm({
  subject,
  setSubject,
  score,
  setScore,
  handleSubmit
}) {

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
        required
      />

      <br /><br />

      <button type="submit">
        Add Mark
      </button>

    </form>
  );
}

export default MarkForm;