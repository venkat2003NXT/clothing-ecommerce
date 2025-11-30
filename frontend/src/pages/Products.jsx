import React, { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

export default function Products() {
  const [productsData, setProductsData] = useState({ products: [], total: 0, page: 1, pages: 1, limit: 12 });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ search: '', category: 'All', size: '', minPrice: '', maxPrice: '', page: 1, limit: 12 });

  const fetchProducts = async (f = filters) => {
    try {
      setLoading(true);
      const params = {};
      if (f.search) params.search = f.search;
      if (f.category && f.category !== 'All') params.category = f.category;
      if (f.size) params.size = f.size;
      if (f.minPrice) params.minPrice = f.minPrice;
      if (f.maxPrice) params.maxPrice = f.maxPrice;
      params.page = f.page || 1;
      params.limit = f.limit || 12;

      const res = await api.get('/products', { params });
      setProductsData(res.data);
    } catch (err) {
      console.error('fetchProducts error', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFilter = (obj) => {
    const next = { ...filters, ...obj, page: 1 };
    setFilters(next);
    fetchProducts(next);
  };

  const gotoPage = (p) => {
    const next = { ...filters, page: p };
    setFilters(next);
    fetchProducts(next);
  };

  return (
    <div className="container container-max">
      <Filters onFilter={onFilter} />

      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <div className="product-grid mb-4">
            {productsData.products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>

          <nav>
            <ul className="pagination">
              {Array.from({ length: productsData.pages }).map((_, i) => (
                <li className={`page-item ${productsData.page === i + 1 ? 'active' : ''}`} key={i}>
                  <button className="page-link" onClick={() => gotoPage(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </div>
  );
}
