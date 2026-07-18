export interface User {
  email: string;
  name: string;
  role: string;
}

const TOKEN_KEY = 'revotek_admin_token';
const USER_KEY = 'revotek_admin_user';

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    // Simular atraso na rede
    await new Promise(resolve => setTimeout(resolve, 800));

    // Credenciais administrativas fixadas para o template
    if (email === 'admin@meirycakes.com.br' && password === 'admin123') {
      const user: User = {
        email,
        name: 'Administradora Meire',
        role: 'admin'
      };
      
      localStorage.setItem(TOKEN_KEY, 'mock-jwt-token-xyz-123');
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return user;
    }

    throw new Error('E-mail ou senha incorretos.');
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }
};
export default authService;
