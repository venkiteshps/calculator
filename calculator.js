//display  number in textbox
function displayNum(num){
    result.value+=num
}

//clear inputbox

function clearBox(){
    result.value=""
}

//evaluate(execute)
function evaluateVal(){
    result.value=eval(result.value)
}

//remove last item
function removeLast(){
    result.value=result.value.slice(0,-1)
}
result.value.slice()