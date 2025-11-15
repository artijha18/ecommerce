import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import onepeice from "../assets/onepiece.jpg";
import reddress from "../assets/reddress.jpg"; // example placeholder
import yellowdress from "../assets/yellow.jpg"; // example placeholder

const products = [
  { id: 1, name: "onepeice", price: "₹499", image: onepeice },
  { id: 2, name: "reddress", price: "₹999", image: reddress },
  { id: 3, name: "yellowdress", price: "₹1499", image: yellowdress },
];

export default function Shop() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="pt-20 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
}
