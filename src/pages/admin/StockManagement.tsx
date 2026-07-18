import React, { useState, useEffect } from 'react';
import { Search, Plus, Minus, Check, RefreshCw, AlertTriangle, XCircle, Box } from 'lucide-react';
import { productService, type Product } from '../../services/productService';
import { storeConfig } from '../../config/storeConfig';
import { Badge } from '../../components/ui/Badge';

export const StockManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<number>(0);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStockAdjust = async (id: string, newStock: number) => {
    try {
      await productService.updateStock(id, newStock);
      // Atualiza localmente
      setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: Math.max(0, newStock) } : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleInlineSave = async (id: string) => {
    try {
      await productService.updateStock(id, editingValue);
      setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: Math.max(0, editingValue) } : p));
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const startEditing = (product: Product) => {
    setEditingId(product.id);
    setEditingValue(product.stock);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Métricas
  const totalStockItems = products.reduce((sum, p) => sum + p.stock, 0);
  const outOfStockItems = products.filter(p => p.stock === 0).length;
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock <= p.minStockAlert).length;
  const normalStockItems = products.filter(p => p.stock > p.minStockAlert).length;

  return (
    <div className="space-y-8 text-left">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-secondary">Controle de Estoque</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">Gerenciamento rápido de inventário dos produtos no catálogo.</p>
      </div>

      {/* Stock Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total em Estoque */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Unidades Totais</span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800">{totalStockItems}</h3>
            <p className="text-xxs text-slate-500">Unidades de produtos em estoque</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Box className="w-6 h-6" />
          </div>
        </div>

        {/* Normal */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Estoque Normal</span>
            <h3 className="text-xl sm:text-2xl font-bold text-green-600">{normalStockItems}</h3>
            <p className="text-xxs text-slate-500">Produtos com nível saudável</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <Check className="w-6 h-6" />
          </div>
        </div>

        {/* Baixo */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Estoque Baixo</span>
            <h3 className="text-xl sm:text-2xl font-bold text-amber-600">{lowStockItems}</h3>
            <p className="text-xxs text-slate-500">Produtos próximos do mínimo</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Esgotados */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Produtos Esgotados</span>
            <h3 className="text-xl sm:text-2xl font-bold text-red-600">{outOfStockItems}</h3>
            <p className="text-xxs text-slate-500">Produtos indisponíveis na vitrine</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
            <XCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter and search bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Buscar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-xs bg-slate-50/50"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
        </div>

        {/* Filter categories */}
        <div className="flex gap-2 w-full sm:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full sm:w-56 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary bg-white text-xs"
          >
            {storeConfig.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.id === 'todos' ? 'Mostrar Todas Categoria' : cat.label}
              </option>
            ))}
          </select>
          
          <button
            onClick={loadProducts}
            className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors text-slate-600 cursor-pointer"
            title="Atualizar dados"
          >
            <RefreshCw className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Grid or Table of stocks */}
      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-primary border-t-transparent" />
          <p className="text-sm text-brand-secondary/60 mt-4 font-semibold">Carregando...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center shadow-xs">
          <span className="text-4xl mb-4 block">📦</span>
          <p className="text-sm font-semibold text-slate-500">Nenhum produto cadastrado para essa busca.</p>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xxs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                  <th className="p-4 sm:p-5">Imagem</th>
                  <th className="p-4 sm:p-5">Bolo / Doce</th>
                  <th className="p-4 sm:p-5">Mínimo Alerta</th>
                  <th className="p-4 sm:p-5">Estoque Atual</th>
                  <th className="p-4 sm:p-5 text-center">Ajuste Rápido</th>
                  <th className="p-4 sm:p-5">Status do Estoque</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
                {filteredProducts.map((product) => {
                  const isOutOfStock = product.stock === 0;
                  const isLowStock = product.stock > 0 && product.stock <= product.minStockAlert;
                  const isBeingEdited = editingId === product.id;

                  return (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Image */}
                      <td className="p-4 sm:p-5 shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-xl border border-slate-100"
                        />
                      </td>

                      {/* Name */}
                      <td className="p-4 sm:p-5">
                        <p className="font-bold text-slate-800 text-sm">{product.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Categoria: {storeConfig.categories.find(c => c.id === product.category)?.label || product.category}
                        </p>
                      </td>

                      {/* Min Stock Alert */}
                      <td className="p-4 sm:p-5 font-semibold text-slate-600">
                        {product.minStockAlert} un
                      </td>

                      {/* Current Stock */}
                      <td className="p-4 sm:p-5">
                        {isBeingEdited ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={editingValue}
                              onChange={(e) => setEditingValue(parseInt(e.target.value) || 0)}
                              className="w-16 px-2.5 py-1.5 rounded-lg border border-brand-primary text-slate-800 text-xs text-center font-bold focus:outline-none"
                              min={0}
                              autoFocus
                            />
                            <button
                              onClick={() => handleInlineSave(product.id)}
                              className="p-1.5 bg-brand-primary text-white rounded-lg hover:bg-brand-primary-hover transition-colors cursor-pointer"
                              title="Salvar"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span
                            onClick={() => startEditing(product)}
                            className="font-bold text-slate-800 text-sm bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 cursor-pointer hover:border-brand-primary hover:bg-white transition-colors block w-20 text-center"
                            title="Clique para editar valor direto"
                          >
                            {product.stock} un
                          </span>
                        )}
                      </td>

                      {/* Quick Adjust Buttons */}
                      <td className="p-4 sm:p-5 text-center">
                        <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/60 rounded-xl p-1">
                          <button
                            onClick={() => handleStockAdjust(product.id, product.stock - 1)}
                            className="w-7 h-7 bg-white rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 border border-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                            title="Remover 1 unidade"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-[10px] uppercase font-bold text-slate-400 px-1.5">Ajustar</span>
                          <button
                            onClick={() => handleStockAdjust(product.id, product.stock + 1)}
                            className="w-7 h-7 bg-white rounded-lg text-slate-500 hover:text-green-600 hover:bg-green-50 border border-slate-100 flex items-center justify-center transition-colors cursor-pointer"
                            title="Adicionar 1 unidade"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Status indicator */}
                      <td className="p-4 sm:p-5">
                        {isOutOfStock ? (
                          <Badge variant="danger">🚫 ESGOTADO</Badge>
                        ) : isLowStock ? (
                          <Badge variant="warning">⚠️ ESTOQUE BAIXO</Badge>
                        ) : (
                          <Badge variant="success">✅ SAUDÁVEL</Badge>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default StockManagement;
