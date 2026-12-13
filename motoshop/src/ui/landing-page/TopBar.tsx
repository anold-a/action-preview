
import Search from "./Search"

type TopBarProps ={
  query:string;
  onQueryChange:(value:string) => void;
}

export default  function TopBar({query,onQueryChange}:TopBarProps){

  return (
    <section className="bg-topbar p-5 flex flex-col md:flex-row text-center justify-between">
      <div className="flex align-center text-center gap-1">
       <img src="/motoshop-bike-icon.svg" alt="motoshop-LOGO" className="h-7 w-7" />
      <h1 className="text-white text-4xl font-extrabold">MotoShop</h1>
      </div>
      <Search value={query} onChange={onQueryChange} />
    </section>
  )

}