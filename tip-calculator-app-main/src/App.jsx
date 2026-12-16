import { useState } from "react"

function App() {
  const [bill,setBill] = useState(0);
  const [people,setPeople] = useState(0);


  const [tipPerPerson,setTipPerson] = useState(0);
  const [totalPerPerson,setTotalPerPerson] = useState(0)

  const handleOnclick = (tipPercent) => {
    const calculatedTip = (bill * tipPercent) / people;
    const calculateTotalPerPerson = (bill / people) + calculatedTip;

    setTipPerson(calculatedTip);
    setTotalPerPerson(calculateTotalPerPerson)
  }


  const handleReset = () => {
    setBill(0)
    setPeople(0)
   
    setTipPerson(0)
    setTotalPerPerson(0)
  }



  
  

  return (
    
      <section className="bg-green-100 ">
      <div className="flex flex-col min-h-screen items-center justify-center">
        <h2 className="text-green-900 ">SPLI<br />TTER</h2>
        <div className="bg-white h-auto rounded-md w-auto p-6  grid grid-cols-1 gap-y-3 lg:grid-cols-2 gap-2">
          <div className="flex flex-col">
           <label htmlFor="bill">Bill</label>
           <input type="number" id="bill" name="bill" className="bg-grey-200 w-auto px-3 py-1" placeholder="$" value={bill} min={0} onChange={(e) => setBill(Number(e.target.value))}/>

           <div className="mt-6 mb-8">
            <p>Select Tip %</p>
            <div className="grid grid-cols-3 gap-y-2 gap-x-2">
                <button onClick={() => handleOnclick(0.05)} className="bg-green-900 w-auto p-1 rounded-md text-white font-bold">5%</button>
                <button onClick={() => handleOnclick(0.1)} className="bg-green-900  p-1 w-auto rounded-md text-white font-bold">10%</button>
                <button onClick={() => handleOnclick(0.15)} className="bg-green-900 w-auto  p-1 rounded-md text-white font-bold">15%</button>
                <button onClick={() => handleOnclick(0.25)} className="bg-green-900 w-auto p-1 rounded-md text-white font-bold">25%</button>
                <button onClick={() => handleOnclick(0.5)} className="bg-green-900 w-auto p-1 rounded-md text-white font-bold">50%</button>
                <button className="bg-grey-200 w-auto p-1 rounded-md text-grey-500 font-bold">Custom</button>
            </div>
           </div>
            <label htmlFor="bill">Number of People</label>
            <input type="number" id="bill" name="bill" className="bg-grey-200 w-auto px-3 py-1" placeholder="$" value = {people} min={0} onChange={(e) => setPeople(Number(e.target.value))}/>

          </div>
          
          <div className="bg-green-900 p-2 flex flex-col rounded-md">
            <div className="flex justify-between mb-4 ">
              <p className="text-white">Tip Amount <br /><span className="text-grey-500">/person</span></p>
              <span className="text-3xl text-green-400 font-bold">${(Math.floor(tipPerPerson * 100) / 100).toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-30">
              <p className="text-white">Total <br /><span className="text-grey-500">/person</span></p>
              <span className="text-3xl text-green-400 font-bold">${totalPerPerson.toFixed(2)}</span>
            </div>

            <button onClick={handleReset} className="text-green-900 bg-grey-200 text-xs w-auto p-1 mb-0">RESET</button>

          </div>
          <div>

          </div>
        </div>
        </div>
        
      </section>

     
    
  )
}

export default App
