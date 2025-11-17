// src/App.jsx
import { useState, useEffect } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import './App.css'; // Asegúrate de tener estilos básicos si lo deseas

function App() {
  // Requisito 2: Inicializar estado buscando en localStorage
  // Si hay notas guardadas, las usamos; si no, iniciamos con un arreglo vacío.
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('myNotes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // Requisito 2: Guardar en localStorage cada vez que cambie el estado "notes"
  useEffect(() => {
    localStorage.setItem('myNotes', JSON.stringify(notes));
  }, [notes]);

  // Función para agregar nota (se pasa al NoteForm)
  // Requisito 4: El listado se actualiza en tiempo real (React lo hace automático al cambiar el estado)
  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  // Función para eliminar nota (se pasa al NoteList)
  const deleteNote = (idToDelete) => {
    const updatedNotes = notes.filter((note) => note.id !== idToDelete);
    setNotes(updatedNotes);
  };

  return (
    <div className="App" style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Gestor de Notas (Parcial 1)</h1>
      
      {/* Componente del Formulario */}
      <NoteForm onAddNote={addNote} />
      
      <hr style={{ margin: '20px 0' }} />
      
      {/* Componente de la Lista */}
      <NoteList notes={notes} onDeleteNote={deleteNote} />
    </div>
  );
}

export default App;