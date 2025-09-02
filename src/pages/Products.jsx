import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectHasInCart } from "../features/cart/cartSlice";

const CATEGORIES = ["Indoor", "Outdoor", "Succulent"];

const PLANTS = [
  { id: "p1", name: "Monstera Deliciosa", price: 18.5, category: "Indoor", image: "https://images.pexels.com/photos/3125195/pexels-photo-3125195.jpeg" },
  { id: "p2", name: "Snake Plant", price: 12.0, category: "Indoor", image: "https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg" },
  { id: "p3", name: "Aloe Vera", price: 10.0, category: "Succulent", image: "https://images.pexels.com/photos/904621/pexels-photo-904621.jpeg" },
  { id: "p4", name: "Jade Plant", price: 14.0, category: "Succulent", image: "https://images.pexels.com/photos/2894950/pexels-photo-2894950.jpeg" },
  { id: "p5", name: "Areca Palm", price: 25.0, category: "Outdoor", image: "https://images.pexels.com/photos/3126442/pexels-photo-3126442.jpeg" },
  { id: "p6", name: "Fiddle Leaf Fig", price: 28.0, category: "Indoor", image: "https://images.pexels.com/photos/5726036/pexels-photo-5726036.jpeg" },
];

export default function Products() {
  const [activeCat, setActiveCat] = useState("All");
  const dispatch = useDispatch();

  const filtered = activeCat === "All" ? PLANTS : PLANTS.filter((p) => p.category === activeCat);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">Houseplants</h2>

      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setActiveCat("All")}
          className={`px-4 py-2 rounded-full ${activeCat === "All" ? "bg-green-200" : "bg-gray-100"}`}
        >
          All
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={`px-4 py-2 rounded-full ${activeCat === c ? "bg-green-200" : "bg-gray-100"}`}
          >
            {c}
          </button>
        ))}
      </div>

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

  return (
    <div className="border rounded-xl overflow-hidden shadow hover:shadow-lg flex flex-col">
      <img src={product.image} alt={product.name} className="h-48 object-cover w-full" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-gray-700 mb-4">${product.price.toFixed(2)}</p>
        <button
          onClick={() => dispatch(addToCart(product))}
          disabled={inCart}
          className={`mt-auto px-4 py-2 rounded-lg text-white ${inCart ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
        >
          {inCart ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
