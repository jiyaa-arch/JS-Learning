// IF = if(consition){}(scope), agr if k andr ki condition true hogi to scope execute hoga

if(2=="2"){
    console.log("executed");
    
}// ye datatype check nhi krega
if(2==="2"){
    console.log("executed"); 
    
} //ye datatype bhi check krega


const temprature=40
if(temprature===40){
    console.log("less than 50");
    
}
else{
    console.log("temp greater than 50");
    
}
console.log(" executed "); // ye 100% execute hoga kyuki bhr h

let score= 200
if(score>100){
    let power="fly"
    console.log(`user power${power}`);
    
}
    //console.log(`user power${power}`); // ye error dega kyuki scope k andr h poer declare bhr nhi 

// single line- implicit scope semi colon neccesssary
const balance =5000
if(balance>500) console.log("test");

if(balance<500){
    console.log("less than 500");
    
}
else if(balance<1000){
    console.log("less than 1000");
    
}
else if(balance<3000){
    console.log("less than 3000");
    
}
else{
    console.log(" greater than 3000");
    
}


const one=true
const two=true
if(one&&two){
    console.log("allowed");
    
}
//  ||- or condition 