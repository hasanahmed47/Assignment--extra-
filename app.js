// first task
let username= prompt("enter your name");
let password= prompt("enter your password");


if(username === "admin"){
    if(password ==="12345"){
        alert("login successful");
    }
    else{
        alert("incorrect password");
    }
}
else{
    alert("incorrect username");
}

// second task
let marks=prompt("enter your marks");
let stream= prompt("enter your stream (arts or science)")

if(marks >=90){
    alert("your grade is A+");
} else if(marks >=75 && marks <= 89){
    if(stream == "science"){
        alert("your grade is A");
    }
    else if(stream == "arts"){
        alert("your grade is B");
    }
}
if(marks >=50 && marks <=74){
    alert("your grade is C")
}else if(marks <=50){
    alert("you are fail")
}

 // third task

 let pin=prompt("enter your pin code");

 if(pin === "1234"){
    let option= prompt("enter your option \n 1. widthdraw money \n 2. check balance \n 3. exit ")
 }
 else{
    alert("your pin is incorrect")
 }

// fourth task

let book= prompt("what is your overdue book day")
let member=prompt("which member are you? \n 1.premium member \n 2. non-member")

if(book >7 && member== "premium member"){
    alert("50% off because you are premium member")
}
else if(book >7 && member== "non-member"){
    alert("you need to pay full fine")
}
if(book <=7){
    alert("you don't need to pay any fine")
}
else{
    alert("less than 7")
}

//fifth task

let mainOption = prompt("Main Menu:\n1. Order Food\n2. View Account\n3. Exit");

if (mainOption === "1") {
  let foodOption = prompt("Order Food:\n1. Pizza\n2. Burger");

  if (foodOption === "1") {
    alert("You selected: Pizza");
  } else if (foodOption === "2") {
    alert("You selected: Burger");
  } else {
    alert("Invalid food option selected.");
  }

} else if (mainOption === "2") {
  let accountOption = prompt("View Account:\n1. View Balance\n2. View Transactions");

  if (accountOption === "1") {
    alert("Your balance is: Rs. 1,000");
  } else if (accountOption === "2") {
    alert("Your recent transactions:\n- Rs. 200 (Pizza)\n- Rs. 500 (Recharge)");
  } else {
    alert("Invalid account option selected.");
  }

} else if (mainOption === "3") {
  alert("Exiting. Goodbye!");
} else {
  alert("Invalid main option selected.");
}

