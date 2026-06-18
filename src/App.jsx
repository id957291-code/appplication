import { useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'AI Fit Cotton Shirt',
    category: 'Fashion',
    price: 39900,
    rating: 4.8,
    image: 'https://picsum.photos/seed/ai-shirt/640/480',
    tags: ['daily', 'cotton', 'best'],
    description: 'A relaxed cotton shirt recommended for daily office and weekend outfits.',
    reviews: [
      { user: 'Mina', rating: 5, comment: 'The fit is clean and easy to match with jeans.' },
      { user: 'Jun', rating: 4, comment: 'Soft fabric and good value for the price.' },
    ],
  },
  {
    id: 2,
    name: 'Noise Cancelling Earbuds',
    category: 'Electronics',
    price: 129000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/smart-earbuds/640/480',
    tags: ['wireless', 'commute', 'new'],
    description: 'Compact earbuds with rich sound and noise control for focused listening.',
    reviews: [
      { user: 'Sora', rating: 5, comment: 'Great for subway rides and long calls.' },
      { user: 'Daniel', rating: 4, comment: 'Battery life is reliable throughout the day.' },
    ],
  },
  {
    id: 3,
    name: 'Vegan Glow Serum',
    category: 'Beauty',
    price: 28500,
    rating: 4.6,
    image: 'https://picsum.photos/seed/glow-serum/640/480',
    tags: ['vegan', 'hydrating', 'glow'],
    description: 'A lightweight serum that supports a dewy finish without a sticky feel.',
    reviews: [
      { user: 'Hyejin', rating: 5, comment: 'Absorbs quickly and layers well under makeup.' },
      { user: 'Lia', rating: 4, comment: 'My skin feels calmer after a week.' },
    ],
  },
  {
    id: 4,
    name: 'Modular Storage Shelf',
    category: 'Living',
    price: 54000,
    rating: 4.5,
    image: 'https://picsum.photos/seed/storage-shelf/640/480',
    tags: ['organizing', 'modular', 'home'],
    description: 'A clean modular shelf that adapts to small rooms, desks, and entryways.',
    reviews: [
      { user: 'Yuna', rating: 5, comment: 'Easy to assemble and looks tidy.' },
      { user: 'Minho', rating: 4, comment: 'Useful for organizing books and small devices.' },
    ],
  },
  {
    id: 5,
    name: 'Light Runner Sneakers',
    category: 'Sports',
    price: 76000,
    rating: 4.7,
    image: 'https://picsum.photos/seed/running-shoes/640/480',
    tags: ['running', 'lightweight', 'cushion'],
    description: 'Lightweight sneakers with balanced cushioning for casual runs and walks.',
    reviews: [
      { user: 'Chris', rating: 5, comment: 'Comfortable even after a long walk.' },
      { user: 'Jiwon', rating: 4, comment: 'The sole has nice bounce for daily running.' },
    ],
  },
  {
    id: 6,
    name: 'Premium Drip Coffee Set',
    category: 'Food',
    price: 18900,
    rating: 4.4,
    image: 'https://picsum.photos/seed/drip-coffee/640/480',
    tags: ['coffee', 'gift', 'blend'],
    description: 'Single-serve drip coffee packs with a bright aroma and balanced body.',
    reviews: [
      { user: 'Eun', rating: 4, comment: 'Convenient and smells great in the morning.' },
      { user: 'Alex', rating: 5, comment: 'Nice gift option for coffee lovers.' },
    ],
  },
  {
    id: 7,
    name: 'Wireless Mini Humidifier',
    category: 'Electronics',
    price: 32000,
    rating: 4.3,
    image: 'https://picsum.photos/seed/mini-humidifier/640/480',
    tags: ['wireless', 'desk', 'quiet'],
    description: 'A quiet mini humidifier designed for bedrooms, desks, and travel bags.',
    reviews: [
      { user: 'Noah', rating: 4, comment: 'Small but perfect beside my monitor.' },
      { user: 'Ara', rating: 5, comment: 'The quiet mode is useful at night.' },
    ],
  },
  {
    id: 8,
    name: 'Hotel Cotton Towel Set',
    category: 'Living',
    price: 24900,
    rating: 4.6,
    image: 'https://picsum.photos/seed/cotton-towel/640/480',
    tags: ['cotton', 'bath', 'soft'],
    description: 'Soft cotton towels with quick drying texture for everyday bathroom use.',
    reviews: [
      { user: 'Grace', rating: 5, comment: 'Thick enough and dries faster than expected.' },
      { user: 'Taeyang', rating: 4, comment: 'Good set for replacing old towels.' },
    ],
  },
  {
    id: 9,
    name: 'Smart LED Desk Lamp',
    category: 'Electronics',
    price: 45900,
    rating: 4.8,
    image: 'https://picsum.photos/seed/desk-lamp/640/480',
    tags: ['smart', 'study', 'dimming'],
    description: 'A dimmable desk lamp with warm and cool modes for study and work.',
    reviews: [
      { user: 'Irene', rating: 5, comment: 'The light modes make late work easier.' },
      { user: 'Leo', rating: 5, comment: 'Stable, minimal, and bright enough.' },
    ],
  },
  {
    id: 10,
    name: 'Daily Protein Snack Box',
    category: 'Food',
    price: 21900,
    rating: 4.2,
    image: 'https://picsum.photos/seed/protein-snack/640/480',
    tags: ['protein', 'snack', 'healthy'],
    description: 'A balanced snack box for busy afternoons, workouts, and light meals.',
    reviews: [
      { user: 'Ben', rating: 4, comment: 'Nice variety and easy to keep at the office.' },
      { user: 'Seoyoon', rating: 4, comment: 'Tastes better than most protein snacks.' },
    ],
  },
  {
    id: 11,
    name: 'Aroma Sleep Diffuser',
    category: 'Beauty',
    price: 36800,
    rating: 4.5,
    image: 'https://picsum.photos/seed/aroma-diffuser/640/480',
    tags: ['aroma', 'sleep', 'relax'],
    description: 'A compact diffuser that creates a calm mood for bedtime routines.',
    reviews: [
      { user: 'Nari', rating: 5, comment: 'The design is subtle and the mist is gentle.' },
      { user: 'Owen', rating: 4, comment: 'Good for a small bedroom.' },
    ],
  },
  {
    id: 12,
    name: 'Urban Crossbody Bag',
    category: 'Fashion',
    price: 48500,
    rating: 4.6,
    image: 'https://picsum.photos/seed/crossbody-bag/640/480',
    tags: ['bag', 'travel', 'minimal'],
    description: 'A compact crossbody bag with smart pockets for daily essentials.',
    reviews: [
      { user: 'Kevin', rating: 5, comment: 'Fits wallet, phone, keys, and earbuds nicely.' },
      { user: 'Jae', rating: 4, comment: 'Lightweight and comfortable for weekend trips.' },
    ],
  },
]

