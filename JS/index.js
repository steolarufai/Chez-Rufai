// function addToCart(){
//    alert('Product has been added to cart')
// }

// alert('Hello World')
// prompt('Enter your name')
// confirm('Are you sure you want to pay $100')
// console.log( 5 + 10 - 7);

// variables
// var
// let
// const

// let name = 'Jenny'
// name = 'Maria'
// console.log(name)

// const name = 'Maria'
// name = 'Maria'
// console.log(name)

// let age = 10  //lower case
// let Age = 10  //upper case
// let isMarried = 'yes'   // camel case
// let all_games = 10      // snake case
// let FirstName = 'Mary'  // Pascal case

// Data types
// primitive Data type
// String Data type
// let names = 'John Doe'
// console.log(names);

// Number Data type
// let age = 30
// console.log(age)

// Boolean Data type
// let certificate = true
// console.log(certificate)

// Null Data type
// let referral = null
// console.log(referral)

// Undefined Data type
// let stamp;
// console.log(stamp)


// Non-primitive Data type
// Dates Data type
// let time = new Date()
// console.log(time)

// Function data type
// Function Declaration
// function addNum( a, b){
//     console.log(a + b)
// }
// addNum(7, 5)
// addNum(8, 10)

// Function expression
//  const subNum = function(a, b){ 
//       return a-b
//  }
// subNum(12, 5)


// Arays
// let time;
// // lenght       1      2    3     4     5     6           7
// let items = ['Jones', 35, true, null, time, subNum(12,5), 17]
// // index        0      1    2     3     4      5           6
// console.log(items.length)
// console.log(items [2])

// let colours = ['white', 'black', 'yellow', 'blue']
// colours.pop()
// colours.push('green')
// colours.shift()
// colours.unshift('orange')
// console.log(colours)

// Nested Arrays
// let properties = [
//     'clothes', 'shoes',
//     cars=['toyota', 'honda', benz=['GLK', 'AMG', 'GLA'], 'porshe'],
//     companies=['Tech hub','salon', 'hotel', factories=['sugar', 'cement', 'salt'], 'school'] 
// ]
// console.log(properties[3][4])
// console.log(properties[3][3][2])

// object data type
// const person = {
//     name: 'John Doe',
//     age: 30,
//     sex: 'male',
//     certificate: false,
//     isMarried: null
// }
// console.log(person.certificate)

// Nested objects
// const person ={
//     name: 'John Doe',
//     age: 30,
//     sex: 'male',
//     certificate: false,
//     isMarried: null ,
//     jobDesc: {
//         title: 'software Engineer',
//         company: 'Google' ,
//         dept: 'software Team' ,
//         level: 'Tier 1' ,
//         workMode: 'Remote' ,
//         qualifications:{
//             certificate: 'ISBTQ' ,
//             cloud: 'AWS' ,
//             startedAt: '07/24/2022' ,
//             endDate: 'currently works here',
//         }
//     }
// }
// console.log(person.jobDesc.qualifications.certificate)


// Array of objects
// const players = [
//     {
//         id: 1,
//         name: 'Leo messi',
//         club: 'inter Miami',
//         country: 'Argentina'
//     },
//     {
//         id: 2,
//         name: 'cristiano Ronaldo',
//         club: 'Al nassr' ,
//         county: 'portugal',
//     },
//     {
//         id: 3,
//         name: 'De Bruyne' ,
//         club: 'Napoli' ,
//         country: 'Belgium'
//     },
//     {
//           id: 4,
//         name: 'Osimhen' ,
//         club: 'Galatasaray' ,
//         country: 'Nigeria'

//     }   
// ]
// console.log("name", players[0].name);
// console.log("country",players[0].country);
// console.log("name", players[2].name);
// console.log("country",players[2].country);


// Arithmetic operators
// console.log(5 + 10)
// console.log(15 - 7)
// console.log(3 / 2)
// console.log(5 * 3)
// console.log(15 % 7) // modulud
// console.log( 3 ** 4) // exponential 3*3*3*3


// shorthand operators
// let a = 5
// let b = 7
// console.log(a += b)
// console.log(b -= a)
// console.log(b /= a)
// console.log(a *= b)
// console.log(b %=a)
// console.log(first)

// increment and decrement operators
// let number = 5
// number++
// console.log(number)

// let numb = 5
// numb--
// console.log(numb)

// comparison opertors
// console.log(5 == '5')
// console.log(5 != 8)
// console.log(5 === 7)
// console.log(5 !== 7)
// console.log(5 > 9)
// console.log(5 < 8)
// console.log(5 >= 7)
// console.log(5 <= 8)

// logical operators
// And && operator
// let email = 'steve@gmail.com'
// let password = 54321

// let login = email === 'Steve@gmail.com' && password === 54321
// console.log(login)


// or || operator
// let login2 = email === 'Steve@gmail.com' && password === 54321
// console.log(login)


// if statements
// let marks = 10
// if(marks < 10){
//     console.log('you failed')
// }else{
//     console.log('you passed')
// }


// let noodles = 'minimie'
// if(noodles == 'minimie'){
//     console.log('buy minimie')
// } else if(noodles == 'chiki'){
//     console.log('buy chiki chicken')
// } else if(noodles == 'Golden penny'){
//     console.log('Buy Golden penny')
// } else if(noodles == 'indomie'){
//     console.log('Buy Indomie')
// }else{
//     console.log("don't buy any")
// }


// switch statements
// const color = 'white'

// switch(color){
//     case 'black' : console.log('You chose black')
//     break;
//     case 'blue' : console.log('You chose blue')
//     break;
//     case 'brown' : console.log('You chose brown')
//     break;
//     case 'white' : console.log('You chose white')
//     break;
//     default: console.log('You did not choose a valid colour')
// }

// loops
// while loop
// let num = [4,8,5,3]
// let sum = 0
// let i = 0
// while(i < num.length){
//     sum += num[i]
//     i++
// }
// console.log(sum);


// do-while loop
// do{
//     sum += num[i]
//     i++
// }while(i < num.length)
// console.log(sum)

// for(let i = 0 ; i < Num.lenght; i++){
//     sum += num[i]
// }


// if statements
// let marks = 10
// if(marks < 10){
//     console.log('you failed')
// }else{
//     console.log('you passed')
// }


// function factorial (n){
//     if (n<0) return "input invalid";
//     let result = 1;
//     for (let i = 1; i <=n; i++ ) {
//         result *= i;
//     }
//     return result;
// }

// console.log(factorial(4));


// function reversestring(str) {
//     return str.split('') .reverse().join('');
// }

// console.log(reversestring('hello'));


function isPrimenumber(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

console.log(isPrime(7)); 
console.log(isPrime(10)); 




















    









