import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  ArrowRight,
  Clock
} from 'lucide-react';
import { productService, type Product } from '../../services/productService';
import { orderService, type Order } from '../../services/orderService';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const prodData = await productService.getProducts();
        const ordData = await orderService.getOrders();
        setProducts(prodData);
        setOrders(ordData);
      } catch (err) {
        console.error('Erro ao carregar dados do dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-secondary border-t-transparent" />
        <p className="text-sm text-brand-secondary/60 mt-4 font-semibold">Carregando painel...</p>
      </div>
    );
  }

  // Estatísticas
  const totalRevenue = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const preparingOrders = orders.filter(o => o.status === 'preparing').length;
  
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= p.minStockAlert).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const recentOrders = orders.slice(0, 5); // Últimos 5 pedidos

  // Distribuição de status dos pedidos para gráfico CSS
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const maxStatusCount = Math.max(...Object.values(statusCounts), 1);

  const statusLabels: Record<Order['status'], { label: string; color: string }> = {
    pending: { label: 'Pendentes', color: 'bg-yellow-500' },
    preparing: { label: 'Em Preparo', color: 'bg-blue-500' },
    ready: { label: 'Prontos', color: 'bg-green-500' },
    delivered: { label: 'Entregues', color: 'bg-emerald-600' },
    cancelled: { label: 'Cancelados', color: 'bg-red-500' }
  };

  return (
    <div className="space-y-8 text-left">
      {/* Title Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-secondary">Visão Geral</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Estatísticas, controle de vendas, estoque e monitoramento de pedidos.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Faturamento */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Faturamento (Ativo)</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">R$ {totalRevenue.toFixed(2)}</h3>
            <p className="text-xxs text-green-600 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Simulado com vendas</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Pedidos */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Total de Pedidos</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{orders.length}</h3>
            <p className="text-xxs text-brand-secondary/60">
              {pendingOrders} pendentes / {preparingOrders} em preparo
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brand-primary-light text-brand-primary-hover flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        {/* Produtos */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Produtos Ativos</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{products.length}</h3>
            <p className="text-xxs text-slate-500">
              Disponíveis no catálogo
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        {/* Alertas de Estoque */}
        <div className={`bg-white p-6 rounded-2xl border shadow-xs flex items-center justify-between transition-colors
          ${lowStockCount + outOfStockCount > 0 ? 'border-red-100' : 'border-slate-100'}`}
        >
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Alertas de Inventário</span>
            <h3 className={`text-xl sm:text-2xl font-bold ${lowStockCount + outOfStockCount > 0 ? 'text-red-600' : 'text-slate-800'}`}>
              {lowStockCount + outOfStockCount}
            </h3>
            <p className="text-xxs text-red-500 font-medium">
              {outOfStockCount} esgotados / {lowStockCount} críticos
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center
            ${lowStockCount + outOfStockCount > 0 ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Sections (Chart + Recent Orders) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Recent Orders */}
        <div className="lg:col-span-8 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-brand-secondary">Últimas Encomendas</h3>
                <p className="text-xxs text-slate-500 mt-0.5">Histórico recente de pedidos recebidos via WhatsApp.</p>
              </div>
              <Button
                variant="text"
                className="flex items-center gap-1 text-xs"
                onClick={() => navigate('/admin/pedidos')}
              >
                <span>Ver Todos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {recentOrders.length === 0 ? (
              <p className="text-sm text-slate-400 py-10 text-center">Nenhum pedido cadastrado ainda.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-xxs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="pb-3">Cód</th>
                      <th className="pb-3">Cliente</th>
                      <th className="pb-3">Data</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-xs">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 font-mono font-bold text-slate-400">{order.id}</td>
                        <td className="py-4">
                          <p className="font-semibold text-slate-800">{order.customerName}</p>
                          <p className="text-[10px] text-slate-400">{order.customerPhone}</p>
                        </td>
                        <td className="py-4 text-slate-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                          </span>
                        </td>
                        <td className="py-4">
                          <Badge
                            variant={
                              order.status === 'delivered' ? 'success' :
                              order.status === 'preparing' ? 'info' :
                              order.status === 'ready' ? 'accent' :
                              order.status === 'cancelled' ? 'danger' : 'warning'
                            }
                          >
                            {order.status === 'delivered' ? 'Entregue' :
                             order.status === 'preparing' ? 'Preparo' :
                             order.status === 'ready' ? 'Pronto' :
                             order.status === 'cancelled' ? 'Cancelado' : 'Pendente'}
                          </Badge>
                        </td>
                        <td className="py-4 text-right font-bold text-slate-700">R$ {order.totalAmount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Simple Stats Chart & Action shortcuts */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          {/* Chart block */}
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-xs flex-grow">
            <h3 className="font-serif font-bold text-lg text-brand-secondary mb-6">Status dos Pedidos</h3>
            
            <div className="space-y-4">
              {(Object.keys(statusLabels) as Order['status'][]).map((status) => {
                const count = statusCounts[status] || 0;
                const percent = (count / maxStatusCount) * 100;
                return (
                  <div key={status} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>{statusLabels[status].label}</span>
                      <span>{count}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${statusLabels[status].color}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action links */}
          <div className="bg-brand-secondary text-white p-6 rounded-[2rem] shadow-lg flex flex-col justify-between gap-4">
            <div>
              <h4 className="font-serif font-bold text-lg text-brand-primary">Gerenciar Loja</h4>
              <p className="text-xxs text-white/65 mt-1 leading-relaxed">
                Precisa atualizar os bolos disponíveis ou ajustar o estoque da cozinha? Escolha um atalho rápido abaixo:
              </p>
            </div>
            
            <div className="space-y-2 mt-2">
              <Button
                variant="primary"
                size="sm"
                className="w-full text-xs font-bold"
                onClick={() => navigate('/admin/produtos')}
              >
                Cadastrar Novo Bolo
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs text-white border-white/20 hover:bg-white/10"
                onClick={() => navigate('/admin/estoque')}
              >
                Checar Ingredientes / Estoque
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
