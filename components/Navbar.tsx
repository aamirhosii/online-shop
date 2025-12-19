'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'
import Logo from './Logo'

export default function Navbar() {
  const { getTotalItems } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Logo className="h-12 w-auto" />
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/"
              className="text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors"
            >
              Shop
            </Link>
            <div className="relative group">
              <button className="text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors flex items-center">
                Categories
                <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white text-black shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Tops</Link>
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Bottoms</Link>
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Outerwear</Link>
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Footwear</Link>
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Accessories</Link>
                <Link href="/" className="block px-4 py-3 hover:bg-gray-100 text-sm uppercase tracking-wide">Dresses</Link>
              </div>
            </div>
            <Link
              href="/"
              className="text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors"
            >
              About
            </Link>
            <Link
              href="/"
              className="text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/cart"
              className="relative text-sm font-medium uppercase tracking-wide hover:text-gray-300 transition-colors flex items-center"
            >
              <svg className="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cart
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <Link href="/" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300">Home</Link>
            <Link href="/" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300">Shop</Link>
            <Link href="/" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300">Categories</Link>
            <Link href="/" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300">About</Link>
            <Link href="/" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300">Contact</Link>
            <Link href="/cart" className="block py-2 text-sm uppercase tracking-wide hover:text-gray-300 flex items-center">
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cart {getTotalItems() > 0 && `(${getTotalItems()})`}
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

