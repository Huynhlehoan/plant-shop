import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setCart,
  increase,
  decrease,
  removeItem,
  selectItemsArray,
  selectTotalQuantity,
  selectTotalCost,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const items = useSelector(selectItemsArray);
  const totalQty = useSelector(selectTotalQuantity);
  const totalCost = useSelector(selectTotalCost);
  const dispatch = useDispatch();

  // load cart từ backend khi vào trang
  useEffect(() => {
    fetch("http://127.0.0.1:8000/cart")
      .then((res) => res.json())
      .then((data) => {
        dispatch(setCart(data.items)); // đồng bộ Redux
      })
      .catch((err) => console.error("Error fetching cart:", err));
  }, [dispatch]);

  const handleIncrease = async (id) => {
    const res = await fetch(`http://127.0.0.1:8000/cart/increase/${id}`, {
      method: "POST",
    });
    const data = await res.json();
    dispatch(setCart(data.cart));
  };

  const handleDecrease = async (id) => {
    const res = await fetch(`http://127.0.0.1:8000/cart/decrease/${id}`, {
      method: "POST",
    });
    const data = await res.json();
    dispatch(setCart(data.cart));
  };

  const handleRemove = async (id) => {
    const res = await fetch(`http://127.0.0.1:8000/cart/remove/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    dispatch(setCart(data.cart));
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">Shopping Cart</h2>

      <div className="flex justify-between mb-4">
        <div>
          Total items: <strong>{totalQty}</strong>
        </div>
        <div>
          Total cost: <strong>${totalCost.toFixed(2)}</strong>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-600">
          Your cart is empty.{" "}
          <Link to="/products" className="text-green-600 underline">
            Continue shopping
          </Link>
          .
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((it) => (
            <div
              key={it.id}
              className="grid grid-cols-[80px_1fr_80px_80px_80px] gap-4 items-center border rounded p-3 bg-white"
            >
              <img
                src={it.image}
                alt={it.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h4 className="font-bold">{it.name}</h4>
                <div>Unit price: ${it.price.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDecrease(it.id)}
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>
                <span>{it.qty}</span>
                <button
                  onClick={() => handleIncrease(it.id)}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
              </div>
              <div className="font-bold">
                ${(it.qty * it.price).toFixed(2)}
              </div>
              <button
                onClick={() => handleRemove(it.id)}
                className="px-2 py-1 bg-red-200 rounded hover:bg-red-300"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-between mt-6">
        <Link
          to="/products"
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Continue Shopping
        </Link>
        <button
          onClick={() => alert("Checkout – Coming Soon!")}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
