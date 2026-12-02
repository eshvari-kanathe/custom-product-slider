
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProductSlider({ products }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featuredProducts = products.slice(0, 5);

  useEffect(() => {
    if (featuredProducts.length < 2) return;

    const timer = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % featuredProducts.length
      );
    }, 3500);

    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  if (featuredProducts.length === 0) return null;

  const product = featuredProducts[activeIndex];

  function previousSlide() {
    setActiveIndex((current) =>
      (current - 1 + featuredProducts.length) %
      featuredProducts.length
    );
  }

  function nextSlide() {
    setActiveIndex((current) =>
      (current + 1) % featuredProducts.length
    );
  }

  return (
    <section className="featured-section">
      <button
        className="slider-arrow slider-prev"
        onClick={previousSlide}
        aria-label="Previous product"
      >
        <ArrowLeft />
      </button>

      <div className="slide-content" key={product.id}>
        <div className="slide-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="slide-details">
          <p className="category">{product.category}</p>
          <h2>{product.title}</h2>
          <p className="price">${product.price.toFixed(2)}</p>
        </div>
      </div>

      <button
        className="slider-arrow slider-next"
        onClick={nextSlide}
        aria-label="Next product"
      >
        <ArrowRight />
      </button>

      <div className="slider-dots">
        {featuredProducts.map((item, index) => (
          <button
            key={item.id}
            className={index === activeIndex ? "active" : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show featured product ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
