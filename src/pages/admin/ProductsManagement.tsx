import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, Search, X, ImageIcon } from 'lucide-react';
import { productService, type Product } from '../../services/productService';
import { storeConfig } from '../../config/storeConfig';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';

export const ProductsManagement: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [loading, setLoading] = useState(true);

  // Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Field states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [minStockAlert, setMinStockAlert] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const openCreateModal = () => {
    setModalMode('create');
    setSelectedProductId(null);
    setName('');
    setDescription('');
    setPrice('');
    setImage('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'); // Imagem default bonita
    setCategory(storeConfig.categories[1]?.id || 'todos');
    setStock('10');
    setMinStockAlert('3');
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setModalMode('edit');
    setSelectedProductId(product.id);
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price.toString());
    setImage(product.image);
    setCategory(product.category);
    setStock(product.stock.toString());
    setMinStockAlert(product.minStockAlert.toString());
    setErrors({});
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Nome do produto é obrigatório';
    if (!description.trim()) errs.description = 'Descrição do produto é obrigatória';
    if (!price || parseFloat(price) <= 0) errs.price = 'Preço deve ser maior que 0';
    if (!image.trim()) errs.image = 'URL da imagem é obrigatória';
    if (category === 'todos') errs.category = 'Selecione uma categoria válida';
    if (!stock || parseInt(stock) < 0) errs.stock = 'Estoque não pode ser negativo';
    if (!minStockAlert || parseInt(minStockAlert) < 0) errs.minStockAlert = 'Alerta não pode ser negativo';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const productData = {
      name,
      description,
      price: parseFloat(price),
      image,
      category,
      stock: parseInt(stock),
      minStockAlert: parseInt(minStockAlert)
    };

    try {
      if (modalMode === 'create') {
        await productService.createProduct(productData);
      } else if (modalMode === 'edit' && selectedProductId) {
        await productService.updateProduct(selectedProductId, productData);
      }
      setIsModalOpen(false);
      loadProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string, productName: string) => {
    if (window.confirm(`Tem certeza de que deseja excluir o produto "${productName}"?`)) {
      try {
        const deleted = await productService.deleteProduct(id);
        if (deleted) {
          loadProducts();
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 text-left">
      
      {/* Title & Add button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-secondary">Cadastro de Produtos</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Gerencie a vitrine pública, cadastre novos bolos e edite descrições.</p>
        </div>
        <Button
          variant="primary"
          onClick={openCreateModal}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Produto</span>
        </Button>
      </div>

      {/* Filter and search bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Buscar por nome ou descrição..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-xs bg-slate-50/50"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
        </div>

        {/* Filter categories */}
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
      </div>

      {/* Products Table container */}
      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-brand-primary border-t-transparent" />
          <p className="text-sm text-brand-secondary/60 mt-4 font-semibold">Carregando catálogo...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-16 text-center shadow-xs">
          <span className="text-4xl mb-4 block">🍰</span>
          <p className="text-sm font-semibold text-slate-500">Nenhum produto cadastrado para essa busca.</p>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-xxs font-bold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                  <th className="p-4 sm:p-5">Imagem</th>
                  <th className="p-4 sm:p-5">Produto</th>
                  <th className="p-4 sm:p-5">Categoria</th>
                  <th className="p-4 sm:p-5">Preço</th>
                  <th className="p-4 sm:p-5">Estoque</th>
                  <th className="p-4 sm:p-5 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                    
                    {/* Imagem */}
                    <td className="p-4 sm:p-5 shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-xl border border-slate-100"
                      />
                    </td>

                    {/* Descricao */}
                    <td className="p-4 sm:p-5 max-w-xs sm:max-w-md">
                      <p className="font-bold text-slate-800 text-sm">{product.name}</p>
                      <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-normal">{product.description}</p>
                    </td>

                    {/* Categoria */}
                    <td className="p-4 sm:p-5">
                      <Badge variant="secondary">
                        {storeConfig.categories.find(c => c.id === product.category)?.label || product.category}
                      </Badge>
                    </td>

                    {/* Preço */}
                    <td className="p-4 sm:p-5 font-bold text-slate-800">
                      R$ {product.price.toFixed(2)}
                    </td>

                    {/* Estoque */}
                    <td className="p-4 sm:p-5">
                      {product.stock === 0 ? (
                        <span className="text-red-500 font-bold text-[10px] uppercase bg-red-50 px-2.5 py-1 rounded-full">Esgotado</span>
                      ) : product.stock <= product.minStockAlert ? (
                        <span className="text-amber-600 font-bold text-[10px] uppercase bg-amber-50 px-2.5 py-1 rounded-full">{product.stock} (Baixo)</span>
                      ) : (
                        <span className="text-slate-600 font-semibold">{product.stock} unidades</span>
                      )}
                    </td>

                    {/* Ações */}
                    <td className="p-4 sm:p-5 text-right space-x-1 whitespace-nowrap">
                      <button
                        onClick={() => openEditModal(product)}
                        className="p-2 text-slate-400 hover:text-brand-primary hover:bg-brand-primary-light rounded-lg transition-colors cursor-pointer"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Creation/Edition Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setIsModalOpen(false)} />
          
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl border border-slate-100 shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="px-6 py-5 bg-brand-secondary text-white flex justify-between items-center">
              <h2 className="font-serif font-bold text-lg">
                {modalMode === 'create' ? 'Cadastrar Novo Bolo' : 'Editar Informações do Bolo'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-white/80 hover:text-white cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body (Scrollable form) */}
            <div className="p-6 overflow-y-auto flex-1">
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Nome do Produto"
                    placeholder="Ex: Bolo Brigadeiro Supreme"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors.name}
                    required
                  />

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-brand-secondary/80">Categoria</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-brand-secondary/20 focus:outline-none focus:border-brand-primary bg-white text-sm"
                    >
                      {storeConfig.categories
                        .filter(c => c.id !== 'todos')
                        .map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.label}</option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-brand-secondary/80">Descrição detalhada</label>
                  <textarea
                    rows={3}
                    placeholder="Detalhe a massa, recheio e diferenciais..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none bg-white text-sm resize-none transition-all duration-300
                      ${errors.description ? 'border-red-400' : 'border-brand-secondary/20 focus:border-brand-primary'}`}
                    required
                  />
                  {errors.description && <span className="text-xs text-red-500">{errors.description}</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <Input
                    label="Preço de Venda (R$)"
                    placeholder="Ex: 89.90"
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    error={errors.price}
                    required
                  />
                  <Input
                    label="Estoque Inicial"
                    placeholder="Ex: 10"
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    error={errors.stock}
                    required
                  />
                  <Input
                    label="Alerta de Estoque Mínimo"
                    placeholder="Ex: 3"
                    type="number"
                    value={minStockAlert}
                    onChange={(e) => setMinStockAlert(e.target.value)}
                    error={errors.minStockAlert}
                    required
                  />
                </div>

                <div className="relative">
                  <Input
                    label="URL da Imagem do Bolo"
                    placeholder="Ex: https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    error={errors.image}
                    required
                    className="pr-10"
                  />
                  <ImageIcon className="absolute right-3.5 bottom-3.5 w-4 h-4 text-brand-secondary/40" />
                </div>

                {/* Preview image */}
                {image && (
                  <div className="mt-2 bg-slate-50 p-2.5 rounded-xl border border-dashed border-slate-200 flex items-center justify-center">
                    <img
                      src={image}
                      alt="Preview"
                      className="max-h-36 rounded-lg object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                  </div>
                )}
              </form>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 shrink-0">
              <Button variant="outline" className="py-2.5 text-xs px-5" onClick={() => setIsModalOpen(false)}>
                Cancelar
              </Button>
              <Button variant="secondary" className="py-2.5 text-xs px-6" onClick={handleFormSubmit}>
                Salvar Alterações
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductsManagement;
