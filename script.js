

// async function getdata(){
//     let res= await fetch("https://randomuser.me/api/")
//     let data =await res.json()
//     console.log(data);
    
// }

// getdata()

// console.log("hello");



// async function getweather(){
//      let res= await fetch(

// async function getdata(){
//     let res= await fetch("https://randomuser.me/api/")
//     let data =await res.json()
//     console.log(data);
    
// }

// getdata()

// console.log("hello");



function chamge(){
    getweather(cityname)
}

async function getdata(){
    let res= await fetch(`

async function getdata(){
    let res= await fetch("https://randomuser.me/api/")
    let data =await res.json()
    console.log(data);
    
}

getdata()

console.log("hello");

let cityname="delhi"


async function getdata(){
    let res= await fetch(`https://api.weatherapi.com/v1/current.json?key=d19d028b617c4180b8873942252312&q=$(cityname)&aqi=yes`)
    let data =await res.json()
    console.log(data);
