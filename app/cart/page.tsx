'use client'

import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
  } = useCart()

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-black rounded-lg shadow-lg p-16 text-center">
            <div className="mb-8">
              <svg className="mx-auto h-24 w-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="text-4xl font-serif font-bold text-black mb-4 tracking-tight">
              Your Cart is Empty
            </h1>
            <p className="text-gray-600 mb-10 text-lg">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              href="/"
              className="inline-block bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-all duration-200 font-semibold uppercase text-sm tracking-wider border-2 border-black"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white py-8 sm:py-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-black tracking-tight">Shopping Cart</h1>
          <button
            onClick={clearCart}
            className="text-black hover:text-gray-600 font-semibold uppercase text-xs sm:text-sm tracking-wide border-b-2 border-transparent hover:border-black transition-all"
          >
            Clear Cart
          </button>
        </div>

        <div className="bg-white border-2 border-black rounded-lg shadow-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            {cart.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center gap-4 sm:gap-6 hover:bg-gray-50 transition-colors"
              >
                <div className="relative w-full sm:w-32 lg:w-40 h-32 sm:h-32 lg:h-40 flex-shrink-0 border border-gray-200 rounded-lg overflow-hidden mx-auto sm:mx-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 128px, 160px"
                  />
                </div>
                <div className="flex-1 min-w-0 w-full lg:w-auto">
                  <div className="mb-2">
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-black mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <p className="text-xl sm:text-2xl font-bold text-black mb-4 lg:mb-0">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
                  <div className="flex items-center justify-between sm:justify-start border-2 border-black rounded-lg w-full sm:w-auto">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 sm:px-4 py-2 hover:bg-gray-100 transition-colors font-bold text-lg"
                    >
                      −
                    </button>
                    <span className="px-4 sm:px-6 py-2 min-w-[3rem] sm:min-w-[4rem] text-center font-semibold text-base sm:text-lg border-x-2 border-black">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 sm:px-4 py-2 hover:bg-gray-100 transition-colors font-bold text-lg"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="text-left sm:text-right">
                      <p className="text-lg sm:text-2xl font-bold text-black">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-black hover:text-red-600 font-semibold uppercase text-xs sm:text-sm tracking-wide border-b-2 border-transparent hover:border-red-600 transition-all whitespace-nowrap"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-black text-white p-6 sm:p-8">
            <div className="flex justify-between items-center mb-4 sm:mb-6 pb-4 border-b border-gray-700">
              <span className="text-xl sm:text-2xl font-semibold uppercase tracking-wide">
                Total:
              </span>
              <span className="text-2xl sm:text-3xl font-bold">
                ${getTotalPrice().toFixed(2)}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href="/"
                className="flex-1 text-center bg-white text-black px-4 sm:px-6 py-3 sm:py-4 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold uppercase text-xs sm:text-sm tracking-wider border-2 border-white"
              >
                Continue Shopping
              </Link>
              <button className="flex-1 bg-white text-black px-4 sm:px-6 py-3 sm:py-4 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold uppercase text-xs sm:text-sm tracking-wider border-2 border-white">
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

