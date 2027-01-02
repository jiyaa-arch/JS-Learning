// truthy value : jise maan lenge ki value true hi h , jese bss kisi k andr koi value present h to maan lenge condition true h
// JO FALSY k andr h unke alava sn truthy, "0 " ye truthy h , string k andr kuch bhi bss emty string nhi chaaiye , 'false' - truthy h

// " ", [], {} , function(){}, ye sb truthy h

//  falsy value: jinhe maan lenge ki false h: false,0,-0,BigInt 0n,"", undefined, NaN

user="jiya"
if(user){
    console.log("user present");
    
}else{
    console.log("user not pressent");
    
}

const emptyObj={}
if(Object.keys(emptyObj).length===0){
    console.log(" object is empty"); // object array me convert ho gya h
    
}

// false==0,false=='', 0=='': ye sb true denge

//Nullish coalescing operator(??): null , undefined k liye

let val1;
// val1= 5??10
//val1=null??10
//val1=undefined??15
val1=null??10??20
console.log(val1);

//Terniary operator
// condition? true:false

const price=100
price<=80?console.log("less than 80") : console.log(" greater than 80");

