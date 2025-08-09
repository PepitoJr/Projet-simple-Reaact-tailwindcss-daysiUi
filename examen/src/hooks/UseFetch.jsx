import { useEffect, useState } from "react";


export default function UseFetch(url)
{
    const [data,setData]=useState(null);
    const [loading, setLoading] = useState(true);
    
        const fetchData= async ()=>{
            try{
                setLoading(true);

                const reponse= await fetch(url);
                if(!reponse.ok)
                {
                    throw new Error("LA recuperation des donnees ici ne fonctionne pas!");
                }
                const donnees= await reponse.json();
                setData(donnees);
            }
            catch(err)
            {
                console.log(err.message)
                setData(null);
            }
            finally
            {
                setLoading(false);
            }
        };
        useEffect(()=>{
            fetchData();
        },[url]);
        
    

    return {data,loading,refecht:fetchData}
}