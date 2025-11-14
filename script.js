let cont = document.getElementsByClassName('container')[0];
let head = document.getElementsByClassName('head')[0];

let abc=false
cont.addEventListener("mouseenter",function(){
 
  head.style.backgroundColor = "cyan";
  head.style.transitionDuration = "2s";
  head.style.paddingLeft = "70px"
  head.style.color = "rgb(14, 26, 1)"
   head.style.display = "block"
})

document.getElementsByClassName('num')[15].addEventListener("click",function(){
  document.getElementsByClassName('num')[15].style.backgroundColor = "rgba(34, 61, 39, 0.94)";
})

document.getElementsByClassName('num')[15].addEventListener("mouseleave",function(){
  document.getElementsByClassName('num')[15].style.backgroundColor = "";
})

document.getElementsByClassName('num')[12].addEventListener("click",function(){
  document.getElementsByClassName('num')[12].style.backgroundColor = "rgba(243, 39, 39, 0.56)";

  setTimeout(() => {
   
  document.getElementsByClassName('num')[12].style.backgroundColor = "";


  }, 100);
})



let screen = document.getElementById('calc');
function myfun(value){
  if(abc){
    screen.value=null
    screen.value+=value ;
    abc=false
  }else{
     screen.value+=value ;
  }



}

function screenClr(){
   screen.value = ""
}

function result(){
  let result = eval(screen.value.replace('÷','/').replace('×','*'))
  screen.value = result
  abc=true
}

