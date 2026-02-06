//Global variable (identifies with comment)
//stores a favorite number
const favoriteNumber = 24;
console.log("Global variable- favorite Number:",favoriteNumber);

if (true) {
    //Block variable (identified with comment
    let score = 99;
    console.log("Block variable-initial score:", score);

    //mathematical operation
    score = score * 3;
    console.log("Block variable-Update score:", score);
}
//String variable(identified with comment)
const name = "Denise Cristino"; //string variable
console.log("string variable-String variable - Name:", name);

//object variable using const
const person = {
    name: name,
    age: 24,
    score: 200
};
console.log("object variable-person", person);