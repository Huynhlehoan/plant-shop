import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalQuantity } from "../features/cart/cartSlice";

export default function Header() {
  const totalQty = useSelector(selectTotalQuantity);

  return (
    <header className="flex justify-between items-center px-6 py-4 bg-green-600 text-white sticky top-0 z-10">
      <NavLink to="/" className="text-2xl font-bold">
        Plantify
      </NavLink>
      <nav className="flex items-center gap-4">
        <NavLink to="/products" className="hover:underline">
          Products
        </NavLink>
        <NavLink to="/cart" className="flex items-center gap-1">
          🛒 <span className="bg-white text-green-600 px-2 py-0.5 rounded-full text-sm font-semibold">{totalQty}</span>
        </NavLink>
      </nav>
    </header>
  );
}
