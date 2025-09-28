const buttonEl=document.getElementById("rolle-button");
const dicEl=document.getElementById("dice");
const rollHistoryEl = document.getElementById("roll-history")
let historylist=[];





function rollDice() {
  const rollResult = Math.floor(Math.random() * 6) + 1;
  console.log("Résultat du dé :", rollResult);
  const diceFace=getDiceFace(rollResult);
  dicEl.innerHTML=diceFace;
  historylist.push(rollResult);
  updatehistorylist();

}





function getDiceFace(rollResult){
    switch (rollResult){
        case 1:
            return "&#9856"
        case 2 :
            return "&#9857"
        case 3 :
            return "&#9858"
        case 4 :
            return "&#9859"
        case 5 :
            return "&#9860"
        case 6 :
            return "&#9861"
        default :
            return ""   
    }
    
}
function updatehistorylist(){
    rollHistoryEl.innerHTML="";
    for(let i=0;i<historylist.length;i++){
        const listitem=document.createElement("li")
        listitem.innerHTML=`Roll ${i+1}: <span>${getDiceFace(
            historylist[i]
        )}<span> `;
        rollHistoryEl.appendChild(listitem);
    }
}

buttonEl.addEventListener("click",()=>{
    dicEl.classList.add("roll-animation");
     setTimeout(()=>{
        dicEl.classList.remove("roll-animation");
     },1000)
     rollDice();
    

});