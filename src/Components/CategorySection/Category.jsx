import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../APIs/Productapi";
import { Link } from "react-router-dom";
import WrapperContainerComponet from "../WrapperContainer/WrapperContainerComponet";
import { ArrowRight } from "lucide-react"; // Icon for View All

const Category = () => {
    const { data, isError, isLoading } = useQuery({
        queryKey: ['Category'],
        queryFn: getCategories
    });

    if (isError) {
        return <div className="text-center text-danger py-10 font-medium">Error! Category is not loading.</div>;
    }
    if (isLoading) {
        return <div className="text-center text-text-muted py-10 font-medium animate-pulse">Loading Categories...</div>;
    }

    const limitedCategories = data.slice(0, 14);

    return (
        <WrapperContainerComponet>
            <div className="py-12">
                {/* Header Section */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-1">Shop by Category</h2>
                        <p className="text-text-muted text-sm">Find exactly what you're looking for</p>
                    </div>
                    
                    {/* View All Button/Link */}
                    <Link 
                        to="/shop" 
                        className="group flex items-center gap-2 text-brand font-semibold text-sm bg-lavender px-4 py-2 rounded-lg hover:bg-soft-purple transition-all duration-300"
                    >
                        View All 
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4 md:gap-6">
                    {limitedCategories.map((category, index) => (
                        <Link 
                            key={index} 
                            to={`/shop?category=${category.slug}`}
                            className="flex flex-col items-center p-5 bg-white rounded-2xl shadow-sm border border-border hover:shadow-lg hover:border-brand/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                        >
                            {/* Icon/Image Container */}
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-background rounded-full flex items-center justify-center mb-4 group-hover:bg-lavender transition-colors duration-300">
                                <span className="text-2xl md:text-3xl font-bold text-text-muted group-hover:text-brand transition-colors duration-300">
                                    {category.name.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            
                            {/* Category Name */}
                            <span className="text-sm font-semibold text-text-secondary text-center capitalize group-hover:text-brand transition-colors duration-300 line-clamp-2">
                                {category.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </WrapperContainerComponet>
    );
}

export default Category;