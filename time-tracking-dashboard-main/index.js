const dailyEl = document.getElementById('daily');
const monthlyEl = document.getElementById("monthly");
const weeklyEl = document.getElementById("weekly")

//work dom 
const currentWorkHrsEl = document.getElementById("stat1-current-hrs");
const previousWorkHrsEl = document.getElementById("start1-previous-hrs");

//play dom
const currentPlayHrsEl = document.getElementById("stat2-current-hrs");
const previousPlayHrsEl = document.getElementById("start2-previous-hrs");

//study dom
const currentStudyHrsEl = document.getElementById("stat3-current-hrs");
const previousStudyHrsEl = document.getElementById("start3-previous-hrs");

// Exercise dom
const currentExerciseHrsEl = document.getElementById("stat4-current-hrs");
const previouseExerciseHrsEl = document.getElementById("start4-previous-hrs");

//social dom
const currentSocialHrsEl = document.getElementById("stat5-current-hrs");
const previouseSocialHrsEl = document.getElementById("start5-previous-hrs");

//self care dom
const currentCareHrsEl = document.getElementById("stat6-current-hrs");
const previouseCareHrsEl = document.getElementById("start6-previous-hrs");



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






async function getDailyReports(){
  const data = await getReport();
  if(!data) return;
  currentWorkHrsEl.textContent = data[0].timeframes.daily.current +"hrs";
  previousWorkHrsEl.textContent = "Today " + "-" + data[0].timeframes.daily.previous + "hrs"
  currentPlayHrsEl.textContent = data[1].timeframes.daily.current +"hrs";
  previousPlayHrsEl.textContent = "Today " + "-" + data[1].timeframes.daily.previous + "hrs"
   currentStudyHrsEl.textContent = data[2].timeframes.daily.current +"hrs";
  previousStudyHrsEl.textContent = "Today " + "-" + data[2].timeframes.daily.previous + "hrs"
   currentExerciseHrsEl.textContent = data[3].timeframes.daily.current +"hrs";
  previouseExerciseHrsEl.textContent = "Today " + "-" + data[3].timeframes.daily.previous + "hrs"
  currentSocialHrsEl.textContent = data[4].timeframes.daily.current +"hrs";
  previouseSocialHrsEl.textContent = "Today " + "-" + data[4].timeframes.daily.previous + "hrs"
  currentCareHrsEl.textContent = data[5].timeframes.daily.current +"hrs";
  previouseCareHrsEl.textContent = "Today " + "-" + data[5].timeframes.daily.previous + "hrs"
}

async function getMonthlyReports(){
  const data = await getReport();
  if(!data) return;
  currentWorkHrsEl.textContent = data[0].timeframes.monthly.current +"hrs";
  previousWorkHrsEl.textContent = "Last Month " + "-" + data[0].timeframes.monthly.previous + "hrs"
  currentPlayHrsEl.textContent = data[1].timeframes.monthly.current +"hrs";
  previousPlayHrsEl.textContent = "Last Month  " + "-" + data[1].timeframes.monthly.previous + "hrs"
   currentStudyHrsEl.textContent = data[2].timeframes.monthly.current +"hrs";
  previousStudyHrsEl.textContent = "Last Month  " + "-" + data[2].timeframes.monthly.previous + "hrs"
   currentExerciseHrsEl.textContent = data[3].timeframes.monthly.current +"hrs";
  previouseExerciseHrsEl.textContent = "Last Month  " + "-" + data[3].timeframes.monthly.previous + "hrs"
  currentSocialHrsEl.textContent = data[4].timeframes.monthly.current +"hrs";
  previouseSocialHrsEl.textContent = "Last Month  " + "-" + data[4].timeframes.monthly.previous + "hrs"
  currentCareHrsEl.textContent = data[5].timeframes.monthly.current +"hrs";
  previouseCareHrsEl.textContent = "Last Month  " + "-" + data[5].timeframes.monthly.previous + "hrs"
}





dailyEl.addEventListener("click",async()=> {
 const dailyReport = await getDailyReports();
 if(!dailyReport) return;
 
 console.log(dailyReport);
 return dailyReport;
})

monthlyEl.addEventListener("click",async()=> {
 const monthlyReport = await getMonthlyReports();
 if(!monthlyReport) return;
 
 console.log(monthlyReport);
 return monthlyReport;
})


