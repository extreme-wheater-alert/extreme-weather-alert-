//weatherAPI integration
async function getData (){

 try{

   const City = document.getElementById("area-search").value;

   if (City === "") {

    alert("Please enter a city")

       return;
}
   const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=342bc445b42d4fe99c3120622262212&q=${City}&days=3`)

   if (!response.ok ){
    alert("City not find")
    return
   }
   console.log(response.status, response.ok);
   const data = await response.json()

   if (data.location.name !== City){
    alert("city not find. please enter aa valid city")

        return
   }
   const temperature = data.current.temp_c;
   const condition = data.current.condition.text
   const humidity = data.current.humidity
   const wind_kph = data.current.wind_kph



document.getElementById("Temperature").innerText = `Temperature ${temperature}℃`;
document.getElementById("humidity").innerText = `Humidity ${humidity}%`;
document.getElementById("windSpeed").innerText = `Wind Speed ${wind_kph} km/h`;
document.getElementById("Condition").innerText = `Condition ${condition}`;


} catch (error){
   console.log(error)

 };
 };
document.getElementById("search-form").addEventListener("submit", function(event){
    event.preventDefault();
    getData();
})

