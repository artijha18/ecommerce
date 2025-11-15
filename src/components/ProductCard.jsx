import { motion } from "framer-motion";

export default function ProductCard({ product, addToCart }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="border rounded shadow-md overflow-hidden flex flex-col"
    >
      {/* Fixed aspect ratio container */}
      <div className="w-full aspect-square flex items-center justify-center bg-white p-2">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Product info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg">{product.name}</h3>
          <p className="text-gray-600 mt-1">{product.price}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
