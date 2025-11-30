import React from 'react';
import Products from './Products';

export default function Home() {
  return (
    <div className="container container-max">
      <h2 className="mb-3">Welcome to Clothing Store</h2>
      <p>Shop the latest collection — filters, sizes, and pagination are supported.</p>
      <Products />
    </div>
  );
}
