

// Dom

// document

//console.log(document.body);
//console.log(document.head);
//console.log(document.all);
//console.log(document.doctype);
//console.log(document.title);
//console.log(document.links);



//document.getElementById("demo").style.background= "red";
//document.getElementsByClassName("hello");
//document.getElementsByTagName("p");



// query selector
// query selectorAll

//var x =document.querySelector("p");
//x.style.color = "red";
//var x = document.querySelectorAll(".mouse")
//console.log(x);



//getAttribute
//setAttribute


//var x= document.querySelector(".lion").getAttribute("placeholder");
//document.querySelector(".ali").setAttribute("maxlength","20");



//parentElement
//parent Node

//var x = document.querySelector("#demo");
//x.parentNode.parentElement.parentElement.style.backgroundColor = "green";



//children



//document.querySelector("#demo").onclick = function(){
    //alert(123);
//}


//addEventlistener

//document.querySelector("#demo").addEventListener("submit",function(event){
    //console.log(123);
    //event.preventDefault(); // return false;
//});



//==========================================================


//document.querySelector("#red").onclick = function(){
    //document.querySelector("#demo").style.color = "red";
//}

//document.querySelector("#yellow").onclick = function(){
    //document.querySelector("#demo").style.color = "yellow";
//}

//document.querySelector("#green").onclick = function(){
    //document.querySelector("#demo").style.color = "green";
//}


//============================================================

document.querySelectorAll(".pen").forEach(function(item){

    item.onclick =function (){
      document.querySelector("#demo").style.color = item.dataset.color;  
    }
})
















