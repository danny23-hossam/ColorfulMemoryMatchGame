let cards = document.getElementById("game");
let start = false;
let countclicks = [];
let score=document.getElementById("score");
let scoring=0;
let time=document.getElementById("time");
timing=30;

gaming = {
    colors: ['red','green','blue','orange','blueviolet','aqua'],
    selected: [false,false,false,false,false,false,false,false,false,false,false,false],
    count: [0,0,0,0,0,0],
    assigned: [] 
};


function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function game() {
   

    start = !start;
   
    cards.innerHTML = "";
    countclicks = [];
    gaming.count = [0,0,0,0,0,0]; 
    gaming.selected.fill(false);
    



    if (start === true) {
      
        

     let intervalid= setInterval(function(){

        if(start===false){
            timing=31;
            start=false;
            clearInterval(intervalid);
             cards.style.display="none";
      timing=30;
        }
        if(scoring===12){
              alert("you won");
            timing=31;
            start=false;
            scoring=0;
            score.innerHTML="Score:0";
           
            clearInterval(intervalid);
             cards.style.display="none";
      timing=31;
     
        }
            timing--;
      console.log(timing);
            if(timing===0){
                
      clearInterval(intervalid);
      cards.style.display="none";
      timing=30;
      
            alert(`Game finished! Your Score is ${scoring}`);

           
          

}
time.textContent=`Time:${timing}`


            },1000);

           

        cards.style.display = "grid";

       
        gaming.assigned = shuffle([...gaming.colors, ...gaming.colors]);

        for (let i = 0; i < 12; i++) {
            const div = document.createElement("div");
            div.textContent = "??";
            div.classList.add("card");
            div.onclick = () => adjustcolors(div, i);
            cards.appendChild(div);
        }
    } else {
        scoring=0;
        score.textContent="Score:0"
        cards.style.display = "none";
       
       
    }


   
}

function adjustcolors(div, index) {
     if (!start) return;
    
    if (gaming.selected[index]) return;

    let color = gaming.assigned[index];
    div.classList.add(`clicked-${color}`);
    div.textContent = "";
    gaming.selected[index] = true;

    countclicks.push({ index, div, color });
    checkpoint(countclicks);
}

function checkpoint(count) {
    if (count.length === 2) {
        if (count[0].color === count[1].color) {
            console.log("equal");
            countclicks = []; 
            scoring=scoring+2;
            score.textContent=`Score:${scoring}`;

        } else {
            console.log("Zero");
            setTimeout(() => { 
                count.forEach(c => {
                    c.div.classList.remove(`clicked-${c.color}`);
                    c.div.textContent = "??";
                    gaming.selected[c.index] = false;
                });
                countclicks = [];
            }, 800);
        }
    }
}
  

