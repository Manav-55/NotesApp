import NoteCard from './NoteCard';

function NoteGrid({ notes, onDelete }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map(note => (
        <NoteCard 
          key={note._id} 
          note={note} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}

export default NoteGrid;