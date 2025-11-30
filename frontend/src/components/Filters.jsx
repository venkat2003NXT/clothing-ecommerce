import React, { useState } from 'react';

export default function Filters({ onFilter }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [size, setSize] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const apply = (e) => {
    e.preventDefault();
    onFilter({ search, category, size, minPrice, maxPrice });
  };

  const reset = () => {
    setSearch(''); setCategory('All'); setSize(''); setMinPrice(''); setMaxPrice('');
    onFilter({ search: '', category: 'All', size: '', minPrice: '', maxPrice: '' });
  };

  return (
    <form className="mb-3" onSubmit={apply}>
      <div className="row g-2 align-items-center">
        <div className="col-md-3">
          <input className="form-control" placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)} />
        </div>
        <div className="col-md-2">
          <select className="form-select" value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>
        <div className="col-md-2">
          <select className="form-select" value={size} onChange={(e)=>setSize(e.target.value)}>
            <option value="">Size</option>
            <option>S</option><option>M</option><option>L</option><option>XL</option>
          </select>
        </div>
        <div className="col-md-1">
          <input className="form-control" placeholder="min" value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} />
        </div>
        <div className="col-md-1">
          <input className="form-control" placeholder="max" value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} />
        </div>
        <div className="col-md-3 d-flex gap-2">
          <button className="btn btn-primary" type="submit">Apply</button>
          <button type="button" className="btn btn-secondary" onClick={reset}>Reset</button>
        </div>
      </div>
    </form>
  );
}
