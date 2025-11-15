import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  return (
    <div className="pt-20 p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between border p-3 rounded">
              <span>{item.name} - {item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between mt-6">
            <button onClick={clearCart} className="bg-gray-300 px-4 py-2 rounded">
              Clear Cart
            </button>
            <Link to="/checkout" className="bg-blue-500 text-white px-4 py-2 rounded">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
