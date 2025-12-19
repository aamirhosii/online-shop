import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-black text-white min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&q=90"
            alt="Fashion Hero"
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-6 tracking-tight">
            ELEVATE
          </h1>
          <p className="text-xl md:text-3xl text-gray-200 font-light tracking-wider mb-4">
            Where Style Meets Sophistication
          </p>
          <p className="text-lg md:text-xl text-gray-300 font-light mb-10 max-w-2xl mx-auto">
            Discover curated collections of premium fashion that elevate your everyday style
          </p>
          <div className="mt-10">
            <a
              href="#products"
              className="inline-block bg-white text-black px-10 py-5 rounded-lg hover:bg-gray-200 transition-all duration-200 font-semibold uppercase text-sm tracking-widest shadow-lg hover:shadow-xl"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-black mb-4 tracking-tight">
            Our Collection
          </h2>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}

