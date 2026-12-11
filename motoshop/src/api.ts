import type {Motorcycle}  from "./types/category";

export async function fetchMotorcycles(): Promise<Motorcycle[]>{
  const response = await fetch("https://cdn.freecodecamp.org/curriculum/labs/data/motorcycle-shop/motorcycles.json");
  if(!response.ok){
    throw new Error("Error fetching the data");
    
  } else{
 const data = await response.json();
  return data

  }
 
}