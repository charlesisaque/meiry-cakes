import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/client/Home';
import Products from './pages/client/Products';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductsManagement from './pages/admin/ProductsManagement';
import StockManagement from './pages/admin/StockManagement';
import OrdersManagement from './pages/admin/OrdersManagement';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Rota do Cliente Pública */}
          <Route path="/" element={<ClientLayout />}>
            <Route index element={<Home />} />
            <Route path="produtos" element={<Products />} />
          </Route>

          {/* Rota de Login Admin */}
          <Route path="/admin/login" element={<Login />} />

          {/* Rotas Administrativas Privadas */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* Redirecionamento padrão de /admin para /admin/dashboard */}
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="produtos" element={<ProductsManagement />} />
            <Route path="estoque" element={<StockManagement />} />
            <Route path="pedidos" element={<OrdersManagement />} />
          </Route>

          {/* Fallback para home em caso de rota inválida */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
