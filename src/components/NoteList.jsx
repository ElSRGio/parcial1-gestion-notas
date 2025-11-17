// src/components/NoteList.jsx
import React from 'react';

// Recibe la lista de notas y la función para eliminar
function NoteList({ notes, onDeleteNote }) {
  
  return (
    <div className="note-list-container">
      <h2>Mis Notas</h2>
      {notes.length === 0 ? (
        <p>No hay notas guardadas. ¡Agrega una!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {/* Mapeamos el arreglo de notas para renderizar cada una */}
          {notes.map((note) => (
            <li 
              key={note.id} 
              style={{ 
                border: '1px solid #ccc', 
                margin: '10px 0', 
                padding: '10px',
                borderRadius: '5px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <p><strong>Estatus:</strong> {note.status}</p>
              
              {/* Requisito 5: Botón para eliminar nota individual */}
              <button 
                onClick={() => onDeleteNote(note.id)}
                style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NoteList;