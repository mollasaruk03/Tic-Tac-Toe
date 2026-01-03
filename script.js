let show=document.querySelector(".show");
let score_x=document.querySelector(".x-wins div");
let score_o=document.querySelector(".o-wins div");
let score_draw=document.querySelector(".draw div");

let turn=document.querySelector(".turnx");

let cells=document.querySelectorAll(".cell");

let new_game_btn=document.querySelector("#new-game-btn");
let reset_btn=document.querySelector("#reset-btn");

let win_msg=document.querySelector(".win-msg");

let game_turn_x=true;
let turn_x=true;
let move_done=0;
let score_x_value=0;
let score_o_value=0;
let score_draw_value=0;
const win_patterns=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]
// check win
function ifWin() {
  for(pos of win_patterns){
    let val1=cells[pos[0]].innerText;
    let val2=cells[pos[1]].innerText;
    let val3=cells[pos[2]].innerText;
    if(val1!="" && val2!="" && val3!=""){
      if(val1==val2 && val2==val3){
        //highlight the win cells
        cells[pos[0]].classList.add("highlight");
        cells[pos[1]].classList.add("highlight");
        cells[pos[2]].classList.add("highlight");
        return true;
      }
    }
  }
  return false;
}

// disable all button
function disableAllBtn() {
  for(let cell of cells){
    cell.disabled=true;
  }
  new_game_btn.disabled=true;
  reset_btn.disabled=true;
}
// reset the game 
function resetGame() {
  console.log("call reset game")
  move_done=0;
  for(let cell of cells){
    cell.innerText="";
    cell.disabled=false;
    cell.classList.remove("ink-blue");
    cell.classList.remove("highlight");
  }
  new_game_btn.disabled=false;
  reset_btn.disabled=false;
}

// play new game reset all including scores
function playNewGame() {
  game_turn_x=true;
  turn_x=true;
  score_x_value=0;
  score_o_value=0;
  score_draw_value=0;
  
  score_x.innerText=0;
  score_o.innerText=0;
  score_draw.innerText=0;
  showTurn();
  resetGame();
}

// show win message perform win action 
function winAction(player_name) {
  console.log("call win action");
  if(player_name=="null"){
    score_draw_value+=1;
    score_draw.innerText =score_draw_value;
    win_msg.innerText = "It's a draw!";
  } else if (player_name == "X") {
    score_x_value+=1;
    score_x.innerText = score_x_value;
    win_msg.innerText = "Congratulations! X won";
  } else {
    score_o_value+=1;
    score_o.innerText = score_o_value;
    win_msg.innerText = "Congratulations! O won";
  }
  
  show.style.display = "none";
  win_msg.style.display = "flex";
  
  setTimeout(() => {
    win_msg.style.display = "none";
    show.style.display = "flex";
    console.log("waiting");
  }, 2000);
  console.log("call reset game in win action");
  showTurn();
  resetGame();
}

// show turn
function showTurn() {
  console.log("call show turn");
  if(turn_x){
    turn.classList.remove("ink-blue");
    turn.innerText="X";
  }else{
    turn.classList.add("ink-blue");
    turn.innerText="O";
  }
}

function twoPlayer() {
  for(let cell of cells){
    cell.addEventListener("click",()=>{
      cell.disabled=true;
      move_done+=1;
      
      if(turn_x){
        cell.innerText="X";
        turn_x=false;
      }
      else{
        cell.innerText="O";
        cell.classList.add("ink-blue");
        turn_x=true;
      }
      if(move_done>4){
        if(ifWin()){
          disableAllBtn();
          let player_name= !turn_x? "X":"O";
          setTimeout(winAction,3500,player_name);
          game_turn_x=!game_turn_x;
          turn_x=game_turn_x;
          return;//showTurn() is called in winAction() so returning to block double call of showTurn();
        }else if (move_done===9) {//if draw
          disableAllBtn();
          setTimeout(winAction,3500,"null");//if draw pass null to winAction
          game_turn_x=!game_turn_x;
          turn_x=game_turn_x;
          return;//showTurn() is called in winAction() so returning to block double call of showTurn();
        }
      }
      showTurn();
    });
  }
}

twoPlayer();

new_game_btn.addEventListener("click",playNewGame);
reset_btn.addEventListener("click",()=>{
  //resetGame();
  turn_x=game_turn_x;
  showTurn();
  resetGame();
});








