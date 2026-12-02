
import { useMemo, useState } from "react";
import { Heart } from "lucide-react";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import ProductSlider from "./components/ProductSlider";
import CartModal from "./components/CartModal";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

import { ShopProvider, useShop } from "./context/ShopContext";
import { useProducts } from "./hooks/useProducts";

function ShopPage() {
  const { products, loading, error } = useProducts();
  const { wishlist } = useShop();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [cartOpen, setCartOpen] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesWishlist =
        !showWishlist || wishlist.includes(product.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesWishlist
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "rating") {
      result.sort(
        (a, b) =>
          (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    }

    return result;
  }, [products, search, category, sort, showWishlist, wishlist]);

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
        onShowWishlist={() => {
          setShowWishlist((current) => !current);
          window.scrollTo({ top: 500, behavior: "smooth" });
        }}
      />

      <main>
        <div id="featured">
          <ProductSlider products={products} />
        </div>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>
                {showWishlist ? "Your Wishlist" : "Special Products For You"}
              </h2>
            </div>

            <span>{filteredProducts.length} products</span>
          </div>

          <div className="filter-bar">
            <label>
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Sort by
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </label>

            {showWishlist && (
              <button
                className="clear-filter"
                onClick={() => setShowWishlist(false)}
              >
                <Heart size={16} />
                Show all products
              </button>
            )}
          </div>

          {loading && (
            <p className="message">Loading products...</p>
          )}

          {error && !loading && (
            <div className="message error-message">
              <p>{error}</p>
              <button
                className="add-button retry-button"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="message">
              {showWishlist
                ? "Your wishlist is empty. Tap a heart to save a product."
                : "No products found. Try changing your search or filters."}
            </p>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="product-list">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </section>
      </main>
      <div id="newsletter">
        <Newsletter/>
      </div>

      <div id="about">
        <Footer />
      </div>

      <CartModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <ShopPage />
    </ShopProvider>
  );
}
