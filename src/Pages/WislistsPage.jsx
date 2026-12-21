import { UseWishListContext } from "../Context/WishlistContext";
import Card from "../UI/Card";


const WislistsPage = () => {
  const { wishList } = UseWishListContext();

  return (
    <section>
      <h1>My Wishlist</h1>

      {wishList.length === 0 ? (
        <p>Abhi wishlist empty hai.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {wishList.map((product) => (
            <Card key={product.id} cardDetails={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default WislistsPage;