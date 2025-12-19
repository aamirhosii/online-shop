'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function FloatingCartButton() {
  const { getTotalItems, getTotalPrice } = useCart()
  const [isVisible, setIsVisible] = useState(false)
  const pathname = usePathname()
  const itemCount = getTotalItems()

  useEffect(() => {
    if (itemCount > 0 && pathname !== '/cart') {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [itemCount, pathname])

  if (!isVisible) return null

  return (
    <Link
      href="/cart"
      className="fixed bottom-6 right-6 z-50 bg-black text-white rounded-full shadow-2xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 flex items-center gap-3 px-6 py-4 group"
    >
      <div className="relative">
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-white text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
            {itemCount}
          </span>
        )}
      </div>
      <div className="flex flex-col items-start">
        <span className="text-xs font-semibold uppercase tracking-wide">
          View Cart
        </span>
        <span className="text-sm font-bold">
          ${getTotalPrice().toFixed(2)}
        </span>
      </div>
    </Link>
  )
}

