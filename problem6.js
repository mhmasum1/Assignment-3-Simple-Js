// /** Problem 06 :  (Current Salary )  */
// var experience = 30;
// var startingSalary = 45000;
var experience = 40;
var startingSalary = 30000;
//write your code here

var presentSalary = startingSalary;

for (let i = 1; i <= experience; i++) {
    presentSalary = presentSalary + (presentSalary * 5) / 100;
}

console.log(presentSalary.toFixed(2));
