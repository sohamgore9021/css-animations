// // sum of two num
// let a = 100;
// let b = 30;
// console.log(a + b)

// // string concatination(string+string=string)
// let s1="soham";
// let s2="Gore";
// console.log(typeof(s1+s2))

// // string +int = string
// let s="soham";
// let n=10;
// console.log((s+n))

// // int+int=int(Arthmetic operation)
// let n1=10;
// let n2= 12
// console.log(n1+n2)

// console.log("sum of"+ a +"and" + b + "eqal to" + a+b);
//  console.log("sum of"+ a +"and" + b + "eqal to" + a+b);  (string cotianation done here so o/p=10030)
// console.log(a +b + " sum of "+ a +" and " + b + " eqal to ");
//2 operand 1operator . it solves first.


// // Type cursion
// console.log('1'+ 1);
// // concatinate
// console.log('1'-1);


// // Arithmatic operation

// // Great the user 
// let prompt = require('prompt-sync')()

// let age = Number(prompt("Enter your age "));
// console.log(`Age ${age}`);

// swap the vaiable
// let a = 10
// let b = 20
// console.log(a, b)
// a = a+b
// b = a-b
// a = a-b
//  console.log(a, b)

//  let l = 10
// let m = 20
// console.log(l, m)
// temp = l
// l = m
// m = temp
// console.log(l, m)


// operators
console.log(Math.floor(16/3));
console.log(Math.floor(2/10)); 

console.log(10>=9)
console.log(10<9)
console.log(10!=9)
console.log(10<=9)

// and or
console.log(12>7 && 7<90 && 56>55);
console.log(12>7 || 8>58 ||19<10); 
console.log(!(12>7 || 8>58 ||19<10)); 
// unary operator(pre,post) 
// a=10
// b=a++
// console.log(a)
// console.log(b)

// a=10
// b=--a
// console.log(a)
// console.log(b)

// math functions
// math.absolute
console.log(Math.abs(-10));
console.log(Math.ceil(10.2));
console.log(Math.floor(10.9));
console.log(Math.round(13.4));
console.log(Math.round(13.8));
console.log(Math.trunc(13.78));
console.log(Math.pow(10,3));
console.log(Math.sqrt(36))
console.log(Math.cbrt(12))
console.log(Math.max(19,56,78,69,2))
console.log(Math.random())

// ex - to cal calculate CP
// let prompt = require("prompt-sync")();
// let p =  prompt("Enter principle ")
// let r = prompt("enter rate of interest ")
// let t = prompt("enter time ")
// console.log((p*Math.pow(1+(r/100),t)-p).toFixed(2));

// Otp 
console.log(Math.trunc(Math.random()*9000)+1000);

//Area of triangle by heron's formula 
// root of s * (s-a) * (s-b) * (s-c)
// let prompt = require("prompt-sync")();
// let a = prompt("Enter 1st side")
// let b = prompt("Enter 2nd side")
// let c = prompt("Enter 3rd side")
// s = (a + b + c) / 2.0
// Area = Math.sqrt(s * (s-a) * (s-b) * (s-c))

// console.log(Area);

//  area = sqrt(s * (s - a) * (s - b) * (s - c));

// Conditional statements 
// if-else
    let prompt = require('prompt-sync')();
    // let age = prompt("Enter your age ")
    // if(age>=18){
    //     console.log("valid voter");
    // }
    // else{
    //     console.log("Invalid voter");
    // }

   
    // let marks = Number(prompt("Enter your marks:- "))
    // if(marks >= 85 && marks<=95){
    //     console.log("excellent");
    // }
    // else{
    //     console.log("passed ");
    // }
    // let grade = prompt("Enter your grade:- ")
    // if(grade >= 85 && grade<=95)console.log("excellent");
    // else if(grade>80 && grade<=85)console.log("very good");
    // else if(grade>70 && grade<=80)console.log("Good");
    // else console.log("fair");


// let num1 = Number(prompt("Enter your num1:- "))
// let num2 = Number(prompt("Enter your num2:- "))
// if(num1>num1){
// console.log("The Num1"+ num1 + " greater")
// }
// else{
// console.log("The Num2 " + num2 + " greater.");
// }

// let num = Number(prompt("Enter your number :- "))

// if(num % 2 == 0){
//     console.log("The number you enter "+ num + " is even")
// }
// else{
//     console.log("The number you enter "+ num + " odd")
// }

// let num1 = Number(prompt("Enter your num1:- "))
// let num2 = Number(prompt("Enter your num2:- "))
// let num3 = Number(prompt("Enter your num3:- "))
// if(num1>num1 && num1>num3)console.log(num1);
//     else if(num2>num1 && num2>num3)console.log(num2);
//     else console.log(num3);

// leap year 
// let year = Number(prompt("Enter year :- "))
// if(year % 400 == 0 && year%100 !=0 ){
//     console.log("The year you enter "+ year + " is Leap year");
// }
// else{
//     console.log("The year you enter "+ year + " is not Leap year");
// }

