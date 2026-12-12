import type { Motorcycle } from "../../lib/definitions";

type MotorcycleProps ={
  bike:Motorcycle
}

export default function MotorCycleCard({bike}:MotorcycleProps){
  return(
    <section className="max-w-4xl  rounded-md shadow-md ">
     <div className="relative">
  <img className="h-80 w-170 object-cover rounded-t-md" src={bike.image_url} alt={bike.name} />
  <span className="absolute top-4 right-3 rounded-full bg-orange-500 px-6 py-1 text-white font-semibold">
    {bike.year}
  </span>
</div>
      <div className="mt-5 p-4 ">
        <div className="flex justify-between text-center">
           <h2 className="text-2xl font-extrabold">{bike.name}</h2>
        <p className="bg-gray-200 text-center align-center px-4  h-6 pt-1 pb-1 rounded-full text-gray-700 font-semibold text-sm">{bike.manufacturer}</p>
        </div>
        
        <p className="font-semibold text-gray-600">{bike.category}</p>
        <p className="font-medium mt-2 text-gray-600 border-b pb-3 ">{bike.description}</p>
       <div className="flex mt-3 justify-between">
         <p className="text-orange-600 text-2xl font-extrabold">${bike.price}</p>
        <button className="bg-orange-500 px-2 rounded-md text-white font-medium">View Details</button>
       </div>
        
      
      </div>
      
        

    </section>
  )

}