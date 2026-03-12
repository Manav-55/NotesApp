import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createNote, updateNote, getNotes, deleteNote } from '../services/api';
import Navbar from '../components/common/Navbar';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

function NoteEditorPage() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    label: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetchingNote, setFetchingNote] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      fetchNote();
    }
  }, [id]);

  const fetchNote = async () => {
    setFetchingNote(true);
    try {
      const response = await getNotes();
      const note = response.data.notes.find(n => n._id === id);
      
      if (note) {
        setFormData({
          title: note.title,
          content: note.content,
          label: note.label || ''
        });
      } else {
        setError('Note not found');
      }
    } catch (err) {
      setError('Failed to load note');
      console.log(err)
    } finally {
      setFetchingNote(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditing) {
        await updateNote(id, formData);
      } else {
        await createNote(formData);
      }
      navigate('/notes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save note');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await deleteNote(id);
      navigate('/notes');
    } catch (err) {
      alert('Failed to delete note');
      console.log(err)
    }
  };

  if (fetchingNote) {
    return <Loader fullScreen />;
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />
      
      <div className="flex-1 flex flex-col max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6 mt-4">
        <button
          onClick={() => navigate('/notes')}
          className="flex items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] mb-4 transition-colors group w-max shrink-0"
        >
          <span className="mr-2 transition-transform group-hover:-translate-x-1">←</span>
          Back to Notes
        </button>

        <div className="flex-1 flex flex-col bg-[var(--bg-elevated)] backdrop-blur-3xl border border-[var(--border)] rounded-3xl shadow-[var(--card-shadow)] p-6 sm:p-8 overflow-hidden">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4 tracking-tight shrink-0">
            {isEditing ? 'Edit Note' : 'Create New Note'}
          </h1>

          {error && (
            <div className="bg-[var(--danger)] bg-opacity-10 border border-[var(--danger)] text-[var(--danger)] px-4 py-3 rounded-xl mb-4 shadow-sm shrink-0">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
            <div className="flex flex-col gap-4 flex-1 overflow-hidden">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Note Title..."
                className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent)] text-[var(--text-primary)] text-xl font-semibold px-2 py-3 outline-none transition-colors placeholder:text-[var(--text-muted)] shrink-0"
                required
              />

              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Start writing your thoughts here..."
                className="w-full bg-transparent border border-transparent focus:border-[var(--border)] rounded-xl text-[var(--text-primary)] px-2 py-3 outline-none resize-none flex-1 min-h-0 placeholder:text-[var(--text-muted)] transition-colors custom-scrollbar"
                required
              />

              <input
                type="text"
                name="label"
                value={formData.label}
                onChange={handleChange}
                placeholder="Label (optional) e.g., work, personal"
                className="w-full bg-transparent border-b border-[var(--border)] focus:border-[var(--accent)] text-[var(--text-secondary)] text-sm px-2 py-3 outline-none transition-colors placeholder:text-[var(--text-muted)] shrink-0"
              />
            </div>

            <div className="flex gap-3 flex-wrap pt-4 border-t border-[var(--border)] mt-4 shrink-0">
              <Button
                type="submit"
                disabled={loading}
              >
                {loading ? 'Saving...' : (isEditing ? 'Update Note' : 'Create Note')}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/notes')}
              >
                Cancel
              </Button>

              {isEditing && (
                <div className="ml-auto">
                  <Button
                    type="button"
                    variant="danger"
                    onClick={handleDelete}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NoteEditorPage;