// discount 
// let amount = Number(prompt("Enter a number of ammount:- "));
// let dis = 0;
// if(amount>0 && amount<=5000)dis = 0;
// else if(amount>=5001 && amount<=7000)  dis = 5;
// else if(amount>=7000 && amount<=9000) dis = 10;
// else dis = 20;
// console.log("payable_amount :- "+ (amount - (dis*amount)/100));

// electricity  bill
//  let unit = Number(prompt("Enter a number of units:- "));
//  let amount = 0;
// if(unit>=0 && unit<=100) console.log(unit *4.2);
// else if(unit> 100 && unit<=200){
//     console.log((100*4.2) + (unit-100)*6);
// }
// else if(unit> 200 && unit<=400){
//     console.log((100*4.2) + (100*6)+((unit-200))*8);
// }
// else{
//     console.log((100*4.2)+ (100 * 6) +(200*8) + (unit-400)*13);
// }




// bottom up approch
// if (unit>400){
//     amount = (unit - 400)*13
//     unit =400
// }
// if(unit> 200 && unit <=400){
//    amount = amount + (unit - 200) * 8;
//    unit = 200
// }
// if(unit> 100 && unit <=200){
//    amount = amount + (unit - 100) * 6;
//    unit = 100
// }
// amount = amount + (unit*4.2)
// console.log(amount);



//  switch cases

// let day = Number(prompt("Enter day number"));
// switch(day){
//     case 1:{
//         console.log("monday");
//         break
//     }
//     case 2:{
//         console.log("Tusday");
//         break
//     }
//     case 2:{
//         console.log("wednesday");
//         break
//     }
//     case 3:{
//         console.log("thursday");
//         break4
//     }
//     default : console.log("kuch bhi nhi")
// }


// let s = prompt("Enter a string :- ");
// let consonet =  0 , vowel = 0;
//  for (let i = 0;i<s.length;i++)
//     let ch = s.charAt(i);
//     switch(ch){
//         case 'a':
//         case 'e':
//         case 'i':
//         case '0':
//         case 'u': vowel++;
//         break
//         default : consonet++ 
//     }
//  }
// console.log("consonent" + consonet);
// console.log("vowel" + vowel);

// console.log( "Enter 1 area of rectangle" );
// console.log( "Enter 2 area of sqaure" );
// console.log( "Enter 3 area of triangle" );
// let n = Number(prompt())

// switch(n){
//     case 1:{
//         let len = Number(prompt("Enter length"))
//         let breadth = Number(prompt("Enter breadth"))
//         console.log(len * breadth);
//         break

//     }
//     case 2:{
//         let side = Number(prompt("Enter side"))
        
//         console.log(side*side);
//         break
//     }
//     case 3:{
//         let height = Number(prompt("Enter height"))
//         let base = Number(prompt("Enter base"))
//         console.log((base * height)/2);
//         break

//     }
// }




// loop
// for loop
let n = Number(prompt("Enter number "));
// for(let i = 1 ; i<=n;i++){
//     console.log("Hello Coder!")
// }

// let n = Number(prompt("enter the number"))
    // sum=0;
    // for (i=1;i<=n;i++){
    //     sum +=i
    //     console.log(sum);
    // }

// print natural number upto n
// for(i=1;i<n;i++){
//     console.log(i);
// }



// reverse natural number 
// for(i=n;i>=1;i--){
//     console.log(i);
// }


// table of n number
// for(let i=1;i<=10;i++)console.log(n +"*"+ i + "=" + (n*i));


// sum of upto n
// let sum = 0;
// for(i=1;i<=n;i++){
//     sum +=i;
// }
// console.log(sum);

// factorial of n number
// let sum = 1;
// for(i=1;i<=n;i++){
//     sum *=i;
// }
// console.log(sum);

// even or odd betn a and b  .print seprate even and odd
// let a = Number(prompt("Enter the first number:"));
// let b = Number(prompt("Enter the second number:"));
// let evenSum = 0, oddSum=0;
// if(a>b){
//     let temp = a
//     a = b
//     b = temp
// }
// for(let i = a ; i<=b;i++){
//     if(i%2==0)evenSum +=i;
//     else oddSum +=i;
// }
// console.log("Even Sum = "+evenSum)
// console.log("Odd Sum = "+oddSum)

// prime number
// count=0;
// for(let i = 1;i<=n;i++){
//     if(n%i==0) count++;

// }
// if(count==2)
// console.log("prime number");
// else console.log("not prime number");

// ??prime Node
// 1,2,3,5,7,11
// count = 0 ;
// for (let i = 1;i<=n;i++){
//     if(n%i==0)count++;

// }
// if(count==2)console.log("prime number.");
//     else console.log("not prime.");

