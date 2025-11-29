
const advice=document.getElementById("advice");

const num=document.getElementById("num");
fetch("https://api.adviceslip.com/advice").then(response => {

    return response.json()
 
    }).then(data => {
 
     advice.textContent=data.slip.advice
     num.textContent=`advice #${data.slip.id}`
    })

const myDiv = document.getElementById('button');


myDiv.addEventListener('click', function() {
    // Code to execute when the div is clicked
   fetch("https://api.adviceslip.com/advice").then(response => {

   return response.json()

   }).then(data => {

    advice.textContent=data.slip.advice
     num.textContent=`advice #${data.slip.id}`
    
   })
});

