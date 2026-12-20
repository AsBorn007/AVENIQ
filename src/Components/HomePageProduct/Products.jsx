import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../APIs/Productapi";
import Card from "../../UI/Card";
import WrapperContainerComponet from "../WrapperContainer/WrapperContainerComponet";

const FeaturedProducts = () => {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: getProducts
  });

  if (isLoading) return <div className="text-center py-10 font-medium text-text-muted">Loading featured products...</div>;
  if (isError) return <div className="text-center text-danger py-10 font-medium">Error loading products.</div>;

  const topProducts = data.products.slice(0, 8);

  return (
    <WrapperContainerComponet>
      <div className="py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-1">Popular Products</h2>
            <p className="text-text-muted text-sm">Our best-selling items this week</p>
          </div>
          <Link to="/shop" className="text-brand font-semibold text-sm hover:underline flex items-center gap-1">
            View All Products &gt;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {topProducts.map((item) => (
            <Card cardDetails={item} key={item.id} />
          ))}
        </div>
      </div>
    </WrapperContainerComponet>
  );
};

export default FeaturedProducts;