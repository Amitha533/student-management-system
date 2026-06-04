import React from 'react';

function MarkList({ marks, handleDelete }) {

  return (
    <div>

      <h2>Marks List</h2>

      <ul>

        {marks.map((mark) => (

          <li key={mark.id}>

            {mark.subject} |
            Score: {mark.score}

            <button
              onClick={() => handleDelete(mark.id)}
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

export default MarkList;