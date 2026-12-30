

//  THIS , CURRENT CONTEXT KO REFER KRTA H
const user={
    username:"jiya",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`);
        // console.log(this);
        
    }
}
// user.welcomeMessage()
user.username="jia"
user.welcomeMessage()

// console.log(this);
//jb humne andr this ko print krya to pura context milega but agr bhr kraya to {} melega 
//vhi agr hum browser me kraye console.log(this) to hum window milega kyuki browser me window global h.