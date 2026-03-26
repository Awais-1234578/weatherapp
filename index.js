const apiKey="cd9726e9bbdde14a73651fc9633d185c";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

const citylnput=document.getElementById("city-input");
const searchBtn=document.getElementById("search-btn");
const currentLocBtn=document.getElementById("current-loc-btn");
const cityName=document.getElementById("city-name");
const temperature=document.getElementById("temperature");
const description=document.getElementById("description")
const humidity=document.getElementById("humidity")
const gust=document.getElementById("gust")
const wind=document.getElementById("wind")
//function update the weather

function updateweather(data){
   cityName.innerText = `${data.name}, ${data.sys.country}`;
   temperature.innerText = `${data.main.temp}°C`;
   description.innerText= data.weather[0].description;
   humidity.innerText=` ${data.main.humidity}`;
   wind.innerText=`${data.wind.speed}km/hr`,
   wind.innerText= `${data.wind.gust}k`
   wind.innerText=`${data.wind.deg} deg`;
}
     
async function getCityWeather(){
  const city =citylnput.value
  const response = await fetch(`${apiUrl}?q=${city}&units=metric&appid=${apiKey}`);
  const data=await response.json();
  
  updateweather(data)

}

function getCurrentLocationWeather(){
  if(navigator.geolocation)

    navigator.geolocation.getCurrentPosition(position =>{
  const {latitude, longitude}=position.coords;
  fetch(`${apiUrl}?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`)
  .then(response=>response.json())
  .then(data=>updateweather(data))
  

  

  })
}
searchBtn.addEventListener("click", getCityWeather);
currentLocBtn.addEventListener("click", getCurrentLocationWeather);












































//async function loadData() {
  

  //try {
  // 
  //function loadData(){
    //const xhttp =new  httprequest()
      ///GET Request
    //xhttp.open("GET","https://ipinfo.io/161.185.160.93/geo");
    //xhttp.send();
//}

     //Convert to JSON                
    //let data = await response.json();

    //console.log(data)

  //} catch (error) {
   // console.log("Error:", error);
  //}

//};













//let array = [17, 3, 9, 10,18,20];
//for(let i=0;i<array.length;i++){
  //  for(let j=0; j<array.length -1-i; j++){
    //    if(array[j]>array[j+1]){



//let swap=array [j]
//array [j]=array [j+1] 
  //  array [j+1]=swap

    //    }
    //}
//}
//console.log(array);
//javascript
//async function loadData(){
  //  let data=await
//}
//let myPromise= new Promise((resolve,reject)=>{
//let success=true;
//if(success){
  //  resolve("task completed");
//}
//else{
  //   reject("task failed")
    //}


//});
//myPromise.then((result)=>{
//console.log(result)
//})
//.catch((error)=>{
//console.log(error)
//})
//async await
//function getData(){
  //  return new Promise((resolve)=>{
    //    setTimeout(()=>{
//resolve("data received from backend");
  //      },2000);
    //});
//}
//async function loadData(){
  //  let data=await getData();
    //console.log(data)
//}
//loadData();

//practice

//function prodata(){
//return new Promise((reject)=>{
  //  setTimeout(()=>{
//reject("server error")
  //  },4000)

//})
//}
//async function fetechData(){
  //  let data=await prodata()
    //console.log(data)
//}
//fetechData();

//
//function getData() {
 // return new Promise((resolve, reject) => {
  //  let success = false;

    //setTimeout(() => {
      //if (success) {
        //resolve("Success!");
    //  } else {
      //  reject("Something went wrong!");
      //}
    //}, 2000);
  //});
//}

//async function loadData() {
  //try {
    //let data = await getData();
    //console.log(data);
  //} catch (error) {
    //console.log(error);
  //}
//}

//loadData();

//async fetch 
 //async function getUser (){
   // try{
    //const response =await fetch("https://jsonplaceholder.typicode.com/users")
    //if(!response.ok){
      // throw new Error("Network response is not ok")
    //}
    //const data= await response.json()
    //console.log(data)
    //}catch(error){
      //  console.log("Error:",error.message)
    //}
 //}
 //getUser ()
 //question


 //console.log("Start");

//setTimeout(() => {
  //console.log("Timeout callback");
//}, 0);

//Promise.resolve().then(() => {
  //console.log("Promise microtask");
//});

//console.log("End");
//output
//start
//End
//Promise microtask
//Timeout callback



//Question: How can you use async/await to pause an async function's 
// execution for a specific duration,
//  as setTimeout does not return a Promise?
//const delay = (ms) => new Promise(resolve => setTimeout(resolve));

//async function main(){
  //console.log("Step 1");

  //await delay(8000);
  //console.log("Step 2");

  //await delay(1000);
  //console.log("Step 3");
//}
//main();
//practice question
//async function add(){
  //  let reply= await setTimeout(() => {
    //    if(!reply.ok)
      //  console.log("welcome isjs");
    //}, 9000)
//}
//add();
//function runData(){
//setTimeout(()=>{
  //  let x=5
    //if(x>=5){
      //  console.log("free")
      //}
//},9000)    
//}
//runData()
//async function getUsers(){
  //try{
  //const response=await fetch ("https://jsonplaceholder.typicode.com/users");
  //const data=await response.json()
  //console.log(data)

  //}
  //catch(error){
    //console.log(error)

  //}
//}
//getUsers()


//const jsonstring={"name":"awais","class":"msc computer science"};
//const obj =JSON.parse(jsonstring);
//console.log(obj.name)
//
//const data = '{"numbers":[1,2,3,4]}';
//const obje=JSON.parse(data);
//console.log(obje.numbers[0])