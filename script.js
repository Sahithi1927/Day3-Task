let choice = Number(prompt(
`Choose a Task

1. Employee Information
2. Supermarket Billing
3. Student Result
4. Bank ATM
5. Login Validation
6. Online Food Order
7. Company Employee Directory
8. Traffic Signal
9. Age Category
10. Employee Attendance`
));

if (choice === 1) {
//Task 1 Employee Information System


let empName = prompt("Enter Employee Name:");
let empAge = prompt("Enter Employee Age:");
let empDepartment = prompt("Enter Employee Department:");
let empSalary = Number(prompt("Enter Employee Salary:"));

let employee = {
    name: empName,
    age: empAge,
    department: empDepartment,
    salary: empSalary
};

console.log("----- Employee Details -----");
console.log("Name:", employee.name);
console.log("Age:", employee.age);
console.log("Department:", employee.department);
console.log("Salary:", employee.salary);

if (employee.salary > 30000) {
    console.log("Eligible for Bonus");
} else {
    console.log("Not Eligible");
}
}

if (choice === 2) {
// Task 2 Supermarket Billing
let product = prompt("Enter Product Name:");
let price = Number(prompt("Enter Product Price:"));
let quantity = Number(prompt("Enter Quantity:"));

let total = price * quantity;
let finalAmount;

if(total > 5000){
    finalAmount = total - (total * 10 / 100);
}
else{
    finalAmount = total;
}

document.write("<h2>Supermarket Bill</h2>");
document.write("Product: " + product + "<br>");
document.write("Total Bill: " + total + "<br>");
document.write("Final Amount: " + finalAmount);
}


if (choice === 3) {
// Task 3 Student Result Portal
let student = prompt("Enter Student Name:");
let marks = Number(prompt("Enter Marks:"));

document.write("Student Name: " + student + "<br>");

if(marks >= 90){
    document.write("Grade A");
}
else if(marks >= 75){
    document.write("Grade B");
}
else if(marks >= 50){
    document.write("Grade C");
}
else{
    document.write("Fail");
}
}

if (choice === 4) {
// Task 4 Bank ATM Eligibility
let user = prompt("Enter User Name:");
let balance = Number(prompt("Enter Account Balance:"));
let withdraw = Number(prompt("Enter Withdrawal Amount:"));

document.write("User Name: " + user + "<br>");

if(withdraw <= balance){
    document.write("Transaction Successful");
}
else{
    document.write("Insufficient Balance");
}
}

if (choice === 5) {
// Task 5 Login Validation
// Stored Values
let username = "admin";
let password = "12345";

// User Input
let inputUsername = prompt("Enter Username:");
let inputPassword = prompt("Enter Password:");

// Login Validation
if (inputUsername === username && inputPassword === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}
}

if (choice === 6) {
// Task 6 Online Food Order
let foods = [
    "Pizza",
    "Burger",
    "Biryani",
    "Pasta",
    "Noodles",
    "Sandwich",
    "Dosa",
    "Ice Cream"
];

document.write("First Item: " + foods[0] + "<br>");
document.write("Last Item: " + foods[foods.length-1] + "<br>");
document.write("Total Items: " + foods.length + "<br><br>");

for(let item of foods){
    document.write(item + "<br>");
}
}

if (choice === 7) {
// Task 7 Company Employee Directory
let companyEmployee = {
    name: "Sahithi",
    age: 22,
    department: "IT",
    salary: 35000,
    experience: "2 Years"
};

for (let key in companyEmployee) {
    console.log(key + " : " + companyEmployee[key]);
}
}


if (choice === 8) {
//Task 8 Traffic Signal System
let signal = prompt("Enter Signal Color:");

switch(signal.toLowerCase()){

    case "red":
        document.write("Stop");
        break;

    case "yellow":
        document.write("Ready");
        break;

    case "green":
        document.write("Go");
        break;

    default:
        document.write("Invalid Signal");
}
}

if (choice === 9) {
//Task 9 Age Category Checker
let age = Number(prompt("Enter Age:"));

if(age <= 12){
    document.write("Child");
}
else if(age <= 19){
    document.write("Teenager");
}
else if(age <= 59){
    document.write("Adult");
}
else{
    document.write("Senior Citizen");
}
}


if (choice === 10) {
//Task 10 Employee Attendance
let name = prompt("Enter Employee Name:");
let attendance = prompt("Enter Attendance (Present/Absent)");

document.write("Welcome " + name + "<br>");

attendance.toLowerCase() === "present"
?
document.write("Attendance: Present")
:
document.write("Attendance: Absent");
}