

//  THIS , CURRENT CONTEXT KO REFER KRTA H
// const user={
//     username:"jiya",
//     price:999,

//     welcomeMessage: function(){
//         console.log(`${this.username}, welcome to website`);
//         // console.log(this);
        
//     }
// }
// // user.welcomeMessage()
// user.username="jia"
// user.welcomeMessage()

// // console.log(this);
// //jb humne andr this ko print krya to pura context milega but agr bhr kraya to {} melega 
// //vhi agr hum browser me kraye console.log(this) to hum window milega kyuki browser me window global h.

// function any(){
//     let user="jiya"
       console.log(this.user); //this will give UNDEFINED  because this can not work in the function.object k andr work krta h

    
//     console.log(this); //this will gives values 
    
// }
// any() 

//  ARROW FUNCTION[()=>{}]
// NORMAL FUNCTION ME THIS KEYWORD JB NORMALLY(console.log(this)) USE KRTE H TO VO BHAUT SAARI VALUES DETA H GLOBAL VGERA BUT 
// arrow function me console.log(this ) {} deta h
const fun=() =>{
    let user="jiaa"
    console.log(this);
    
}
fun()

// explicitly return culy braces{} use hota h function me or return bhi likhna pdhta h 
const arrowfun=(num1, num2)=>{
    return num1 + num2
}
console.log(arrowfun(3,7))

// implicit return , {} nhi lgate () direct use kr lete h

const addTwo=(num1,num2) =>(num1+num2)
console.log(addTwo(3,4));

