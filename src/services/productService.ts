export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  minStockAlert: number;
  subcategory?: string;
  badge?: 'Mais Vendido' | 'Novo' | 'Premium' | 'Especial';
}

const STORAGE_KEY = 'revotek_products';
const STORAGE_VERSION_KEY = 'revotek_products_version';
const PRODUCTS_VERSION = '2';

const initialProducts: Product[] = [
  // Bolos de Festa - Tradicionais
  { id: 'bf-tr-1', name: 'Chocolate', description: 'Chocolate', price: 95.0, image: new URL('../images/cardapio/tradicionais/chocolatefesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 20, minStockAlert: 3 },
  { id: 'bf-tr-2', name: 'Baunilha', description: 'Baunilha', price: 90.0, image: new URL('../images/cardapio/tradicionais/baunilhafesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 18, minStockAlert: 3 },
  { id: 'bf-tr-3', name: 'Dois Amores', description: 'Dois Amores', price: 100.0, image: new URL('../images/cardapio/tradicionais/doisamoresfesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 10, minStockAlert: 2 },
  { id: 'bf-tr-4', name: 'Brigadeiro', description: 'Brigadeiro', price: 110.0, image: new URL('../images/cardapio/tradicionais/brigadeirofesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', badge: 'Mais Vendido', stock: 25, minStockAlert: 5 },
  { id: 'bf-tr-5', name: 'Ninho com Morango', description: 'Ninho com Morango', price: 120.0, image: new URL('../images/cardapio/tradicionais/ninhomorangofesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', badge: 'Premium', stock: 6, minStockAlert: 2 },
  { id: 'bf-tr-6', name: 'Doce de Leite', description: 'Doce de Leite', price: 100.0, image: new URL('../images/cardapio/tradicionais/doceleitefesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 12, minStockAlert: 3 },
  { id: 'bf-tr-7', name: 'Maracujá', description: 'Maracujá', price: 100.0, image: new URL('../images/cardapio/tradicionais/maracujafesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 14, minStockAlert: 3 },
  { id: 'bf-tr-8', name: 'Limão', description: 'Limão', price: 95.0, image: new URL('../images/cardapio/tradicionais/limaofesta.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'tradicionais', stock: 9, minStockAlert: 3 },

  // Bolos de Festa - Personalizados
  { id: 'bf-p-1', name: 'Infantil', description: 'Bolo infantil personalizado', price: 130.0, image: new URL('../images/cardapio/personalizados/infantil.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 7, minStockAlert: 2 },
  { id: 'bf-p-2', name: 'Casamento Simples', description: 'Bolo de casamento simples', price: 160.0, image: new URL('../images/cardapio/personalizados/casamentosimples.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', badge: 'Premium', stock: 4, minStockAlert: 1 },
  { id: 'bf-p-3', name: '15 Anos', description: 'Bolo 15 anos elegante', price: 150.0, image: new URL('../images/cardapio/personalizados/quinzeanos.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 5, minStockAlert: 1 },
  { id: 'bf-p-4', name: 'Formatura', description: 'Bolo para formatura', price: 140.0, image: new URL('../images/cardapio/personalizados/formatura.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 6, minStockAlert: 2 },
  { id: 'bf-p-5', name: 'Chá Revelação', description: 'Bolo Chá Revelação', price: 135.0, image: new URL('../images/cardapio/personalizados/revelacao.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 5, minStockAlert: 2 },
  { id: 'bf-p-6', name: 'Corporativo', description: 'Bolo Corporativo', price: 145.0, image: new URL('../images/cardapio/personalizados/corporativo.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 3, minStockAlert: 1 },
  { id: 'bf-p-7', name: 'Temáticos', description: 'Bolo Temático personalizado', price: 150.0, image: new URL('../images/cardapio/personalizados/tematico.jpg', import.meta.url).href, category: 'bolos-festa', subcategory: 'personalizados', stock: 4, minStockAlert: 1 },

  // Adicionais de Acabamento (options will be handled in UI)

  // Bolos Caseiros - Tradicionais
  { id: 'bc-tr-1', name: 'Cenoura com Chocolate', description: '', price: 40.0, image: new URL('../images/cardapio/caseiros/cenouracomchocolate.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 20, minStockAlert: 5 },
  { id: 'bc-tr-2', name: 'Laranja', description: '', price: 32.0, image: new URL('../images/cardapio/caseiros/laranja.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 15, minStockAlert: 4 },
  { id: 'bc-tr-3', name: 'Fubá', description: '', price: 30.0, image: new URL('../images/cardapio/caseiros/fuba.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 12, minStockAlert: 4 },
  { id: 'bc-tr-4', name: 'Milho', description: '', price: 35.0, image: new URL('../images/cardapio/caseiros/milho.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 14, minStockAlert: 4 },
  { id: 'bc-tr-5', name: 'Coco', description: '', price: 38.0, image: new URL('../images/cardapio/caseiros/coco.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 10, minStockAlert: 3 },
  { id: 'bc-tr-6', name: 'Chocolate', description: '', price: 38.0, image: new URL('../images/cardapio/caseiros/chocolatecaseiro.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 16, minStockAlert: 4 },
  { id: 'bc-tr-7', name: 'Baunilha', description: '', price: 32.0, image: new URL('../images/cardapio/caseiros/baunilhacaseiro.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 11, minStockAlert: 3 },
  { id: 'bc-tr-8', name: 'Limão', description: '', price: 35.0, image: new URL('../images/cardapio/caseiros/limaocaseiro.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 9, minStockAlert: 3 },
  { id: 'bc-tr-9', name: 'Formigueiro', description: '', price: 38.0, image: new URL('../images/cardapio/caseiros/formiga.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 8, minStockAlert: 3 },
  { id: 'bc-tr-10', name: 'Mandioca (Aipim)', description: '', price: 40.0, image: new URL('../images/cardapio/caseiros/aipimcaseiro.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'tradicionais', stock: 7, minStockAlert: 2 },

  // Bolos Caseiros - Especiais
  { id: 'bc-es-1', name: 'Banana com Canela', description: '', price: 42.0, image: new URL('../images/cardapio/especiais/bananacomcanela.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'especiais', stock: 6, minStockAlert: 2 },
  { id: 'bc-es-2', name: 'Paçoca', description: '', price: 45.0, image: new URL('../images/cardapio/especiais/pacoca.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'especiais', stock: 5, minStockAlert: 2 },
  { id: 'bc-es-3', name: 'Café', description: '', price: 42.0, image: new URL('../images/cardapio/especiais/cafe.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'especiais', stock: 4, minStockAlert: 2 },
  { id: 'bc-es-4', name: 'Integral', description: '', price: 45.0, image: new URL('../images/cardapio/especiais/integral.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'especiais', stock: 6, minStockAlert: 2 },
  { id: 'bc-es-5', name: 'Sem Lactose', description: '', price: 50.0, image: new URL('../images/cardapio/especiais/semlactose.jpg', import.meta.url).href, category: 'bolos-caseiros', subcategory: 'especiais', badge: 'Especial', stock: 3, minStockAlert: 1 },

  // Tortas
  { id: 't-1', name: 'Limão', description: '', price: 90.0, image: new URL('../images/cardapio/tortas/tortadelimao.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', stock: 8, minStockAlert: 2 },
  { id: 't-2', name: 'Maracujá', description: '', price: 95.0, image: new URL('../images/cardapio/tortas/tortademaracuja.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', stock: 7, minStockAlert: 2 },
  { id: 't-3', name: 'Morango', description: '', price: 110.0, image: new URL('../images/cardapio/tortas/tortademorango.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', badge: 'Mais Vendido', stock: 5, minStockAlert: 2 },
  { id: 't-4', name: 'Chocolate', description: '', price: 100.0, image: new URL('../images/cardapio/tortas/tortadechocolate.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', stock: 9, minStockAlert: 3 },
  { id: 't-5', name: 'Prestígio', description: '', price: 110.0, image: new URL('../images/cardapio/tortas/tortadeprestigio.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', stock: 6, minStockAlert: 2 },
  { id: 't-6', name: 'Ninho com Nutella', description: '', price: 130.0, image: new URL('../images/cardapio/tortas/tortadeninhocomnutella.jpg', import.meta.url).href, category: 'docinhos', subcategory: 'tortas', badge: 'Premium', stock: 3, minStockAlert: 1 },

  // Especiais de Época (sazonais)
  { id: 's-m-1', name: 'Caixa Presente', description: 'Dia das Mães', price: 85.0, image: new URL('../images/cardapio/comemorativas/diadasmaes/caixapresente.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'diadasmaes', stock: 12, minStockAlert: 3 },
  { id: 's-m-2', name: 'Mini Bolo', description: 'Dia das Mães', price: 80.0, image: new URL('../images/cardapio/comemorativas/diadasmaes/minibolo.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'diadasmaes', stock: 10, minStockAlert: 3 },
  { id: 's-m-3', name: 'Kit Café', description: 'Dia das Mães', price: 180.0, image: new URL('../images/cardapio/comemorativas/diadasmaes/kitcafe.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'diadasmaes', stock: 6, minStockAlert: 2 },
  { id: 's-m-4', name: 'Torta Especial', description: 'Dia das Mães', price: 140.0, image: new URL('../images/cardapio/comemorativas/diadasmaes/tortaespecial.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'diadasmaes', stock: 5, minStockAlert: 2 },

  { id: 's-n-1', name: 'Natalino', description: 'Natal', price: 85.0, image: new URL('../images/cardapio/comemorativas/natal/natalino.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'natal', stock: 8, minStockAlert: 2 },
  { id: 's-n-2', name: 'Caixa de Presente', description: 'Natal', price: 120.0, image: new URL('../images/cardapio/comemorativas/natal/caixadepresente.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'natal', stock: 7, minStockAlert: 2 },

  { id: 's-a-1', name: 'Torta Especial', description: 'Ano Novo', price: 150.0, image: new URL('../images/cardapio/comemorativas/anonovo/tortaespecial.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'anonovo', stock: 6, minStockAlert: 2 },
  { id: 's-a-2', name: 'Bolo da Virada', description: 'Ano Novo', price: 170.0, image: new URL('../images/cardapio/comemorativas/anonovo/bolodavirada.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'anonovo', stock: 5, minStockAlert: 2 },
  { id: 's-a-3', name: 'Kit Ano Novo', description: 'Ano Novo', price: 250.0, image: new URL('../images/cardapio/comemorativas/anonovo/kitanonovo.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'anonovo', stock: 3, minStockAlert: 1 },
  { id: 's-a-4', name: 'Caixa Gourmet', description: 'Ano Novo', price: 140.0, image: new URL('../images/cardapio/comemorativas/anonovo/caixagourmet.jpg', import.meta.url).href, category: 'sazonais', subcategory: 'anonovo', stock: 4, minStockAlert: 2 }
];

const getStoredProducts = (): Product[] => {
  const version = localStorage.getItem(STORAGE_VERSION_KEY);
  const data = localStorage.getItem(STORAGE_KEY);

  if (version !== PRODUCTS_VERSION || !data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
    localStorage.setItem(STORAGE_VERSION_KEY, PRODUCTS_VERSION);
    return initialProducts;
  }

  try {
    return JSON.parse(data);
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
    localStorage.setItem(STORAGE_VERSION_KEY, PRODUCTS_VERSION);
    return initialProducts;
  }
};

const setStoredProducts = (products: Product[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  localStorage.setItem(STORAGE_VERSION_KEY, PRODUCTS_VERSION);
};

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    return getStoredProducts();
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    const products = getStoredProducts();
    return products.find(p => p.id === id);
  },

  createProduct: async (productData: Omit<Product, 'id'>): Promise<Product> => {
    const products = getStoredProducts();
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`
    };
    products.push(newProduct);
    setStoredProducts(products);
    return newProduct;
  },

  updateProduct: async (id: string, updatedData: Partial<Product>): Promise<Product> => {
    const products = getStoredProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Produto não encontrado');
    
    const updatedProduct = {
      ...products[index],
      ...updatedData
    };
    
    products[index] = updatedProduct;
    setStoredProducts(products);
    return updatedProduct;
  },

  deleteProduct: async (id: string): Promise<boolean> => {
    const products = getStoredProducts();
    const filtered = products.filter(p => p.id !== id);
    if (filtered.length === products.length) return false;
    setStoredProducts(filtered);
    return true;
  },

  updateStock: async (id: string, newStock: number): Promise<Product> => {
    const products = getStoredProducts();
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Produto não encontrado');
    
    products[index].stock = Math.max(0, newStock);
    setStoredProducts(products);
    return products[index];
  }
};
