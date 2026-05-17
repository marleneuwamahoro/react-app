// // const cart =[2000, 3000, 4000, 5000, 6000];
// // let total = 0;

// // for (let i=0; i<cart.length; i++){
// //     total += cart[i];
// // }
// // console.log(total);
// // const grade=[78,45,90,32,67];
// // for (let i=0; i<grade.length; i++){

// // if (grade[i]>=50){
// //     console.log("A");
// // }
// // else {

// //      console.log("fail");
// // }
   
// // }

// const password = 1234
// const attept=0
// const userInput= document.getElementById("enter");
// const Submit= document.getElementById("submit");

// Submit.addEventListener("click", function(event){
//     event.preventDefault();

//  if (userInput.value != password){
//     alert("Incorrect password, try again");
//     // userInput.value="";
//  }
// });
// // userInput.addEventListener("input", function(){
// //     userInput = prompt("Enter your password");
// // while (userInput != password){
// //     alert("Incorrect password, try again");
// //     userInput = prompt("Enter your password");
// // }
// // alert("Welcome to your account");
// //     console.log(userInput.value);
// // });

let attemps=0;
let correctpasword=1234;
let password=""
while(attemps<3){
    password= prompt("Enter your password");
    if(password===correctpasword){
        alert("Welcome to your account");
        break;
    }
    else{
        alert("Incorrect password, try again");
        attemps++;
    }
}