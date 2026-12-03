//destructuring objects ("key: newVariableName" will assign the data a new variable name)
const person = { name: 'Anna', age: 25, hobby: 'fishing' };

let { name: firstName, age, hobby } = person;
console.log(firstName, age, hobby);

//destructuring arrays works in order of array content (leave empty , , to skip a value)
const pets = ['Fido', ' Garfield', 'Sir Hiss'];

let [dog, , snake] = pets;
console.log(dog, snake);