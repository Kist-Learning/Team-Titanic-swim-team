/* // ECS6
//  * Template literals
 * Spread/Rest operator
 * Array/Object Destructuring
 * Arrow function  */

// Template Literals
const name = "Ram";
const age = 20;
const address = "Kathmandu"
console.log(`hello my name is ${name} and i am ${age} years old. I live in ${address}.`)

// Spread Operator(array)
const arr1 = [1, 5, 12, 634, "Ram", "Sita"];
const arr2 = [5, 64, 6344, "Schyam", "hari"];
const arr3 = [...arr1, ...arr2];
console.log(arr3);
// Spread Operator(object)

const a1={
    name:"x",
    age:20,
    class:10,

};
const a2={
    school:"y",
    rollNumber:30,
    class:11,

};

const a3={...a1,...a2};
console.log(a3);

// Array/Object Destructuring


const student = {
  faculty: "BSC",
  year: 2,
  semester: "Third",
  batch: 2026,
}
 
const{faculty,year,...extra} = student;
console.log(faculty)
console.log(year)
console.log(extra)

const Numbers=[43,53,234,654,23,64,23,64,2356,675,457,2,643,23]
const [n1,n2,n3,n4,n5,...numb]=Numbers
console.log(n1)
console.log(numb)


// arrow function


function greetings(name)  {
    console.log(`Hello ${name}`)
}
greetings("Ram")

const welcome = (name) => {
    return name;
}
console.log(welcome("Sita"));


const add =(x,y) =>sum=x+y;
console.log(add(3,6));
// /* Array Methods 
// 
//  * for of
//  * foreach
//  * map
//  * filter
//  * sort
//  * find
//  * includes
//  * some
//  * every
//  * reduce*//

// for of


const lists=[35, 32, 56, 9, 34, 23, 45, 67, 89, 90, 12, 34, 56, 78, 90];

const dblistforof=[]
for(const item of lists)
  dblistforof.push(item * 2)
console.log(dblistforof)

// foreach
lists.forEach(item => {
    console.log(item+2)
});
// map
const squaremap=lists.map(item=>{
    return item**2
})
console.log(squaremap)

// filter
const evennumber = lists.filter((item)=>item%2==0)
console.log(evennumber)

// sort

 lists.sort((a,b) => a-b) //asc
console.log(lists)
 lists.sort((a,b) => b-a) //des
console.log(lists)

const kids = [
  { name: "John", gender: "male", age: 20, gpa: 3.5 },
  { name: "Jane", gender: "female", age: 22, gpa: 3.8 },
  { name: "Bob", gender: "male", age: 21, gpa: 3.2 },
  { name: "Alice", gender: "female", age: 23, gpa: 3.9 },
  { name: "Mike", gender: "male", age: 24, gpa: 3.1 },
  { name: "Sara", gender: "female", age: 20, gpa: 3.7 },
  { name: "Tom", gender: "male", age: 22, gpa: 3.4 },
  { name: "Emily", gender: "female", age: 21, gpa: 3.6 },
];

kids.sort((a,b)=>b.name.localeCompare(a.name))
console.log(kids)

// filter

const filteredlist = lists.filter((items)=>items<40)
console.log(filteredlist)
const includedlist = lists.includes(90)
console.log(includedlist)
const somelist = lists.some((items)=>items>=20)
console.log(somelist)
const everylist = lists.every((items)=>items>=20)
console.log(everylist)

