var result = document.getElementById("cur_result");
let enterno = document.getElementById("number");
let randomnumber = Math.floor(Math.random()*10);
console.log(randomnumber);
let cur_score=document.getElementById("score");
let final_result = document.getElementById("result");
let button=document.getElementById("btn");
let score = 0;
var round=0;
function check(){
  let input = enterno.value;
  if(button.textContent=="try again"){
    round=0;
    score=0;
    button.textContent="check";
    randomnumber = Math.floor(Math.random()*10);
    console.log(randomnumber);
    result.textContent="You are wrong / Right";
    final_result.textContent="";
    cur_score.textContent="Score : "+score;
  }
  else{
  round++;
  if(input==randomnumber){
    result.textContent="Right Guess";
    score++;
  }
  else{
    result.textContent="Wrong Guess";
    score--;
  }
  cur_score.textContent="Score : "+score;

  if(round==5){
    button.textContent="try again";
    if(score>3){
      final_result.textContent="You Won the Game.....";
    }
    else if(score<3){
      final_result.textContent="You lose the Game....."
    }
    else{
      final_result.textContent="Draw..."
    }
  }}
}