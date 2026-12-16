function calculateGrade() {
      
let name = document.getElementById("studentName").value.trim();
let marksInput = document.getElementById("studentMarks").value;
let marks = Number(marksInput);
let grade = "";
let outputDiv = document.getElementById("result");

    
if (name === "") {
    name = "Student";
}

      
if (marksInput === "" || isNaN(marks) || marks < 0 || marks > 100) {
    outputDiv.innerHTML = "<strong style='color: red;'>Error:</strong> Please enter valid marks between 0 and 100.";
    return;
}

      
if (marks >= 90) {
    grade = "A+";
} else if (marks >= 80) {
    grade = "A";
} else if (marks >= 70) {
    grade = "B";
} else if (marks >= 60) {
    grade = "C";
} else if (marks >= 40) {
    grade = "D";
} else {
    grade = "Fail";
}

      
outputDiv.innerHTML =
    "<p><strong>Name:</strong> " + name + "</p>" +
    "<p><strong>Marks:</strong> " + marks + " / 100</p>" +
    "<p><strong>Grade:</strong> " + grade + "</p>";
}