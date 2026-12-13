
type SearchProps = {
  value:string;
  onChange:(value:string) => void;
}


export default  function Search({value,onChange}:SearchProps){
  

  
  return (
    <section>
       <input type="text" placeholder="Search motorcycles by name...." value={value} onChange={(e) => onChange(e.target.value)} className="text-white bg-[#3b3b4f] p-1 w-120 mr-28 mt-3 md:mt-0 md:mr-0 md:w-150 h-10 px-3 rounded-md text-sm" />
    </section>
  )
}