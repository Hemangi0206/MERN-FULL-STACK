import { useState } from "react";
import { FiHeart, FiShoppingBag } from "react-icons/fi";

const perfumes = [
  {
    id: 1,
    brand: "CHANEL",
    name: "COCO MADEMOISELLLE",
    type: "Eau de Parfum",
    price: 12499,
    rating: 4.9,
    reviews: "2.4k",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=90",
  },
  {
    id: 2,
    brand: "DIOR",
    name: "SAUVAGE ELIXIR",
    type: "Extrait de Parfum",
    price: 14850,
    rating: 4.8,
    reviews: "1.8k",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=90",
  },
  {
    id: 3,
    brand: "TOM FORD",
    name: "BLACK ORCHID",
    type: "Eau de Parfum",
    price: 16990,
    rating: 4.7,
    reviews: "986",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=90",
  },
  {
    id: 4,
    brand: "YVES SAINT LAURENT",
    name: "LIBRE",
    type: "Eau de Parfum",
    price: 11999,
    rating: 4.8,
    reviews: "1.5k",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=90",
  },
  {
    id: 5,
    brand: "GUCCI",
    name: "BLOOM",
    type: "Eau de Parfum",
    price: 10550,
    rating: 4.6,
    reviews: "742",
    image:
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?auto=format&fit=crop&w=900&q=90",
  },
  {
    id: 6,
    brand: "JO MALONE LONDON",
    name: "WOOD SAGE & SEA SALT",
    type: "Cologne",
    price: 13750,
    rating: 4.9,
    reviews: "3.1k",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=90",
  },
];

const Products = () => {
  const [wishlist, setWishlist] = useState([]);
  const [bag, setBag] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((productId) => productId !== id)
        : [...current, id],
    );
  };

  const addToBag = (id) => {
    setBag((current) => (current.includes(id) ? current : [...current, id]));
  };

  return (
    <main className="min-h-screen bg-[#f4f1ec] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 border-b border-[#d9d2c8] pb-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#9a7b55]">
            The perfume edit
          </p>
          <div className="flex items-end justify-between gap-4">
            <h1 className="font-serif text-4xl text-[#181818] sm:text-5xl">
              Signature Scents
            </h1>
            <p className="hidden text-sm text-[#686868] sm:block">
              {perfumes.length} exquisite fragrances
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {perfumes.map((product) => {
            const wished = wishlist.includes(product.id);
            const inBag = bag.includes(product.id);

            return (
              <article
                key={product.id}
                className="group overflow-hidden rounded-none border border-[#ded9d1] bg-white shadow-[0_5px_16px_rgba(30,25,20,0.08)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#ece9e4]">
                  <img
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={
                      wished ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center bg-white text-[#181818] shadow-sm"
                  >
                    <FiHeart
                      size={16}
                      className={wished ? "fill-[#181818]" : ""}
                    />
                  </button>
                  <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[10px] font-semibold text-[#181818]">
                    ★ {product.rating} <span className="text-[#777]">({product.reviews})</span>
                  </span>
                </div>

                <div className="p-3">
                  <p className="truncate text-[9px] font-bold uppercase tracking-[0.16em] text-[#9a7b55]">
                    {product.brand}
                  </p>
                  <h2 className="mt-1 line-clamp-2 min-h-10 font-serif text-sm tracking-wide text-[#181818]">
                    {product.name}
                  </h2>
                  <p className="mt-1 truncate text-[9px] uppercase tracking-[0.12em] text-[#777]">
                    {product.type}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#181818]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                    <button
                      type="button"
                      onClick={() => addToBag(product.id)}
                      className={`flex h-8 items-center gap-1 px-2 text-[9px] font-bold uppercase tracking-[0.08em] transition ${
                        inBag
                          ? "bg-[#2e5b45] text-white"
                          : "bg-[#181818] text-white hover:bg-[#9a7b55]"
                      }`}
                    >
                      <FiShoppingBag size={13} />
                      {inBag ? "Added" : "Add to bag"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Products;
