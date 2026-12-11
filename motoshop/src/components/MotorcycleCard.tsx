import type { Motorcycle } from "../types/category";

type MotorcycleProps ={
  bike:Motorcycle
}

export default function MotorCycleCard({bike}:MotorcycleProps){
  return(
    <section>
     <div className="relative">
  <img className="h-80 w-140 object-cover" src={bike.image_url} alt={bike.name} />
  <span className="absolute top-4 left-110 rounded-full bg-orange-500 px-6 py-1 text-white font-semibold">
    {bike.year}
  </span>
</div>
      <div>
        <h2>{bike.name}</h2>
        <p>{bike.manufacturer}</p>
        <p>{bike.category}</p>
        <p>{bike.description}</p>
        <p>{bike.price}</p>
        <button>View Details</button>
      </div>

    </section>
  )

}