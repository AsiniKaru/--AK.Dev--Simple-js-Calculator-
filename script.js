function fn0(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 0 ;    
}

function fn1(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 1 ;    
}

function fn2(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 2 ;    
}

function fn3(){
    let previous = document.getElementById("display").innerHTML;    
     document.getElementById("display").innerHTML = previous + 3 ;    
}

function fn4(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 4 ;    
}

function fn5(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 5 ;    
}

function fn6(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 6 ;    
}

function fn7(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 7 ;    
}

function fn8(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 8 ;    
}

function fn9(){
    let previous = document.getElementById("display").innerHTML;    
    document.getElementById("display").innerHTML = previous + 9 ;    
}

function eraser(){
    let previous = document.getElementById("display").innerHTML;    
    let erasePre = previous.slice(0,-1);
    document.getElementById("display").innerHTML = erasePre;    
}

let operator;
let firstNumber;
let secondNumber;

function fnAD(){
    firstNumber = document.getElementById("display").innerHTML;
    document.getElementById("display").innerHTML=0;
    operator = 1 ;
}

function fnMN(){
    firstNumber = document.getElementById("display").innerHTML;
    document.getElementById("display").innerHTML=0;
    operator = 2 ;
}

function fnML(){
    firstNumber = document.getElementById("display").innerHTML;
    document.getElementById("display").innerHTML=0;
    operator = 3 ;
}

function fnDV(){
    firstNumber = document.getElementById("display").innerHTML;
    document.getElementById("display").innerHTML=0;
    operator = 4 ;
}

function fnAD(){
    firstNumber = document.getElementById("display").innerHTML;
    document.getElementById("display").innerHTML=0;
    operator = 1 ;
}

function fnEQ(){
    secondNumber = document.getElementById("display").innerHTML;

    if(operator == 1){
        document.getElementById("display").innerHTML= parseInt(firstNumber) + parseInt(secondNumber);
    
    }else if(operator == 2){
        document.getElementById("display").innerHTML= parseInt(firstNumber) - parseInt(secondNumber);

    }else if(operator == 3){
        document.getElementById("display").innerHTML= parseInt(firstNumber) * parseInt(secondNumber);

    }else if(operator == 4){
        document.getElementById("display").innerHTML= parseInt(firstNumber) / parseInt(secondNumber);

    }else {
        document.getElementById("display").innerHTML= "Invalid Input";

    }
}

function fnAC(){
    firstNumber = 0;
    operator = 0 ;
    secondNumber = 0;

    document.getElementById("display").innerHTML= 0;

}