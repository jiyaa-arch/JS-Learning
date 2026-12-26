// //singleton-constructor se bnega :object.creat

// //object literals - keys:value
// // isme ek symbol data type bhi hota h jise use krne k liye me [ ] use hota h or acces bhi[] hi hoga 
// //agr normal lenge to value to aaegi bhut datatype string hoga symbol nhi

// const mySym= Symbol("key1")

// const jsuser={
//     name:"jiya",
//     age:6,
//     location:"jaipur",
//     [mySym]:"mykey1",
//     email:"j@gmail.com",
//     isLoggedIn:false,
// }

// // object ko access krne k do tarike h 
// // 1
// console.log(jsuser.email) // ese ho skta h but agr key "email " ese likhi hogi to is way me access nhi paegi isliye second method jada shi h 
// //2
// console.log(jsuser["email"])
// //symbol access always
// console.log(jsuser[mySym])

// //value change krne k liye
// jsuser.name="jia"
// //agr koi value change na kr ske 
// // Object.freeze(jsuser)

// jsuser.greeting = function(){
//     console.log("hello js user");
// }
// jsuser.greetingtwo = function(){
//     console.log(`hello js user${this.name}`);//this se object ki sb value me se koin si bhi le skte h
// }
// jsuser.greeting();
// jsuser.greetingtwo();




//singleton objects

//const instaUser= new Object() //ese bhi bna skte h

const instaUser={}
instaUser.name="vanya"
instaUser.id="234"
instaUser.isLoggedIn=false

console.log(instaUser);

const regularUser={
    email:"vanya@gmail.com",
    fullname:{
        userfullname:{
            firstname:"vanya",
            lastname:"raghuvanshi"
        }
    }
} // iss trah se hum object k andr object daal skte h 

console.log(regularUser.fullname.userfullname.firstname) //is trah se access ho skta h


const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}

//const obj3={obj1,obj2} //merge krne k liye ye shi tarika nhi hoga kyuki ye object k andr object leta h

const obj3= Object.assign({},obj1,obj2)
//is starting me {} lena optional h , agr hum {} lenge mtlb {} target hoga or aage k source honge vrna obj1 target hoga or obj2 source , result dono ka same hoga

obj4={...obj1,...obj2} //spread
console.log(obj4);
//array ka object
const users=[
    {
        id:1,
        name:"j"

    },
     {
        id:2,
        name:"i"

    }
]

users[1].name


console.log(Object.keys(instaUser))
console.log(Object.values(instaUser))
console.log(Object.entries(instaUser))

console.log(instaUser.hasOwnProperty('isLoggedIn'))