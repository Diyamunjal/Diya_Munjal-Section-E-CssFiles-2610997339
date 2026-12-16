window.addEventListener("DOMContentLoaded", function () {
    alert("Welcome to the Student Academic Performance Dashboard!");

let wantToCalculate = confirm("Do you want to calculate your academic performance?");
    if (wantToCalculate) {
    let promptedName = prompt("Please enter your name:");
    if (promptedName !== null && promptedName.trim() !== "") {
    document.getElementById("studentName").value = promptedName.trim();
     }
    }
});

function calculatePerformance(event) {
    event.preventDefault();

    
let studentName = document.getElementById("studentName").value.trim();
let studentId = document.getElementById("studentId").value.trim();
let course = document.getElementById("course").value;
let genderRadio = document.querySelector('input[name="gender"]:checked');
let gender = genderRadio ? genderRadio.value : "Not specified";

let checkedBoxes = document.querySelectorAll('input[name="subjects"]:checked');
let selectedSubjects = [];
    for (let i = 0; i < checkedBoxes.length; i++) {
    selectedSubjects.push(checkedBoxes[i].value);
  }
let subjectsText = selectedSubjects.length > 0 ? selectedSubjects.join(", ") : "None selected";

let m1 = Number(document.getElementById("marks1").value);
let m2 = Number(document.getElementById("marks2").value);
let m3 = Number(document.getElementById("marks3").value);

let outputDiv = document.getElementById("output-card");

       
if (
    isNaN(m1) || isNaN(m2) || isNaN(m3) ||
    m1 < 0 || m1 > 100 ||
    m2 < 0 || m2 > 100 ||
    m3 < 0 || m3 > 100
  ) {
      outputDiv.innerHTML = '<p class="error-msg">Error: Please enter valid marks between 0 and 100 for all three subjects.</p>';
      return;
    }

    
let totalMarks = m1 + m2 + m3;
let averageMarks = totalMarks / 3;

  
let passedAllSubjects = (m1 >= 40 && m2 >= 40 && m3 >= 40);

    
let grade = "";
   if (averageMarks >= 90 && averageMarks <= 100) {
      grade = "A+";
    } else if (averageMarks >= 80 && averageMarks < 90) {
      grade = "A";
    } else if (averageMarks >= 70 && averageMarks < 80) {
      grade = "B";
    } else if (averageMarks >= 60 && averageMarks < 70) {
      grade = "C";
    } else if (averageMarks >= 40 && averageMarks < 60) {
      grade = "D";
    } else {
      grade = "Fail";
    }

      
let overallResult = (passedAllSubjects && grade !== "Fail") ? "Pass" : "Fail";
let eligibilityMessage = (passedAllSubjects && averageMarks >= 40)
    ? '<span class="pass-text">Eligible for the next semester</span>'
    : '<span class="fail-text">Not eligible for the next semester</span>';

      
outputDiv.innerHTML =
    "<h3>Academic Performance Summary</h3>" +
    "<p><strong>Student Name:</strong> " + studentName + "</p>" +
    "<p><strong>Student ID:</strong> " + studentId + "</p>" +
    "<p><strong>Course:</strong> " + course + "</p>" +
    "<p><strong>Gender:</strong> " + gender + "</p>" +
    "<p><strong>Selected Subjects:</strong> " + subjectsText + "</p>" +
    "<p><strong>Marks Obtained:</strong> " + m1 + ", " + m2 + ", " + m3 + "</p>" +
    "<p><strong>Total Marks:</strong> " + totalMarks + " / 300</p>" +
    "<p><strong>Average Marks:</strong> " + averageMarks.toFixed(2) + "</p>" +
    "<p><strong>Grade:</strong> " + grade + "</p>" +
    "<p><strong>Result:</strong> " + overallResult + "</p>" +
    "<p><strong>Next Semester Status:</strong> " + eligibilityMessage + "</p>";
  }

function resetOutput() {
    document.getElementById("output-card").innerHTML =
    'Fill out the form and click <strong>Calculate Performance</strong> to view results.';
  }