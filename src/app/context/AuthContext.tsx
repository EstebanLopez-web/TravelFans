import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  secret: string | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [secret, setSecret] = useState<string | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem('travelfans_auth');
    const savedSecret = localStorage.getItem('travelfans_auth_secret');
    if (auth === 'true' && savedSecret) {
      setIsAuthenticated(true);
      setSecret(savedSecret);
    }
  }, []);

  const login = (username: string, password: string) => {
    // Credenciales por defecto - en producción esto debería ser más seguro.
    // Esta misma contraseña se usa como llave para guardar en el servidor,
    // así que debe coincidir con ADMIN_API_SECRET configurado en Vercel.
    if (username === 'admin' && password === 'travelfans2024') {
      setIsAuthenticated(true);
      setSecret(password);
      localStorage.setItem('travelfans_auth', 'true');
      localStorage.setItem('travelfans_auth_secret', password);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setSecret(null);
    localStorage.removeItem('travelfans_auth');
    localStorage.removeItem('travelfans_auth_secret');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, secret, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}