import { useState, useEffect } from "react";
 const useFetch = (url) => {
    const [courses,setCourses] = useState(null);
    const [error,setError ] = useState(null);
    useEffect(()=> {
     fetch(url)
     .then((response) => {
         if(!response.ok){       
             throw Error("couldnot retrieve data");
         }
         return response.json();          
     })
     .then((data) => setCourses(data))
     .catch((error) => {
         setError(error.message);
  });
}, [url]);
    return [courses, error];
};
export default useFetch;
