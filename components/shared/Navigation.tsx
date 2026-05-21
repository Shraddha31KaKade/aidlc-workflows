'use client';

import React from 'react';
import Link from 'next/link';

interface NavigationProps {
  user: { id: string; email: string; role: string } | null;
  mobile?: boolean;
}

export function Navigation({ user, mobile = false }: NavigationProps) {
  const baseClasses = mobile
    ? 'block px-3 py-2 rounded-md text-base font-medium'
    : 'px-3 py-2 rounded-md text-sm font-medium';

  const linkClasses = `${baseClasses} text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600`;

  const containerClasses = mobile ? 'space-y-1' : 'flex items-center space-x-4';

  return (
    <nav className={containerClasses}>
      <Link href="/" className={linkClasses}>
        Home
      </Link>
      <Link href="/products" className={linkClasses}>
        Products
      </Link>
      {user && (
        <>
          <Link href="/cart" className={linkClasses}>
            Cart
          </Link>
          <Link href="/orders" className={linkClasses}>
            Orders
          </Link>
          {user.role === 'ADMIN' && (
            <Link href="/admin/products" className={linkClasses}>
              Admin
            </Link>
          )}
        </>
      )}
    </nav>
  );
}
