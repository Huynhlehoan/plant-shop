import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectHasInCart } from "../features/cart/cartSlice";

const CATEGORIES = ["Indoor", "Outdoor", "Succulent"];

export default function Products() {
  const [activeCat, setActiveCat] = useState("All");
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  // Gọi API lấy danh sách sản phẩm
  useEffect(() => {
    fetch("http://127.0.0.1:8000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const filtered =
    activeCat === "All"
      ? products
      : products.filter((p) => p.category === activeCat);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">Houseplants</h2>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveCat("All")}
          className={`px-4 py-2 rounded-full ${
            activeCat === "All" ? "bg-green-200" : "bg-gray-100"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={`px-4 py-2 rounded-full ${
              activeCat === c ? "bg-green-200" : "bg-gray-100"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} dispatch={dispatch} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, dispatch }) {
  const inCart = useSelector(selectHasInCart(product.id));

const handleAdd = async () => {
  await fetch(`http://127.0.0.1:8000/cart/add/${product.id}`, {
    method: "POST",
  });
  dispatch(addToCart(product)); // đồng bộ Redux local
};


  return (
    <div className="border rounded-xl p-4 shadow">
      <img src={product.image} alt={product.name} className="h-48 w-full object-cover"/>
      <h3 className="text-xl font-bold">{product.name}</h3>
      <p className="text-gray-700 mb-4">${product.price.toFixed(2)}</p>
      <button
        onClick={handleAdd}
        disabled={inCart}
        className={`px-4 py-2 rounded-lg text-white ${
          inCart ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {inCart ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}

