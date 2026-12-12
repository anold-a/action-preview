


//fetching data from json file 
async function getReport(){
  try {
    const response = await fetch("./data.json");
    if(!response.ok){
      throw new Error("Error fetching the data from the source")
    }
    const data = await response.json();

    return data
    
  } catch (error) {
    console.log(`Error message: ${error}`)
    
  }
}






const labels = {
  daily: "Today",
  weekly: "Last Week",
  monthly: "Last Month",
};

async function renderReport(timeframe) {
  const data = await getReport();
  if (!data) return;

  data.forEach((item, i) => {
    const { current, previous } = item.timeframes[timeframe];

    document.getElementById(`stat${i + 1}-current-hrs`).textContent = `${current}hrs`;
    document.getElementById(`start${i + 1}-previous-hrs`).textContent = `${labels[timeframe]} - ${previous}hrs`;
  });
}

["daily", "weekly", "monthly"].forEach((timeframe) => {
  document.getElementById(timeframe).addEventListener("click", () => renderReport(timeframe));
});