import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, AlertTriangle, KeyRound } from 'lucide-react';
import { authService } from '../../services/authService';
import { storeConfig } from '../../config/storeConfig';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Redireciona para o painel se já estiver logado
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    setIsLoading(true);

    try {
      await authService.login(email, password);
      // Pega a rota anterior (caso tenha sido redirecionado) ou vai para o dashboard
      const from = (location.state as any)?.from?.pathname || '/admin/dashboard';
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.message || 'Falha na autenticação. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-secondary via-brand-bg to-brand-primary-light/40 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-primary-light/25 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-md w-full bg-white rounded-[2.5rem] border border-brand-primary-light shadow-2xl p-8 sm:p-10 relative overflow-hidden">
        
        {/* Decorative circle */}
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-brand-primary-light/40 rounded-full blur-xl" />
        
        {/* Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <span className="text-4xl mb-3">🧁</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-secondary">
            {storeConfig.name}
          </h2>
          <p className="text-xs text-brand-secondary/60 font-medium tracking-wide uppercase mt-1">
            Painel Administrativo
          </p>
        </div>

        {/* Info banner for mock user */}
        <div className="mb-6 bg-brand-primary-light/50 p-4 rounded-2xl border border-brand-primary/20 text-xxs text-brand-secondary/85 text-left flex gap-2.5">
          <KeyRound className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Acesso de Teste:</p>
            <p className="mt-0.5 font-mono">E-mail: admin@meirycakes.com.br</p>
            <p className="font-mono">Senha: admin123</p>
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 bg-red-50 p-4 rounded-2xl border border-red-200 text-xs text-red-700 text-left flex items-start gap-2">
            <AlertTriangle className="w-4.5 h-4.5 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-5 text-left">
          <div className="relative">
            <Input
              label="E-mail"
              placeholder="admin@exemplo.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="pl-10"
            />
            <Mail className="absolute left-3.5 bottom-3.5 w-4 h-4 text-brand-secondary/40" />
          </div>

          <div className="relative">
            <Input
              label="Senha"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="pl-10"
            />
            <Lock className="absolute left-3.5 bottom-3.5 w-4 h-4 text-brand-secondary/40" />
          </div>

          <Button
            variant="secondary"
            type="submit"
            className="w-full py-4 mt-2"
            isLoading={isLoading}
          >
            Entrar no Painel
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-brand-secondary/5 text-xxs text-brand-secondary/45">
          <span>REVOTEK Store Template Admin</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
