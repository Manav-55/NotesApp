import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

function RegisterPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      await register(formData);
      navigate('/notes');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center p-4">
      <div className="bg-[var(--bg-elevated)] backdrop-blur-3xl border border-[var(--border)] rounded-[2rem] shadow-[var(--card-shadow)] p-8 sm:p-10 w-full max-w-md max-h-[95vh] custom-scrollbar">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[var(--text-primary)] rounded-2xl mx-auto flex items-center justify-center mb-5 shadow-sm">
            <span className="text-2xl text-[var(--bg-primary)]">✎</span>
          </div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2 tracking-tight">
            Create Account
          </h1>
          <p className="text-[var(--text-secondary)] text-[14px]">
            Start organizing your thoughts today
          </p>
        </div>

        {error && (
          <div className="bg-[var(--danger)] bg-opacity-10 border border-[var(--danger)] text-[var(--danger)] px-4 py-3 rounded-xl mb-6 text-sm font-medium shadow-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="johndoe"
            required
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />

          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              fullWidth
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </div>
        </form>

        <p className="text-center text-[var(--text-secondary)] mt-6 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-[var(--text-primary)] hover:text-[var(--accent)] font-semibold transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;