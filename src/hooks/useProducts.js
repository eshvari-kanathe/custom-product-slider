
import { useEffect, useState } from "react";

const API_URL = "https://fakestoreapi.com/products";

let cachedProducts = null;
let pendingRequest = null;

export function useProducts() {
  const [products, setProducts] = useState(
    cachedProducts || []
  );
  const [loading, setLoading] = useState(!cachedProducts);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        if (!pendingRequest && !cachedProducts) {
          pendingRequest = fetch(API_URL).then((response) => {
            if (!response.ok) {
              throw new Error("Unable to load products");
            }

            return response.json();
          });
        }

        const data = cachedProducts || await pendingRequest;
        cachedProducts = data;

        if (!cancelled) {
          setProducts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        pendingRequest = null;

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  return { products, loading, error };
}
