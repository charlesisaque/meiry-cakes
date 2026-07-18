export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  createdAt: string;
}

const STORAGE_KEY = 'revotek_orders';

const initialOrders: Order[] = [
  {
    id: 'ord-1',
    customerName: 'Mariana de Souza',
    customerPhone: '(11) 98888-7777',
    items: [
      { productId: 'prod-1', name: 'Bolo Velvet Supreme', price: 139.90, quantity: 1 },
      { productId: 'prod-7', name: 'Bombom Aberto de Morango', price: 12.00, quantity: 5 }
    ],
    totalAmount: 199.90,
    status: 'pending',
    createdAt: '2026-06-07T14:30:00Z',
  },
  {
    id: 'ord-2',
    customerName: 'Carlos Eduardo',
    customerPhone: '(11) 97777-6666',
    items: [
      { productId: 'prod-2', name: 'Sensação Trufado', price: 149.90, quantity: 1 }
    ],
    totalAmount: 149.90,
    status: 'preparing',
    createdAt: '2026-06-07T10:15:00Z',
  },
  {
    id: 'ord-3',
    customerName: 'Beatriz Vasconcelos',
    customerPhone: '(11) 96666-5555',
    items: [
      { productId: 'prod-4', name: 'Bolo de Cenoura com Vulcão', price: 49.90, quantity: 2 },
      { productId: 'prod-6', name: 'Torta de Limão Siciliano', price: 79.90, quantity: 1 }
    ],
    totalAmount: 179.70,
    status: 'delivered',
    createdAt: '2026-06-06T16:45:00Z',
  }
];

const getStoredOrders = (): Order[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrders));
    return initialOrders;
  }
  return JSON.parse(data);
};

const setStoredOrders = (orders: Order[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

export const orderService = {
  getOrders: async (): Promise<Order[]> => {
    return getStoredOrders();
  },

  getOrderById: async (id: string): Promise<Order | undefined> => {
    const orders = getStoredOrders();
    return orders.find(o => o.id === id);
  },

  createOrder: async (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> => {
    const orders = getStoredOrders();
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    orders.unshift(newOrder); // Adicionar no início da lista (mais recentes primeiro)
    setStoredOrders(orders);
    return newOrder;
  },

  updateOrderStatus: async (id: string, status: Order['status']): Promise<Order> => {
    const orders = getStoredOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Pedido não encontrado');
    
    orders[index].status = status;
    setStoredOrders(orders);
    return orders[index];
  },

  getWhatsAppLink: (order: Order, whatsappNumber: string): string => {
    const itemsText = order.items
      .map(item => `- ${item.quantity}x ${item.name} (R$ ${item.price.toFixed(2)} cada)`)
      .join('\n');
      
    const message = `Olá, gostaria de finalizar meu pedido!\n\n*Detalhes do Pedido:* \n${itemsText}\n\n*Total:* R$ ${order.totalAmount.toFixed(2)}\n\n*Cliente:* ${order.customerName}\n*Telefone:* ${order.customerPhone}`;
    
    return `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;
  }
};
export default orderService;
