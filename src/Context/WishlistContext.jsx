import { createContext, useContext, useState } from "react";

const MyWishListContext = createContext();

const WishListProvider = ({children})=>{
    const [wishList , setWishList] = useState([])

    return(
        <>
         <MyWishListContext.Provider value={{wishList,  setWishList}}>
            {children}
         </MyWishListContext.Provider>
        </>
    )
}

const UseWishListContext  = ()=>{
  const UseWishContext =   useContext(MyWishListContext);
  return  UseWishContext;
}

export {
    UseWishListContext,
    WishListProvider
}