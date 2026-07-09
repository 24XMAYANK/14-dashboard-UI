import PageContainer from "../components/PageContainer";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useDashboard } from "../context/DashboardContext";

export default function Products() {
  const { products, loading, error } = useDashboard();

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <PageContainer title="Products">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition"
          >

            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />

            <h2 className="font-bold mt-4 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-gray-500 mt-2">
              {product.category}
            </p>

            <p className="text-blue-600 font-bold mt-2">
              ${product.price}
            </p>

          </div>

        ))}

      </div>

    </PageContainer>
  );
}