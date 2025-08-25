let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newganmebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; //playerX and playerO

//2d Array

// let arr2 = [
//     [1,2,3],
//     [4,6,7],
//     [8,9,11],
// ]
let count = 0;
const winPatterns = [
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]
const resetgame = () =>{
    turnO = true;
    count = 0;
    enableboxes();
    msgcontainer.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("The box was Clicked");
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;
        checkWinner();
    });
});
const disableboxes =()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableboxes =()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (Winner) => {
    msg.innerText = `Congratualtions, winner is ${Winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkWinner = ()=>{
    for(let pattern of winPatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;

        if(posval1!="" && posval2!="" && posval3!=""){
            if(posval1 === posval2 && posval2===posval3){
                console.log("Winner",posval1);
                showWinner(posval1);
            }
        }
    }
    if(count === 9 ){
        msg.innerText = "It Is A Draw!";
        msgcontainer.classList.remove("hide");
        disableboxes();
    }
}


newganmebtn.addEventListener("click", resetgame);
reset.addEventListener("click",resetgame);
