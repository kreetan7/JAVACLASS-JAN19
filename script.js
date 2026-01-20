// //syntax
// let objecTName = {
//     key1: value1,
//     key2: value2,
//     key3: value3
// }

// let student = {
//     fname: "Kreetan",
//     age: 24,
//     course: "Full Stack",
//     id: 1,
//     isRegistered: true
// };

// console.log(student["course"]);       
// console.log(student["isRegistered"]);

// let student = {
//     fname: "Hemanth",
//     Id: 2,
//     course: "Full Stack",
//     Age: 20
// };

// student.city = "New York";
// console.log(student);

// student.fname = "Rama";
// console.log(student);

// // delete student.course;
// console.log(student);

// let student = {
//     fname: "Hemanth",
//     Id: 2,
//     course: "Full Stack",
//     Age: 20,   // ✅ comma added

//     greet: function () {
//         console.log("Hello, My Name is Hemanth");
//     },

//     address: {
//         city: "Toronto", // ✅ comma added
//         zip: 12345
//     }
// };
// student.greet();

//Methods
 let student = {
    fname: "Hemanth",
    Id: 2,
    course: "Full Stack",
    Age: 20,   
 }
 //object.keys{}

//  let newarr = Object.keys(student)
// // console.log(newarr)
// Object.keys(student).forEach((key)=>{
//     console.log(key, student[key])
// })

//object.values()...return an arry of property values
// console.log(Object.values(student))
Let marks = {
    maths: 90,
    science: 80,
    english: 85,
    computer: 90
}
let total = Object.values(marks).reduce((sum, value)=>{
        return sum + value;
}, 0)

console.log(total);


//object.freeze
// Object.freeze
//object.seal-add or removing property but allow update or modification

