//weatherAPI integration
async function getData (){

 try{
   const response = await fetch('https://api.weatherapi.com/v1/forecast.json?key=342bc445b42d4fe99c3120622262212&q=auto:ip&days=3')
   const data =await response.json()
   const temperature = data.current.temp_c;
   const condition = data.current.condition.text
   const humidity = data.current.humidity
   const wind_kph = data.current.wind_kph

} catch (error){
   console.log(error)
 };
};
getData()