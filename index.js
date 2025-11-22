const readlineSync = require("readline-sync");
const {findCircleArea, findSquareArea, displayMenu} = require("./utils.js")
let userAns = "";
while (true){
    displayMenu();
    userAns = readlineSync.question("Choose any of these: ")
    if (userAns === "Q" || userAns === "q"){
        console.log("Bye!")
        break;}
        else if (userAns === "C" || userAns === "c"){
            let radius = parseFloat(readlineSync.question("Enter radius of circle: "))
            
    }
}