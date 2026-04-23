import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/Navbar';
import { Fingerprint, Star, Clock } from 'lucide-react';

export const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="container main-content">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
            Hola, {user?.name.split(' ')[0]} 👋
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Bienvenido al panel de control. Aquí puedes ver la actividad principal.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div className="dashboard-card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: '#e0e7ff', borderRadius: '0.5rem', color: 'var(--primary)' }}>
                <Fingerprint size={24} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Autenticación Restringida</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Acceso seguro garantizado</p>
              </div>
            </div>
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
              Has ingresado con el correo <strong>{user?.email}</strong>. Puedes actualizar tus datos desde la sección de mi perfil.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: '#fef3c7', borderRadius: '0.5rem', color: '#d97706' }}>
                <Star size={24} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Novedades</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Actualizaciones del sistema</p>
              </div>
            </div>
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
              Esta es una aplicación básica creada con React+Vite, implementando rutas protegidas, un hook de contexto y un diseño moderno con utilidades de CSS personalizadas.
            </p>
          </div>
          
          <div className="dashboard-card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '0.75rem', backgroundColor: '#d1fae5', borderRadius: '0.5rem', color: '#059669' }}>
                <Clock size={24} />
              </div>
              <div>
                <h3 className="card-title" style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Sesión Activa</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Estado en tiempo real</p>
              </div>
            </div>
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>
              Tu sesión está activa con tokens locales. Al cerrar sesión o limpiar el navegador, se requerirá ingresar tus credenciales nuevamente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
