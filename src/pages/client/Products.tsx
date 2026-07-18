import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { storeConfig } from '../../config/storeConfig';
import { productService, type Product } from '../../services/productService';
import { useCart, type CartExtra } from '../../context/CartContext';
import { Button } from '../../components/ui/Button';
import ProductGrid from '../../components/ProductGrid';
import CategoryTabs from '../../components/CategoryTabs';
import ProductModal from '../../components/ProductModal';
import SearchBar from '../../components/SearchBar';

export const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [sortBy, setSortBy] = useState<'relevance'|'price-asc'|'price-desc'|'name'|'mais-vendidos'>('relevance');
  const [loading, setLoading] = useState(true);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalQuantity, setModalQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<CartExtra[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } catch (err) {
        console.error('Erro ao carregar produtos', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const q = searchTerm.trim().toLowerCase();
    const name = product.name?.toLowerCase() ?? '';
    const desc = product.description?.toLowerCase() ?? '';
    const matchesSearch = q === '' ? true : (name.includes(q) || desc.includes(q));
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory;
    return matchesSearch && matchesCategory && matchesSubcategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'name': return a.name.localeCompare(b.name);
      default: return 0;
    }
  });

  const subcategoryOptions = Array.from(
    new Set(
      products
        .filter(product => selectedCategory === 'todos' || product.category === selectedCategory)
        .map(product => product.subcategory)
        .filter(Boolean)
    )
  ) as string[];

  return (
    <div className="bg-brand-bg min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Header */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-primary/10 p-8 mb-12">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${storeConfig.hero.imageUrl})` }}
          />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-[#8B5E3C] font-bold text-sm tracking-wider uppercase mb-4">
              <Sparkles className="w-4 h-4" />
              Nossos Produtos
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-secondary leading-tight">
              Uma vitrine premium de bolos e doces artesanais
            </h1>
            <p className="mt-4 text-sm sm:text-base text-brand-text/80">
              Escolha entre bolos de festa, bolos caseiros, tortas e produtos especiais preparados artesanalmente.
            </p>
            <p className="mt-2 text-xs text-brand-secondary/60">Todos os preços informados são por kg.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-brand-primary-light shadow-lg mb-10">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex-1">
              <CategoryTabs activeCategory={selectedCategory} onChange={(category) => {
                setSelectedCategory(category);
                setSelectedSubcategory('all');
              }} />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Buscar produto..." />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs bg-white border rounded-full px-4 py-3"
              >
                <option value="relevance">Relevância</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="name">Nome (A-Z)</option>
              </select>
            </div>
          </div>

          {subcategoryOptions.length > 0 && selectedCategory !== 'todos' && (
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedSubcategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium ${selectedSubcategory === 'all' ? 'bg-brand-primary text-white' : 'bg-brand-primary-light/50 text-brand-secondary'}`}
              >
                Todos
              </button>
              {subcategoryOptions.map(subcat => (
                <button
                  key={subcat}
                  type="button"
                  onClick={() => setSelectedSubcategory(subcat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${selectedSubcategory === subcat ? 'bg-brand-primary text-white' : 'bg-brand-primary-light/50 text-brand-secondary'}`}
                >
                  {subcat?.replace(/(^|\s)\S/g, l => l.toUpperCase())}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="rounded-[2rem] bg-white p-6 shadow-sm animate-pulse">
                <div className="h-56 rounded-[1.5rem] bg-slate-200 mb-4" />
                <div className="h-5 w-3/4 rounded-full bg-slate-200 mb-2" />
                <div className="h-4 w-1/2 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-white rounded-[2rem] border border-brand-primary-light p-16 text-center max-w-md mx-auto shadow-md">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="font-serif font-bold text-lg text-brand-secondary">Nenhum produto encontrado</h3>
            <p className="text-xs text-brand-text/70 mt-2">
              Não encontramos nenhum doce que corresponda aos filtros de busca atuais. Tente mudar os termos!
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => { setSearchTerm(''); setSelectedCategory('todos'); setSelectedSubcategory('all'); }}
            >
              Limpar Filtros
            </Button>
          </div>
        ) : (
          <ProductGrid
            products={sortedProducts}
            onAddToCart={(product, qty) => {
              addToCart(product, qty);
              setToast('Produto adicionado ao carrinho.');
              setTimeout(() => setToast(null), 2200);
            }}
            onView={(product) => {
              setActiveProduct(product);
              setModalQuantity(1);
              setSelectedExtras([]);
              setModalOpen(true);
            }}
          />
        )}

        <ProductModal
          product={activeProduct}
          isOpen={modalOpen}
          quantity={modalQuantity}
          onQuantityChange={setModalQuantity}
          onClose={() => setModalOpen(false)}
          onAddToCart={() => {
            if (!activeProduct) return;
            addToCart(activeProduct, modalQuantity, selectedExtras);
            setToast('Produto adicionado ao carrinho.');
            setModalOpen(false);
          }}
          extraOptions={[
            { id: 'chantininho', name: 'Chantininho', price: 0, description: 'Incluso' },
            { id: 'pasta-americana', name: 'Pasta Americana', price: 50, description: '+ R$ 50/kg' },
            { id: 'ganache', name: 'Ganache', price: 20, description: '+ R$ 20/kg' },
            { id: 'espatulado', name: 'Espatulado', price: 15, description: '+ R$ 15/kg' },
            { id: 'flores-naturais', name: 'Flores Naturais', price: 40, description: '+ R$ 40' },
            { id: 'topo-personalizado', name: 'Topo Personalizado', price: 30, description: '+ R$ 30' },
          ]}
          selectedExtras={selectedExtras}
          onToggleExtra={(extra) => {
            setSelectedExtras(prev => {
              const exists = prev.some(item => item.id === extra.id);
              if (exists) return prev.filter(item => item.id !== extra.id);
              return [...prev, extra];
            });
          }}
        />

        {/* Toast */}
        {toast && (
          <div className="fixed right-6 bottom-6 z-50 bg-white px-5 py-3 rounded-3xl shadow-2xl border border-brand-secondary/10">
            {toast}
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;
