const studentSelect = document.getElementById('studentSelect');
const generateCardBtn = document.getElementById('generateCardBtn');
const schoolNameInput = document.getElementById('schoolName');

const schoolTitle = document.getElementById('schoolTitle');
const studentName = document.getElementById('studentName');
const studentId = document.getElementById('studentId');
const studentRoll = document.getElementById('studentRoll');
const studentClass = document.getElementById('studentClass');
const studentSemester = document.getElementById('studentSemester');
const studentAttendance = document.getElementById('studentAttendance');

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

function renderResultCard(student) {
  if (!student) {
    return;
  }

  schoolTitle.textContent = schoolNameInput.value || 'Bright Future College';
  studentName.textContent = student.name || '--';
  studentId.textContent = student.studentId || '--';
  studentRoll.textContent = student.rollNumber || '--';
  studentClass.textContent = student.className || '--';
  studentSemester.textContent = student.semester || '--';
  studentAttendance.textContent = `${student.attendance || '--'}%`;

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

generateCardBtn.addEventListener('click', function () {
  const selectedStudentId = studentSelect.value;
  const selectedStudent = students.find((student) => student.studentId === selectedStudentId);
  renderResultCard(selectedStudent);
});

populateStudentSelect();