// While loop
// while(true){
//     console.log("hello world");
// }
// let i=1
// while(i<=10){
//     console.log(i)
//     i++
// }

// sum of n digit 
// let sum = 0;
// while(n>0){
//    let  rem = n%10
//     sum = sum + rem;
//     n = Math.floor(n/10)
    
// }
// console.log(sum)

// revere of number as digit
// rev=0;
// while(n>0){
//     let  rem = n%10
//     rev = (rev*10)+rem
//     n = Math.floor(n/10)
// }
// console.log(rev)
// let sq =n*n
// let count = 0;

// while(n>0){
//         count=++;
//         n = Math.floor(n/10)
        

//         console.log(rem)

//     }
//     if(sq%Math.pow(10,count)==copy){
//         "autoomorphic number"
//     }


// Do-while loop.

// let computer = Math.floor((Math.random()*100)+1);
// let user;
// do{
    
    
//     user= Number(prompt("Enter the number between 1 and 100 : \n"));
//     if(user>computer)console.log("too large");
//     else if(user<computer)console.log("too samll");
//     else if(user==computer){
//         console.log("congratulations 😁gessed number correctly"); 
//     }else console.log("invalid number");
// }
// while (user != computer);

// calculator

// do{
//     console.log("Eneter 1 for addition");
//     console.log("Eneter 2 for substraction");
//     n = Number(prompt("Enter a number"))
//     switch(n){
//         case 1(n==1):{
//             let a = Number(prompt("Enter the first number"));
//             let b = Number(prompt("Enter the second number"));
//             console.log("Addition "+(a+b));
//         }
//         case 2(n==2):{
//             let a = Number(prompt("Enter the first number"));
//             let b = Number(prompt("Enter the second number"));
//             console.log("substraction "+(a-b));
//         }
//         default: console.log("invalid number")
//     }
//     n = Number(promt("Enter 10 for recontinue"))
// }while(n == 10);

// // ARMSTRONG NUMBER 
//      let sq = n**2
//     let  sum = 0;
//      while(sq>0){
//            let  digit = sq%10;
//             sum+=digit;
//             sq = Math.floor(sq / 10)
//         }
//         if(sum==n){
//             console.log("Yes")
//         }
//         else{ console.log("No") }


// nested programing
// Strong number
// let ans = 0;
// while(n>0){
//     let dig = n%10;
//     let fact = 1;
//     for(let i;i<=dig;i++){
//         fact = fact * i;
//     }
//     ans = ans + fact;
//     n = n/10

// }

// Patern programing
// console.log("*")     
// console.log("*")     
// console.log("*")
// process.stdout.write("* ");
// process.stdout.write("* ");
// process.stdout.write("* ");


// for(let i = 1;i <= n;i++){//this loop denotes Rows
//     for(let j=1 ;j <= n; j++){  //this loop denotes columns 
//         process.stdout.write("*")
//     }console.log()
// }
// let a= prompt("Enter No of rows")
// let b= prompt("Enter No of columns")


// Right angle patern
// * 
// * * 
// * * * 
for(i=1;i<=n;i++){
    for(j=1;j<=i;j++)
        {process.stdout.write("* ");

        }console.log()
}
console.log()
// Right angle number patern
// 1 
// 1 2 
// 1 2 3 
for(i=1;i<=n;i++){
    for(j=1;j<=i;j++)
        {process.stdout.write(j+" ");
        }console.log()
}

// Right angle patern Reverse
// * * * * * 
// * * * * 
// * * * 
// * * 
// *
// for(i=1;i<=n;i++){
//     for(j=1;j<=n-i+1;j++)
//         {process.stdout.write("* ");

//         }console.log();
// }
// //           OR
// for(i=1;i<=n;i++){
//     for(j=n;j>i;j--)
//         {process.stdout.write("* ");
//         }console.log();
// }

// mirror
//         * 
//       * * 
//     * * * 
//   * * * * 
// * * * * * 
// Right angle patern Reverse
for(let i=1;i<=n;i++){
    for(let j=1;j<=n-i;j++){
        process.stdout.write("  ");}
        // Right angle pattern
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
    }console.log();
}




//     * 
//    * * 
//   * * * 
//  * * * * 
// * * * * *
for(let i=1;i<=n;i++){
    for(let j=1;j<=n-i;j++){
        process.stdout.write(" ");}
        // Right angle pattern
    for(let j=1;j<=i;j++){
        process.stdout.write("* ");
    }console.log();
}
console.log();

// *           * 
//  *         *  
//   *       *   
//    *     *    
//     *   *     
//      * *      
//       *    
for(let i=1;i<=n;i++){
    for(let j=1;j<=n*2;j++){
        if(i==j || (i+j)==n*2) 
        process.stdout.write("*")
    else process.stdout.write(" ")
    }console.log();
}

// Array 
Arr=[12,23,56,45,24,55]
console.log(Arr[2])
console.log(Arr.length)
console.log(Arr.indexOf(45))


