import { useNavigate } from 'react-router-dom';

function NoteCard({ note, onDelete }) {
  const navigate = useNavigate();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note._id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div
      onClick={() => navigate(`/notes/${note._id}`)}
      className="bg-[var(--bg-elevated)] backdrop-blur-xl rounded-2xl transition-all duration-300 cursor-pointer border border-[var(--border)] hover:border-[var(--text-muted)] overflow-hidden group hover:-translate-y-1 hover:shadow-[var(--card-shadow)]"
    >
      <div className="p-6">
        <h3 className="text-[1.1rem] font-semibold text-[var(--text-primary)] mb-2 line-clamp-1 tracking-tight">
          {note.title}
        </h3>
        
        <p className="text-[var(--text-secondary)] text-[15px] mb-5 line-clamp-3 leading-relaxed">
          {note.content}
        </p>

        {note.label && (
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full mb-4">
            {note.label}
          </span>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[var(--border)] mt-auto">
          <span className="text-[13px] font-medium text-[var(--text-muted)]">
            {formatDate(note.updatedAt)}
          </span>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/notes/${note._id}`);
              }}
              className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] rounded-xl transition-colors"
              title="Edit"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger)] hover:bg-opacity-10 rounded-xl transition-colors"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;