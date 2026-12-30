// //scope
// //hum 3 type se variable declare kr skte h , let , const , var . Agr hum teeno ko if(kisi bhi jha scope declare ho ra h) k andr lete h iska mtlb h ki usse bhar access 
// //nhi ho skta h but var hum bhi de or still bhar se acces ho jata h isliye var jada use nhi hota 
// var c= 70
// if (true){
//     let a=10
//     const b=40
//     var c=80
// }

// // console.log(a)// it will give erroe
// // console.log(b)//it will give error
// console.log(c)//it will print 80

// //BLOCK SCOPE AND GLOBAL SCOPE
// //BLOCK - IF YA KISI BHI K ANDR, "{}" YE SCOPE H
// //GLOBAL - CPNDITION K BHAR BHI 


// function one(){
//     const username="jiya"

//     function two(){
//         const website="youtube"
//         console.log(username);
//     }
// //console.log(website);//it will give eroor kyuki ye two k andr define h but call bhr ho ra h 
// two()
// }
// one()
// //  two one  wale ki cheeze access kr skta h but one two wale k nhi kr skta one k bhr

//-------intresting , HOSTING-------------------------------------------
console.log(addone(5));
function addone(num){
    return num + 1

}


// addTwo(5)
// const addTwo= function (num){
//     return num+2
// }

// ye function declare krne ki do tarike h but uper wale me hum function call phele lr skte h or baad me declare krenge to print ho jaega
//but second wale me error aaega, phele hume declare krna pdega phir call krenge , ye hosting h