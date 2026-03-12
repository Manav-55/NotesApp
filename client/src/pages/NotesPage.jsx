import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNotes, deleteNote } from '../services/api';
import Navbar from '../components/common/Navbar';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import NoteGrid from '../components/notes/NoteGrid';
import EmptyState from '../components/notes/EmptyState';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await getNotes();
      setNotes(response.data.notes);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch notes');
      if (err.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (noteId) => {
    try {
      await deleteNote(noteId);
      setNotes(notes.filter(note => note._id !== noteId));
    } catch (err) {
      alert('Failed to delete note');
      console.log(err);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">All Notes</h2>
            <p className="text-[var(--text-secondary)] mt-1 text-sm font-medium">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </p>
          </div>
          
          <Button onClick={() => navigate('/notes/new')}>
            <span className="text-xl mr-2 leading-none">+</span>
            New Note
          </Button>
        </div>

        {error && (
          <div className="bg-[var(--danger)] bg-opacity-10 border border-[var(--danger)] text-[var(--danger)] px-4 py-3 rounded-xl mb-6 shadow-sm">
            {error}
          </div>
        )}

        {notes.length === 0 ? (
          <EmptyState />
        ) : (
          <NoteGrid notes={notes} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

export default NotesPage;