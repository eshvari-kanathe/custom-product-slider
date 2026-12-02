
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useShop();

  const isFavorite = wishlist.includes(product.id);
  const rating = product.rating?.rate;
  const ratingCount = product.rating?.count;

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <button
          type="button"
          className={`wishlist-button ${
            isFavorite ? "active" : ""
          }`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            isFavorite
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-pressed={isFavorite}
        >
          <Heart
            size={19}
            strokeWidth={1.8}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-details">
        <p className="category">{product.category}</p>

        <h3 className="product-title" title={product.title}>
          {product.title}
        </h3>

        <div className="product-rating">
          {rating != null ? (
            <>
              <Star size={15} fill="currentColor" />
              <span>{rating.toFixed(1)}</span>
              <span className="rating-count">
                ({ratingCount ?? 0} reviews)
              </span>
            </>
          ) : (
            <span className="no-rating">No reviews yet</span>
          )}
        </div>

        <div className="product-footer">
          <p className="price">
            ${Number(product.price).toFixed(2)}
          </p>

          <button
            type="button"
            className="add-button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={18} strokeWidth={2} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
