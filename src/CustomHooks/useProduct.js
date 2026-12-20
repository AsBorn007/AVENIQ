import {
  useQuery,
} from '@tanstack/react-query'

import {getProducts} from "../APIs/Productapi.js"

const useProducts = ()=>{
    useQuery(
        {
            queryKey:['Products'],
            queryFn: getProducts,
        }
    )
}

export{
    useProducts
}
