import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';

function EmptyState() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24 sm:py-32 px-4">
      <div className="bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border)] rounded-3xl p-6 mb-8 text-5xl shadow-sm text-[var(--text-muted)] flex items-center justify-center w-24 h-24">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-12 h-12">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      
      <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-3 tracking-tight">
        No notes yet
      </h3>
      
      <p className="text-[var(--text-secondary)] mb-8 text-center max-w-sm text-[15px] leading-relaxed">
        Get started by creating your first note. Your ideas deserve a beautiful home!
      </p>
      
      <Button onClick={() => navigate('/notes/new')}>
        Create Your First Note
      </Button>
    </div>
  );
}

export default EmptyState;