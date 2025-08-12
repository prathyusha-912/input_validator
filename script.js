function validatemobile(value){
    if(value.length>10){
        alert(" mobile num must be of 10 digits")
        let num=document.getElementById("mobile").value
        document.getElementById("mobile")= num.slice (0,10)
    }
    let last_digit=value.charAt(value.length-1)
    last_digit=parseInt(last_digit)

    if(last_digit>=0 && last_digit<=9){

    }
    else{
        alert("must have numbers between 0-9")
        let num=document.getElementById("mobile").value
        document.getElementById("mobile")=num.slice(0,num.length-1)
    }
}