import { useEffect, useState } from "react";

export const useDebounce = (value: any, delay: number) => {
   const [debounceValue, setDebounceValue] = useState(value);

   useEffect(()=>{
    const timeOutId=setTimeout(() => {
        setDebounceValue(value);
    }, delay)

    return () => {
        clearTimeout(timeOutId);
    }
   },[value])

   return debounceValue;
}