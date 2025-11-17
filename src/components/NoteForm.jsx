// src/components/NoteForm.jsx
import { useState } from 'react';

// Este componente recibe una función "onAddNote" como prop desde el padre (App)
function NoteForm({ onAddNote }) {
  // Requisito 1: Inputs vinculados al estado (useState)
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Requisito 1: Validación mínima (no permitir vacíos)
    if (!title.trim() || !content.trim()) {
      alert('Por favor, completa tanto el título como el contenido.');
      return;
    }

    // Creamos el objeto de la nota
    // Requisito 1: El estatus inicia por defecto en 'pendiente'
    const newNote = {
      id: Date.now(), // Usamos la fecha como ID único simple
      title: title,
      content: content,
      status: 'pendiente' 
    };

    // Enviamos la nota al componente padre
    onAddNote(newNote);

    // Requisito 3: Limpiar el formulario automáticamente
    setTitle('');
    setContent('');
  };

  return (
    <div className="note-form-container">
      <h2>Agregar Nueva Nota</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Título:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ej: Estudiar React"
            style={{ display: 'block', width: '100%', padding: '8px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Contenido:</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Detalles de la nota..."
            style={{ display: 'block', width: '100%', padding: '8px' }}
          />
        </div>

        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Guardar Nota
        </button>
      </form>
    </div>
  );
}

export default NoteForm;