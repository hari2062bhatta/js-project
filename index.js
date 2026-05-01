let result=document.getElementById("result");
let string=""
let btn=document.querySelectorAll("button");
let buttons=Array.from(btn)
buttons.forEach((button)=>{
   button.addEventListener('click',(e)=>{
    if(e.target.innerText=="="){
        try{
            string =eval(string).toString()
        result.value=string;
        }
        catch{
            result.value="Error"
        }
    }
    else if(e.target.innerText=="Ac"){
        string=""
        result.value=string;

    }
    else if(e.target.innerText=="x2"){
       string+="**"
       result.value=string
    }
    else if(e.target.innerText=="De"){
        string=string.substring(0,string.length-1)
        result.value=string
    }
    
    else{
        string +=e.target.innerText;
        result.value=string;
    }
   })
})