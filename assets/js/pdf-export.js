const studentSelect = document.getElementById('studentSelect');
const downloadPdfBtn = document.getElementById('downloadPdfBtn');
const exportCard = document.getElementById('exportCard');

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

downloadPdfBtn.addEventListener('click', function () {
  const selectedStudent = students.find((student) => student.studentId === studentSelect.value);
  if (!selectedStudent) return;

  html2canvas(exportCard).then((canvas) => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pdfWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    pdf.save(`${selectedStudent.name}-result-card.pdf`);
  });
});

populateStudentSelect();
