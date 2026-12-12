
import type { Motorcycle } from "../../lib/definitions";
import { useState,useEffect } from "react";
import MotorCycleCard from "./MotorcycleCard";
import { fetchMotorcycles } from "../../lib/api";



export default  function MotorCycleGallery(){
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
  if(loading) return <p className="text-white">Loading...</p>
  if (error) return <p className="text-red-400">{error}</p>
  return(
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-2">
      {bikes .map((bike) => (
        <MotorCycleCard key={bike.id} bike={bike} />
      ))}

    </div>
  )
}