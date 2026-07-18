import React, { useState, useEffect } from 'react';
import { Search, Phone, Eye, RefreshCw } from 'lucide-react';
import { orderService, type Order } from '../../services/orderService';
import { Badge } from '../../components/ui/Badge';

export const OrdersManagement: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: Order['status']) => {
    try {
      const updated = await orderService.updateOrderStatus(id, status);
      // Atualiza o estado local
      setOrders(prev => prev.map(o => o.id === id ? updated : o));
      if (selectedOrder && selectedOrder.id === id) {
        setSelectedOrder(updated);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleContactCustomer = (order: Order) => {
    let message = '';
    const name = order.customerName.split(' ')[0];
    
    switch (order.status) {
      case 'pending':
        message = `Olá ${name}! Recebemos o seu pedido nº ${order.id} em nosso sistema e já estamos processando. Em breve daremos início ao preparo! 🧁`;
        break;
      case 'preparing':
        message = `Olá ${name}! Passando para avisar que o seu pedido nº ${order.id} já está em preparo com muito carinho! 👩‍🍳`;
        break;
      case 'ready':
        message = `Olá ${name}! Boas notícias! Seu pedido nº ${order.id} está PRONTINHO para ser retirado ou entregue! 🎈`;
        break;
      case 'delivered':
        message = `Olá ${name}! Seu pedido nº ${order.id} foi entregue. Esperamos que goste e saboreie com carinho! Muito obrigado pela preferência! ❤️`;
        break;
      default:
        message = `Olá ${name}! Sobre seu pedido nº ${order.id}: `;
        break;
    }

    const cleanPhone = order.customerPhone.replace(/\D/g, '');
    const finalPhone = cleanPhone.startsWith('55') ? cleanPhone : `55${cleanPhone}`;
    const url = `https://api.whatsapp.com/send?phone=${finalPhone}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          order.customerPhone.includes(searchTerm) ||
                          order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'todos' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusOptions: { value: Order['status'] | 'todos'; label: string }[] = [
    { value: 'todos', label: 'Todos os Status' },
    { value: 'pending', label: 'Pendente' },
    { value: 'preparing', label: 'Em Preparo' },
    { value: 'ready', label: 'Pronto' },
    { value: 'delivered', label: 'Entregue' },
    { value: 'cancelled', label: 'Cancelado' }
  ];

  return (
    <div className="space-y-8 text-left">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-secondary">Controle de Pedidos</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Acompanhe as encomendas dos clientes e mude os status das produções.</p>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Buscar por cliente, fone ou código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-xs bg-slate-50/50"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
        </div>

        {/* Filter status */}
        <div className="flex gap-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-56 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary bg-white text-xs"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          
          <button
            onClick={loadOrders}
            className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 cursor-pointer"
            title="Atualizar Pedidos"
          >
            <RefreshCw className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Orders Table + Details panel if open */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Orders Table Column */}
        <div className={`bg-white rounded-[2rem] border border-slate-100 shadow-xs overflow-hidden
          ${selectedOrder ? 'lg:col-span-7' : 'lg:col-span-12'}`}
        >
          {loading ? (
            <div className="h-64 flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-primary border-t-transparent" />
              <p className="text-sm text-brand-secondary/60 mt-4 font-semibold">Carregando pedidos...</p>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white p-16 text-center shadow-xs">
              <span className="text-4xl mb-4 block">📋</span>
              <p className="text-sm font-semibold text-slate-500">Nenhum pedido encontrado para esta busca.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xxs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                    <th className="p-4 sm:p-5">Cód</th>
                    <th className="p-4 sm:p-5">Cliente</th>
                    <th className="p-4 sm:p-5">Data</th>
                    <th className="p-4 sm:p-5">Status</th>
                    <th className="p-4 sm:p-5 text-right">Valor</th>
                    <th className="p-4 sm:p-5 text-center">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
                  {filteredOrders.map((order) => (
                    <tr 
                      key={order.id} 
                      className={`hover:bg-slate-50/50 transition-colors cursor-pointer
                        ${selectedOrder?.id === order.id ? 'bg-brand-primary-light/30 hover:bg-brand-primary-light/40' : ''}`}
                      onClick={() => setSelectedOrder(order)}
                    >
                      {/* Code */}
                      <td className="p-4 sm:p-5 font-mono font-bold text-slate-400">{order.id}</td>
                      
                      {/* Cliente */}
                      <td className="p-4 sm:p-5">
                        <p className="font-bold text-slate-800">{order.customerName}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{order.customerPhone}</p>
                      </td>

                      {/* Date */}
                      <td className="p-4 sm:p-5 text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                      </td>

                      {/* Status */}
                      <td className="p-4 sm:p-5">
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

                      {/* totalAmount */}
                      <td className="p-4 sm:p-5 text-right font-bold text-slate-800">
                        R$ {order.totalAmount.toFixed(2)}
                      </td>

                      {/* Actions */}
                      <td className="p-4 sm:p-5 text-center space-x-1.5 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 text-slate-400 hover:text-brand-secondary hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="Detalhar"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleContactCustomer(order)}
                          className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                          title="Notificar por WhatsApp"
                        >
                          <Phone className="w-4 h-4 fill-current" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Order Details Panel (Sticky Right side) */}
        {selectedOrder && (
          <div className="lg:col-span-5 bg-white rounded-[2rem] border border-slate-100 shadow-xl p-6 text-left relative sticky top-6">
            
            {/* Header / Close */}
            <div className="flex justify-between items-center mb-6 border-b border-slate-50 pb-4">
              <div>
                <span className="font-mono text-xxs font-bold text-slate-400">PEDIDO nº {selectedOrder.id}</span>
                <h3 className="font-serif font-bold text-base text-brand-secondary mt-0.5">Detalhes da Encomenda</h3>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-600 p-1 bg-slate-50 rounded-full cursor-pointer"
              >
                <span className="text-sm font-semibold px-2">X</span>
              </button>
            </div>

            {/* Info lists */}
            <div className="space-y-5">
              
              {/* Cliente info */}
              <div>
                <h4 className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Cliente</h4>
                <p className="text-sm font-bold text-slate-800 mt-1">{selectedOrder.customerName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{selectedOrder.customerPhone}</p>
              </div>

              {/* Status Update select */}
              <div>
                <h4 className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Gerenciar Status do Pedido</h4>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as Order['status'])}
                  className="w-full mt-1.5 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary bg-slate-50 text-xs font-semibold text-slate-700"
                >
                  <option value="pending">⏳ Pendente (Aguardando Preparo)</option>
                  <option value="preparing">👩‍🍳 Em Preparo (Cozinhando)</option>
                  <option value="ready">🎉 Pronto para Retirada / Entrega</option>
                  <option value="delivered">✅ Entregue ao Cliente</option>
                  <option value="cancelled">❌ Cancelado pelo Administrador</option>
                </select>
              </div>

              {/* Items checklist */}
              <div>
                <h4 className="text-xxs font-bold text-slate-400 uppercase tracking-wider mb-2">Itens Solicitados</h4>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3.5">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-xs text-slate-700">
                      <div>
                        <p className="font-semibold text-slate-800">{item.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{item.quantity} unidade(s) x R$ {item.price.toFixed(2)}</p>
                      </div>
                      <span className="font-bold text-slate-850">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  
                  <div className="border-t border-slate-200/60 pt-3 flex justify-between font-bold text-sm text-slate-800">
                    <span>Total Pago</span>
                    <span className="text-brand-primary">R$ {selectedOrder.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Actions */}
              <div className="pt-2">
                <button
                  onClick={() => handleContactCustomer(selectedOrder)}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-3 rounded-full text-xs font-bold shadow-md shadow-green-200/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Notificar Status via WhatsApp</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center mt-2 leading-relaxed">
                  Envia uma mensagem automática personalizada de acordo com o status atual do pedido.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default OrdersManagement;
