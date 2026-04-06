/*
  Loop
  - For
  for ([1] [2] [3]) {
    // Block Of Code
  }
*/
/*
for (let i = 0 ; i < 10 ; i++){
    console.log("Ahmed")
}
*/

/*
  Loop
  - Loop On Sequences
*/
/*
let myFriends = [1 , 2 ,"Osama", 3 , "Ahmed", 4 , "Sayed", 5 ,"Ali"];

let newFriends = [];

for (let i = 0 ; i < myFriends.length ; i++){
    console.log(myFriends[i])
}

for (let i = 0 ; i < myFriends.length ; i++){
    if(typeof myFriends[i] === "string"){
        newFriends.push(myFriends[i]);
    }
}
console.log(newFriends)
*/

/*
  Loop
  - Nested Loops
*/
/*
let products = ["Keyboard", "Mouse", "Pen", "Pad", "Monitor"];

let colors = ["Red", "Green", "Black"];

let models = [2020, 2021];

for (let i = 0; i < products.length; i++) {
  console.log(`#`.repeat(15));
  console.log(`# ${products[i]}`);
  console.log(`#`.repeat(15));
  console.log("Colors : ")
  for (let i = 0; i < colors.length ; i++){
    console.log(`_ ${colors[i]}`)
  }
  console.log("models : ")
  for (let i = 0; i < models.length ; i++){
    console.log(`_ ${models[i]}`)
  }
  
}
*/