const studentSelect = document.getElementById('studentSelect');
const printBtn = document.getElementById('printBtn');

const studentName = document.getElementById('studentName');
const studentId = document.getElementById('studentId');
const studentRoll = document.getElementById('studentRoll');
const studentClass = document.getElementById('studentClass');
const javaMarks = document.getElementById('javaMarks');
const adsMarks = document.getElementById('adsMarks');
const pythonMarks = document.getElementById('pythonMarks');
const dbmsMarks = document.getElementById('dbmsMarks');
const totalResult = document.getElementById('totalResult');
const percentageResult = document.getElementById('percentageResult');
const gradeResult = document.getElementById('gradeResult');
const statusResult = document.getElementById('statusResult');

let students = JSON.parse(localStorage.getItem('students')) || [];

function populateStudentSelect() {
  studentSelect.innerHTML = '<option value="">Select a student</option>';

  students.forEach((student) => {
    const option = document.createElement('option');
    option.value = student.studentId;
    option.textContent = `${student.name} (${student.studentId})`;
    studentSelect.appendChild(option);
  });
}

function renderCard(student) {
  if (!student) return;

  studentName.textContent = student.name || '--';
  studentId.textContent = student.studentId || '--';
  studentRoll.textContent = student.rollNumber || '--';
  studentClass.textContent = student.className || '--';

  const result = student.result || {};
  javaMarks.textContent = result.java ?? '--';
  adsMarks.textContent = result.ads ?? '--';
  pythonMarks.textContent = result.python ?? '--';
  dbmsMarks.textContent = result.dbms ?? '--';
  totalResult.textContent = result.total ?? '--';
  percentageResult.textContent = result.percentage ? `${result.percentage}%` : '--';
  gradeResult.textContent = result.grade || '--';
  statusResult.textContent = result.status || '--';
}

studentSelect.addEventListener('change', function () {
  const selectedStudent = students.find((student) => student.studentId === studentSelect.value);
  renderCard(selectedStudent);
});

printBtn.addEventListener('click', function () {
  window.print();
});

populateStudentSelect();
