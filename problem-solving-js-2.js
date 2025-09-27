
//**** */ problem-solving-1 ****

// function checkNumber(numbers) {
//     if(numbers > 0){
//         return "this is positive"
//     }
//     else if (numbers<0) {
//         return "this number is negetive"
//     } else {
//         return "this number is zeroo"
//     }
// }

// console.log(checkNumber(0));


//**** */ problem-solving-2 ***

// function checkEvenOrAdd(num) {
//     if (num % 2 == 0) {
//         return "this is even number"
//     }
//     else{
//         return "this is odd number"
//     }
// }
// console.log(checkEvenOrAdd(6));


//**** */ problem-solving-3 ***

// function largestNumber(x,y,z) {
//     if (x>y && x>z) {
//         return x +" its larget"
//     }
//     else if (y>x && y>z) {
//         return y +" its largest"
//     } else {
//         return z +" its largest"
//     }
// }
// console.log(largestNumber(20,30,50))
// console.log(largestNumber(50,60,70))

// let largestNumbers = largestNumber(7,8,9);
// console.log(largestNumbers);

//**** */ problem-solving-4 ***

// function who(age) {
//     if (age>=18) {
//         return age +" is adult"
//     }
//     else{
//         return age +" is minor"
//     }
// }
// let person = who(12);
// console.log(person);

//**** */ problem-solving-5 ***

// function leapYear(years) {
//     if (years%2==0 && years%400==0 || years%100==0) {
//         return years +" is leap year"
//     }
//     else{
//         return years +" is it not leap year"
//     }
// }
// console.log(leapYear(200));

//**** */ problem-solving-6 ***

// function ultano(str) {
//     let reversed = str.split("") .reverse().join("")
//     if (str===reversed) {
//         return str +" is palindrome"
//     }
//     else{
//         return str +" is not palindrome"
//     }
// }
// console.log(ultano('madam'));
// console.log(ultano("243"));

//**** */ problem-solving-7 ***

// function twoNumbers(x,y) {
//     if (x<y) {
//         return x +" is smallest number"
//     }
//     else{
//         return y+" is smallest number"
//     }
// }
// console.log(twoNumbers(20,30));

//**** */ problem-solving-8 ***

// function calculate(s,t) {
//     return s+t ;
// }
// console.log(calculate(20,30));

//**** */ problem-solving-9 ***

// function findLength() {
//      let str ="local";
//      console.log(str.length);
// }
// findLength();

//**** */ problem-solving-10 ***

// function divisibleBothNumber(num) {
//     if (num %5 == 0 && num %10 == 0 ) {
//         return num +" is divisible number"
//     }
//     else{
//         return num +" is not divisible number"
//     }
// }
// console.log(divisibleBothNumber(100));

//**** */ problem-solving-11 ***

// function isPrime(num) {
//     for (let i = 2; i < num; i++) {
//       if (num%i===0) {
//         return num +" this number is not prime"
//       }
        
//     }
//     return num + " is prime number"
// }
// console.log(isPrime(45468));

//**** */ problem-solving-12 ***

// function findCarector(string) {
//     let Name ="raju-vai"
//     console.log(Name[0]);
// }
// findCarector();

//**** */ problem-solving-13 ***

// function obj() {
//     let person ={name:"raju-miya" ,age:30, married:"raju-vai-jane"};
//     console.log(person.name,person.age,person.married)
// }
// obj();

//**** */ problem-solving-15 ***
//  function square(num) {
//     return num*num;
//  }
//  console.log(square(50));

//**** */ problem-solving-16 ***

// function ultanoSentense(sentense) {
//     let reversed =sentense.split(" ").reverse().join(" ");
//     return reversed;
// }
// console.log(ultanoSentense("i love you do"));

//**** */ problem-solving-18 ***

// function Uppercases() {
//     let str = "Raju-khan";
//     console.log(str.toUpperCase());
// }
// Uppercases();

//**** */ problem-solving-19 ***

// let rectangle ={
//     area:function (length,width) {
//       return length * width  
//     }

// }
// console.log(rectangle.area(30,80));

//**** */ problem-solving-20 ***

// function mill(str) {
//     if (str==="javascript") {
//         return str +" true"
//     }
//     else{
//         return str+" is false"
//     }
// }
// console.log(mill("modon"))