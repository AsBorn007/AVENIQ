import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../APIs/Productapi";
import Card from "../UI/Card";
import WrapperContainerComponet from "../Components/WrapperContainer/WrapperContainerComponet";

const Shop = () => {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts
  });

  if (isLoading) {
    return <div className="text-center py-10 font-medium text-text-muted">Loading products...</div>;
  }

  if (isError) {
    return <div className="text-center text-danger py-10 font-medium">Error loading products.</div>;
  }

  if (!data || !data.products) {
    return <div className="text-center py-10">No products found.</div>;
  }

  const { products } = data;

  
  

  return (
    <WrapperContainerComponet>
      <div className="py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <Card cardDetails={item} key={item.id} />
          ))}
        </div>
      </div>
    </WrapperContainerComponet>
  );
};

export default Shop;