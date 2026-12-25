//array is a collection of difrrent type of element
// - isme size baad me change ho skta 
// - element acces krne k liye index use hote , index 0 se shuru hote 
// - array copy me shallow copy bnata h mtlb agr kuch change hoga direct main copy  me bhi change hoa, mtlb same refrence point .not  deep copy .

// const myArr=[ 2, 3,6,7,8,8]
// const books=["teri deewani","twisted love"]
// const Arr= new Array(1,"jiya",3,"js")
// console.log(books[1]);

// // //array operation
// myArr.push(10) // ens me 10 add hoga
// console.log(myArr);
// myArr.pop() // end se element remove hoga
// console.log(myArr);
// books.unshift("brutally yours") // starting me element hoga but optimize nhi h to jada use nhi hota
// console.log(books);
// books.shift() // starting se remove hoga
// console.log(books);

// console.log(Arr.includes(2)); // btawega aaray me vo value h ya nhi boolean return krega
// console.log(Arr.indexOf(1)); // index dega agr value present hogi agr nhi hogi to -1
// console.log(Arr.indexOf(1));

// // slice or splice 

// console.log("A " , myArr);

// const myn1= myArr.slice(1,3) // 1 or 2 add hoga 3 nhi 

// console.log(myn1); 

// console.log("B", myArr);

// const myn2= myArr.splice(1,3 ) // isme se 1 2 3 dono ht jaenge but splice me main array me bhi change ho jaega , vha se element re
// // remove honge jb slice me original aarray same hogi.
// console.log("c",myArr);
// console.log(myn2);

//MORE OPERATIONS

const thriller_novel=["never lie","silent patient","verity"]
const romance_novel=["peer e kamil","twisted games","the empror"]
romance_novel.push(thriller_novel) // push operation se ek aaray dusri aaray k and array ki form me add hogi
console.log(romance_novel); 
//element access krne k liye
console.log(romance_novel[3][1]); // which is not optimize 

//so we can use concat or  spread use kr skte h
// concal me nyi array bnani pdegi 
const  all_novels= romance_novel.concat(thriller_novel)
console.log(all_novels);

const all_novels1=[...romance_novel,...thriller_novel]
console.log(all_novel1);

const a_array=[1,3,[2,4,0],[7,[8]]]
const real_a_array=a_array.flat(infinity) // infinity ki jgah value bhi de skte h
console.log(real_a_array);

console.log(Array.isArray("jiya"));
console.log(Array.from("jiya")); //array me convert kr dega
console.log(Array.from({name:"jiya"}));// interestiong

let s1=100
let s2=200
let s3=300

console.log(Array.of(s1,s2,s3));
