//SECTION 1:
//1 question
console.log("9" > "100");           //output:true;string comparison    
console.log(9 > "100");             //output:false;number and string comparison
console.log("5" == 5 && "5" === 5); //output:false;loose equality and strict equality
console.log(null == 0);             //output:false;null comparison       
console.log(undefined == null);     //output:true;undefined and null comparison

//2 question
// a+=b and a=+b
//answer:a+ = b;add b to a and assign the result to a
//a=+b;assign the positive value b to a

//3 question
let a = 5;
console.log(a == "5");//output:true

//SECTION 2:
//1 question
console.log(0 && "hello"); //output:0
console.log("world" || 0); //output:world
console.log(null || undefined && "JS"); //output:undefined
console.log(" " && 55 && [] && "done"); //output:done

//2 question
console.log(true && false);
//output:false

//SECTION :3
//1 question
let x = 10; 
console.log(x +=5) //output:15;  x = x + 5 
console.log(x -=3) //output:12;  x = x - 3
console.log(x *=2) //output:24;  x = x * 2

//2 question
let p = 7; 
let q = 12; 
let r = 5;    
p = p & r;   
q = q | r;                                  
r = r ^ p;                                  
console.log(p, q, r);
//output:5 13 0

//3 question
let aa = 4, b = "6", c = 2;
console.log(aa + b * c);
//output:16

//4 question
let A = 4, B = "6", C = 2;
console.log((A + B) * C);
//output:92

//5 question
let e = 4, f = "6", g = 2;
console.log(e++ + --g + f);
//output:56