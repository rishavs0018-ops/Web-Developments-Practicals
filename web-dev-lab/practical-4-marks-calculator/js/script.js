// Practical 4: Student Marks Calculator
const MAX_MARK = 100;
const SUBJECT_COUNT = 5;

const nameInput = document.getElementById("studentName");
const errorBox = document.getElementById("error");
const resultBox = document.getElementById("result");
const calculateBtn = document.getElementById("calculateBtn");

// Validate one mark: must be a number between 0 and 100
function isValidMark(value) {
  const mark = Number(value);
  return value !== "" && !Number.isNaN(mark) && mark >= 0 && mark <= MAX_MARK;
}

// Calculate total and percentage from an array of marks
function calculateTotal(marks) {
  const total = marks.reduce((sum, m) => sum + m, 0);
  const percentage = (total / (MAX_MARK * marks.length)) * 100;
  return { total, percentage: Number(percentage.toFixed(2)) };
}

// Assign a grade based on percentage using conditional statements
function assignGrade(percentage) {
  if (percentage >= 90) return "A+ (Outstanding)";
  else if (percentage >= 80) return "A (Excellent)";
  else if (percentage >= 70) return "B (Very Good)";
  else if (percentage >= 60) return "C (Good)";
  else if (percentage >= 50) return "D (Average)";
  else if (percentage >= 35) return "E (Pass)";
  else return "F (Fail)";
}

function showError(message) {
  errorBox.textContent = message;
  resultBox.hidden = true;
}

calculateBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  if (name === "") {
    showError("Please enter the student name.");
    nameInput.classList.add("invalid");
    return;
  }
  nameInput.classList.remove("invalid");

  const marks = [];
  for (let i = 1; i <= SUBJECT_COUNT; i++) {
    const input = document.getElementById("sub" + i);
    if (!isValidMark(input.value)) {
      showError("Marks in subject " + i + " must be a number between 0 and " + MAX_MARK + ".");
      input.classList.add("invalid");
      return;
    }
    input.classList.remove("invalid");
    marks.push(Number(input.value));
  }

  errorBox.textContent = "";
  const { total, percentage } = calculateTotal(marks);

  document.getElementById("outName").textContent = name;
  document.getElementById("outTotal").textContent = total;
  document.getElementById("outPercent").textContent = percentage;
  document.getElementById("outGrade").textContent = assignGrade(percentage);
  resultBox.hidden = false;
});
