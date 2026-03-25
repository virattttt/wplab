hello();
function hello(){
   console.log("hello");
}



function person(name){
   console.log(" hi good afternoon "+ name + " is from cse3");
}
person("Ramu")
  



function add(a,b){
   return a-b;
}
let result = add(3,5);
console.log(result);

function myfunction(){
   let myName ="Ramu";
   let text ="Inside:"+ typeof myName +" "+myName;
console.log(text);
}
myfunction();

function mydemo(x,y =10){
   return x+y;
    
}
console.log(" show default values "+mydemo(5));


const z= function(a,b){return a*b};
console.log(z);