const categories = ['All', ...new Set(products.map((product) => product.category))]

const priceRanges = [
  { label: 'All prices', min: 0, max: Infinity },
  { label: 'Under KRW 10,000', min: 0, max: 10000 },
  { label: 'KRW 10,000 - 50,000', min: 10000, max: 50000 },
  { label: 'KRW 50,000 - 100,000', min: 50000, max: 100000 },
  { label: 'Over KRW 100,000', min: 100000, max: Infinity },
]

const sortOptions = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Lowest price', value: 'price-low' },
  { label: 'Highest price', value: 'price-high' },
  { label: 'Top rated', value: 'rating' },
  { label: 'Most reviews', value: 'reviews' },
]

const formatPrice = (price) => `KRW ${price.toLocaleString('ko-KR')}`

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0])
  const [selectedSort, setSelectedSort] = useState(sortOptions[0].value)
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredProducts = products.filter((product) => {
    const searchableText = [product.name, product.description, ...product.tags]
      .join(' ')
      .toLowerCase()
    const matchesSearch =
      !normalizedSearchTerm || searchableText.includes(normalizedSearchTerm)
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory
    const matchesPrice =
      product.price >= selectedPriceRange.min && product.price < selectedPriceRange.max

    return matchesSearch && matchesCategory && matchesPrice
  })
  const sortedProducts = [...filteredProducts].sort((firstProduct, secondProduct) => {
    if (selectedSort === 'price-low') {
      return firstProduct.price - secondProduct.price
    }

    if (selectedSort === 'price-high') {
      return secondProduct.price - firstProduct.price
    }

    if (selectedSort === 'rating') {
      return secondProduct.rating - firstProduct.rating
    }

    if (selectedSort === 'reviews') {
      return secondProduct.reviews.length - firstProduct.reviews.length
    }

    return firstProduct.id - secondProduct.id
  })

  return (
    <main className="shop-app">
      <header className="site-header">
        <div>
          <p className="eyebrow">AI Shopping Curator</p>
          <h1>Smart product picks for every shopping mood</h1>
        </div>
        <nav className="header-actions" aria-label="Quick menu">
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <button type="button">Cart</button>
        </nav>
      </header>

      <section className="search-section" aria-label="Product search">
        <div className="search-copy">
          <span>Today's recommendations</span>
          <strong>Search products by name, description, or tag in real time.</strong>
        </div>
        <form className="search-box" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            placeholder="Search for shirts, earbuds, coffee..."
            aria-label="Product keyword"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <p className="search-count">
          Showing {sortedProducts.length} of {products.length} products
        </p>
      </section>

      <section className="category-section" id="categories" aria-label="Categories">
        <div className="section-heading">
          <p className="eyebrow">Category</p>
          <h2>Browse by category</h2>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <button
              type="button"
              className={selectedCategory === category ? 'category active' : 'category'}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="price-section" aria-label="Price filter">
        <div className="section-heading">
          <p className="eyebrow">Price</p>
          <h2>Filter by price</h2>
        </div>
        <div className="price-list">
          {priceRanges.map((range) => (
            <button
              type="button"
              className={
                selectedPriceRange.label === range.label ? 'price-filter active' : 'price-filter'
              }
              key={range.label}
              onClick={() => setSelectedPriceRange(range)}
            >
              {range.label}
            </button>
          ))}
        </div>
      </section>

      <section className="product-section" id="products" aria-label="Recommended products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Recommended</p>
            <h2>
              {normalizedSearchTerm ||
              selectedCategory !== 'All' ||
              selectedPriceRange.label !== priceRanges[0].label
                ? 'Filtered products'
                : 'AI sample products'}
            </h2>
          </div>
          <label className="sort-control">
            <span>Sort</span>
            <select
              value={selectedSort}
              onChange={(event) => setSelectedSort(event.target.value)}
            >
              {sortOptions.map((option) => (
                <option value={option.value} key={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {sortedProducts.length > 0 ? (
          <div className="product-grid">
            {sortedProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <img className="product-image" src={product.image} alt={product.name} />
                <div className="product-info">
                  <div className="product-meta">
                    <span>{product.category}</span>
                    <strong>Rating {product.rating.toFixed(1)}</strong>
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="tag-list" aria-label={`${product.name} tags`}>
                    {product.tags.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                  <div className="review-box">
                    <strong>{product.reviews.length} reviews</strong>
                    <span>{product.reviews[0].comment}</span>
                  </div>
                  <div className="product-bottom">
                    <strong>{formatPrice(product.price)}</strong>
                    <button type="button" aria-label={`Add ${product.name} to cart`}>
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <strong>No products found</strong>
            <p>Try another product name, description keyword, or tag.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
