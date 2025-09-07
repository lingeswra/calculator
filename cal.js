const input =document.getElementById('display')

function addfun(a){
     input.value += a
}

function cleared(){
    input.value =' '
}
function calculation(){
     try{
        input.value = eval(input.value)
     }
     catch{
        input.value('error')
     }
}