
import Search from "./landing-page/Search"

export default  function TopBar(){

  return (
    <section className="bg-topbar p-5 flex flex-col md:flex-row text-center justify-between">
      <div className="flex align-center text-center gap-1">
       <img src="/motoshop-bike-icon.svg" alt="motoshop-LOGO" className="h-7 w-7" />
      <h1 className="text-white text-4xl font-extrabold">MotoShop</h1>
      </div>
      <Search />
    </section>
  )

}