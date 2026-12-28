// function sayMyName(){
//     console.log("j")
//     console.log("i")
//     console.log("y")
//     console.log("a")

// }

// //sayMyName- ye refrence h , ()- is se execute hota h
// sayMyName()

// function add(num1,num2){
//     console.log(num1+num2);
// }
// add(6,9)  
//jo function define k saath aate h vo parameter or jo function calling me aate h vo arguments

// const result=add(7,9)
// console.log("result:",result)
// //agr hum ese krenge to result me undefined aaenge kyuki function me return clarify nhi h

// //with return value
// function add(num1,num2){
//     // result=num1+num2
//     // return result
//     return num1+num2
// }
// //return k baad kuch print nhi hota h

//  const r=add(6,8)
//  console.log(r)
//jab function k andr value return krte h to use print kravane k liye alg se bolna psta h sirf function call se print nhi hota bs value return hoti h

// function login(username){
//     return `${username} just logged in`
// }
// console.log(login("jiya"))
// console.log(login())// undefined

//jb pta na ho ki kitne parameters honge 
//... , YE EK OPERATOR  h isme jitne bho value daalnge vo add hoti jaengi ek array me

function CalculateCartPrice(...num1){
    return num1
}
console.log(CalculateCartPrice(200,500,600))

function CalculateCartPrice2( val1, val2,...num1){
    return num1
}
console.log(CalculateCartPrice2(200,500,600,100)) //yha aage vali 2 value val 1 or val2 me jaengi or baaki saari num1 array me

//object bhi use ho skte h function me 
const userlogin={
    username:"jiya",
    password:688
}
function handleObject(anyobject){
    console.log(`username is${anyobject.username} and password is ${anyobject.password}`);
}
handleObject(userlogin)

handleObject({
    username:"ygi",
    password:576879

})

//array use in function

const myarray=[100,200,3000]
function getsecondvalue(anyarray){
    return anyarray[1]
}
console.log(getsecondvalue(myarray))
console.log(getsecondvalue([100,600,700]))