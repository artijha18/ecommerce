import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();

  return (
    <div className="pt-20 p-6">
      <h1 className="text-2xl font-bold">Product Details - ID: {id}</h1>
      <p className="mt-4 text-gray-700">Here will be product details.</p>
    </div>
  );
}
