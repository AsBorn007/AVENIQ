import { useQuery } from "@tanstack/react-query";

import {getProductsByCategory} from "../APIs/Productapi.js"

const useCategory = ()=>{
    useQuery({
        queryKey:["Categories"],
        queryFn:getProductsByCategory,
    })
}

export {
    useCategory
}