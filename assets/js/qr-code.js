const studentSelect = document.getElementById('studentSelect');
const generateQrBtn = document.getElementById('generateQrBtn');
const qrCanvas = document.getElementById('qrCanvas');
const qrHint = document.getElementById('qrHint');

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

generateQrBtn.addEventListener('click', function () {
  const selectedStudentId = studentSelect.value;
  const selectedStudent = students.find((student) => student.studentId === selectedStudentId);

  if (!selectedStudent) {
    qrHint.textContent = 'Please select a student first.';
    return;
  }

  const qrValue = `Student ID: ${selectedStudent.studentId}\nName: ${selectedStudent.name}`;
  QRCode.toCanvas(qrCanvas, qrValue, { width: 220 }, function (error) {
    if (error) {
      qrHint.textContent = 'QR code could not be generated.';
    } else {
      qrHint.textContent = `QR code generated for ${selectedStudent.name}.`;
    }
  });
});

populateStudentSelect();
