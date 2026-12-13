
import type { Motorcycle } from "../../lib/definitions";
import { useState,useEffect,useMemo } from "react";
import MotorCycleCard from "./MotorcycleCard";
import { fetchMotorcycles } from "../../lib/api";



export default  function MotorCycleGallery({query}:{query:string}){
  const [bikes,setBikes] = useState<Motorcycle[]>([]);
  const [loading,setLoading] = useState( true);
  const [error,setError] = useState<string | null>(null)

  useEffect( () => {

    async function loadBikes(){
      try {
        const data = await fetchMotorcycles();
        setBikes(data) 
      } catch (err) {
        setError("Error mapping motorcycles")
      } finally{
        setLoading(false)
      }
    }
    

    loadBikes();

  },[])

  const filteredItems = useMemo(() => {
    const q = query.toLocaleLowerCase().trim();
    if(!q) return bikes;

    return bikes.filter((item) => item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q))

  },[bikes,query])
  if(loading) return <p className="text-white">Loading...</p>
  if (error) return <p className="text-red-400">{error}</p>
  {filteredItems.length > 0 && <p className="text-black/60">Showing <span className="text-black">{filteredItems.length}</span> motorcycles</p>}
   {filteredItems.length === 0 && <p className="text-black/60">Showing <span className="text-black">0</span> motorcycles</p>}
  return(
    <>
     <p className="px-6 text-white/60">
      Showing <span className="text-white">{filteredItems.length}</span> motorcycles
    </p>
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-2">
      {filteredItems.map((bike) => (
        <MotorCycleCard key={bike.id} bike={bike} />
      ))}

    </div>
    </>
  )
}