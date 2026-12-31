// IMMEDIATELY INVOKED FUNCTION EXPRESSION(IIFE)
// KAi baar global scope ki vjah se pollution na ho use rokne k liye h hum chhate h ki jo function h vo immediately chl jaye
// isliye IIFE USE KRTE H , FIRST () FUNCTION DEFINITION K LIYE , SECOND() FUNCTION CALL K LIYE .
(function chai(){
    console.log(`DB connected`);  // ye h named iife
    
})();
// ; lgana jruri h kyuki function ivoke to ho gya but use ye nhi pta ki stop kha hona h , to next function nhi chl paega agr ; na ho

(()=>{
    console.log(`DB connected`); // ye h unnamed iife
    
})()

((name)=>{
    console.log(`DB connected ${name}`);
    
})('jiya')