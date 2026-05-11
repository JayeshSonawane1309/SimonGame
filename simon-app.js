let gameStared = false ;
let userSeq = [] ;
let gameSeq = [] ;
let level = 0 ;
let h3 = document.querySelector("h3");
let colorArray = ["col1","col2","col3","col4"];
let highScore = 0 ;

document.addEventListener("keypress",function(){
    if(gameStared==false){
        alert("Game Started");
        gameStared=true;
        levelUp();
    }
});

function levelUp(){
    userSeq = [] ;
    level+=1;
    h3.innerHTML = `Level ${level}`;
    let randInd = Math.floor(Math.random()*4);
    // console.log(randInd);
    let randColor = colorArray[randInd];
    let randBut = document.querySelector(`.${randColor}`);
    GameflashBtn(randBut);
    gameSeq.push(randColor);
    console.log(gameSeq);
}

function GameflashBtn(btn){
    btn.classList.add("gflash");
    setTimeout(() => {
        btn.classList.remove("gflash");
    }, 800);
}
function UserflashBtn(btn){
    btn.classList.add("uflash");
    setTimeout(() => {
        btn.classList.remove("uflash");
    }, 500);
}
function btnPress(){
    let btn = this.getAttribute("id");
    UserflashBtn(this);
    userSeq.push(btn);
    console.log(userSeq);
    levelUpgrade(userSeq.length - 1);
}

let buttons = document.querySelectorAll(".box");
for(btn of buttons){
    btn.addEventListener("click",btnPress);
}

function levelUpgrade(index){
    if(userSeq[index] === gameSeq[index]){
        if(userSeq.length === gameSeq.length){
            setTimeout(() => {
                levelUp();
            }, 1000);
        }
    }
    else{
        if(highScore<level){
            highScore = level ;
        }
        h3.innerHTML = `Game Over!<br>Your scored is ${level}<br>You high scored is ${highScore}<br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor = "#548687";
        }, 300);
        reset();
    }
}

function reset(){
    gameStared = false ;
    level = 0 ;
    userSeq = [] ;
    gameSeq = [] ;
}