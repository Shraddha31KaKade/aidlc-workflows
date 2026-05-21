import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
        Welcome to E-Shop
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
        Your one-stop shop for all your needs
      </p>
      
      <div className="flex justify-center gap-4">
        <Link
          href="/products"
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-medium"
        >
          Browse Products
        </Link>
        <Link
          href="/register"
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 font-medium"
        >
          Create Account
        </Link>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Browse through our extensive collection of products
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Secure Checkout</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Shop with confidence using our secure payment system
          </p>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Get your orders delivered quickly and reliably
          </p>
        </div>
      </div>
    </div>
  );
}
