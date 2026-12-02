
import { Heart, Search, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function Header({
  search,
  setSearch,
  onOpenCart,
  onShowWishlist,
}) {
  const { cartCount, wishlist } = useShop();

  return (
    <header className="sticky top-0 z-20 flex min-h-[82px] flex-wrap items-center justify-between gap-4 border-b border-[#e9e9e5] bg-white px-[5%] py-4 md:gap-6 md:px-[6%]">
      <a
        className="shrink-0 whitespace-nowrap font-['Manrope',sans-serif] text-[23px] font-extrabold tracking-[-1.2px] text-[#242629] md:text-[27px]"
        href="#"
        aria-label="ShopEase home"
      >
        E-Commerce<span className="text-[#ed8537]">.</span>
      </a>

      <label className="order-3 flex min-h-[45px] w-full items-center gap-3 rounded-lg border border-transparent bg-[#f4f4f1] px-4 text-[#777b80] transition focus-within:border-[#e5a36e] focus-within:bg-white md:order-none md:w-[min(44%,530px)]">
        <Search size={19} className="shrink-0" />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full min-w-0 bg-transparent text-sm text-[#242629] outline-none placeholder:text-[#777b80]"
        />
      </label>

      <nav
        className="flex items-center gap-3 sm:gap-5"
        aria-label="Shopping actions"
      >
        <button
          type="button"
          onClick={onShowWishlist}
          className="flex items-center gap-1.5 whitespace-nowrap bg-transparent py-2 text-sm text-[#242629] transition hover:text-[#d86e20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed8537]"
        >
          <Heart size={20} className="shrink-0" />
          <span>Wishlist ({wishlist.length})</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className="flex items-center gap-1.5 whitespace-nowrap bg-transparent py-2 text-sm text-[#242629] transition hover:text-[#d86e20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed8537]"
        >
          <ShoppingBag size={20} className="shrink-0" />
          <span>Cart ({cartCount})</span>
        </button>
      </nav>
    </header>
  );
}
