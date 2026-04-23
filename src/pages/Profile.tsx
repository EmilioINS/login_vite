import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import type { User } from '../context/AuthContext';
import { Navbar } from '../components/Navbar';
import { Save, AlertCircle, CheckCircle } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    bio: ''
  });
  
  const [status, setStatus] = useState<{ type: 'error' | 'success', message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        bio: user.bio || ''
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      setStatus({ type: 'error', message: 'El nombre y el correo son obligatorios.' });
      return;
    }

    try {
      setIsSubmitting(true);
      setStatus(null);
      await updateProfile(formData);
      setStatus({ type: 'success', message: 'Perfil actualizado exitosamente.' });
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message || 'Error al actualizar.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="container main-content" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="dashboard-card" style={{ maxWidth: '600px', width: '100%' }}>
          <div className="card-header">
            <h2 className="card-title" style={{ fontSize: '1.5rem' }}>Mi Perfil</h2>
            <p style={{ color: 'var(--text-muted)' }}>Actualiza tu información personal</p>
          </div>

          <form onSubmit={handleSubmit}>
            {status?.type === 'success' && (
              <div className="success-message">
                <CheckCircle size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
                {status.message}
              </div>
            )}
            
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nombre completo</label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                value={formData.name || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                value={formData.email || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="bio">Biografía (Opcional)</label>
              <textarea
                id="bio"
                name="bio"
                className="form-input"
                style={{ resize: 'vertical', minHeight: '100px' }}
                placeholder="Cuéntanos un poco sobre ti..."
                value={formData.bio || ''}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            {status?.type === 'error' && (
              <p className="error-message" style={{ marginBottom: '1.5rem' }}>
                <AlertCircle size={14} />
                {status.message}
              </p>
            )}

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : (
                <>
                  <Save size={18} />
                  Guardar Cambios
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
