// Asking the user for information
let studentName = prompt("Enter your name:");
let age = Number(prompt("Enter your age:"));
let grade = Number(prompt("Enter your grade:"));
let favoriteSubject = prompt("Enter your favorite subject:");

// Arithmetic Operator
let bonusGrade = grade + 5;

// Comparison Operator
let passed = grade >= 50;

// Logical Operator
let specialStudent = (grade >= 90 && age >= 18);

// Student type
let studentType = "";

if (age >= 18) {
    studentType = "Adult Student";
} else {
    studentType = "Young Student";
}

document.getElementById("studentCard").innerHTML = `
<h2>Welcome ${studentName}!</h2>
<p><strong>Name:</strong> ${studentName}</p>
<p><strong>Age:</strong> ${age}</p>
<p><strong>Grade:</strong> ${grade}</p>
<p><strong>Favorite Subject:</strong> ${favoriteSubject}</p>
<p><strong>Grade with Bonus:</strong> ${bonusGrade}</p>
<p><strong>Passed:</strong> ${passed}</p>
<p><strong>Special Student:</strong> ${specialStudent}</p>
<p><strong>Status:</strong> ${studentType}</p>
`;

console.log(typeof studentName);
console.log(typeof age);
console.log(typeof grade);

function showMessage() {
    alert("Keep Going!");
}
