import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import banner from "../assets/tshirt.jpg";

export default function Home() {
  return (
    <div className="pt-16">
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img src={banner} alt="Banner" className="w-full h-[400px] object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome to StyleAura</h1>
          <p className="text-lg mb-6">Trendy Clothes for Everyone</p>
          <Link
            to="/shop"
            className="bg-white text-blue-500 px-6 py-3 rounded font-semibold hover:bg-gray-200"
          >
            Shop Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
