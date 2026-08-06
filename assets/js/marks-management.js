const marksForm = document.getElementById('marksForm');
const studentSelect = document.getElementById('studentSelect');
const resultList = document.getElementById('resultList');
const marksMessage = document.getElementById('marksMessage');
const clearMarksBtn = document.getElementById('clearMarksBtn');

const totalMarksEl = document.getElementById('totalMarks');
const percentageMarksEl = document.getElementById('percentageMarks');
const gradeMarksEl = document.getElementById('gradeMarks');
const statusMarksEl = document.getElementById('statusMarks');

let students = JSON.parse(localStorage.getItem('students')) || [];

function showMarksMessage(type, text) {
  marksMessage.className = `alert mt-3 ${type === 'success' ? 'alert-success' : 'alert-danger'}`;
  marksMessage.textContent = text;
  marksMessage.classList.remove('d-none');
}

function calculateResult(java, ads, python, dbms) {
  const total = Number(java) + Number(ads) + Number(python) + Number(dbms);
  const percentage = (total / 400) * 100;
  let grade = 'F';
  let status = 'Fail';

  if (percentage >= 90) {
    grade = 'A+';
  } else if (percentage >= 80) {
    grade = 'A';
  } else if (percentage >= 70) {
    grade = 'B';
  } else if (percentage >= 60) {
    grade = 'C';
  } else if (percentage >= 40) {
    grade = 'D';
  }

  if (percentage >= 40) {
    status = 'Pass';
  }

  return {
    total,
    percentage: percentage.toFixed(1),
    grade,
    status
  };
}

function updateResultSummary() {
  const java = Number(document.getElementById('java').value) || 0;
  const ads = Number(document.getElementById('ads').value) || 0;
  const python = Number(document.getElementById('python').value) || 0;
  const dbms = Number(document.getElementById('dbms').value) || 0;

  const result = calculateResult(java, ads, python, dbms);

  totalMarksEl.textContent = result.total;
  percentageMarksEl.textContent = `${result.percentage}%`;
  gradeMarksEl.textContent = result.grade;
  statusMarksEl.textContent = result.status;
  statusMarksEl.className = result.status === 'Pass' ? 'pass' : 'fail';
}

function populateStudentSelect() {
  studentSelect.innerHTML = '<option value="">Select a student</option>';

  students.forEach((student) => {
    const option = document.createElement('option');
    option.value = student.studentId;
    option.textContent = `${student.name} (${student.studentId})`;
    studentSelect.appendChild(option);
  });
}

function renderResults() {
  const studentsWithResults = students.filter((student) => student.result);

  if (!studentsWithResults.length) {
    resultList.innerHTML = '<div class="result-card">No result data yet.</div>';
    return;
  }

  resultList.innerHTML = studentsWithResults
    .map((student) => {
      const statusClass = student.result.status === 'Pass' ? 'pass' : 'fail';
      return `
        <div class="result-card">
          <h3>${student.name}</h3>
          <p><strong>Total:</strong> ${student.result.total}</p>
          <p><strong>Percentage:</strong> ${student.result.percentage}%</p>
          <p><strong>Grade:</strong> ${student.result.grade}</p>
          <p class="${statusClass}"><strong>Status:</strong> ${student.result.status}</p>
        </div>
      `;
    })
    .join('');
}

function clearMarksForm() {
  marksForm.reset();
  totalMarksEl.textContent = '0';
  percentageMarksEl.textContent = '0%';
  gradeMarksEl.textContent = '--';
  statusMarksEl.textContent = 'Pending';
  statusMarksEl.className = '';
}

marksForm.addEventListener('input', updateResultSummary);

marksForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const selectedStudentId = studentSelect.value;
  const selectedStudent = students.find((student) => student.studentId === selectedStudentId);

  if (!selectedStudent) {
    showMarksMessage('error', 'Please select a student first.');
    return;
  }

  const java = document.getElementById('java').value;
  const ads = document.getElementById('ads').value;
  const python = document.getElementById('python').value;
  const dbms = document.getElementById('dbms').value;

  if (!java || !ads || !python || !dbms) {
    showMarksMessage('error', 'Please enter marks for all subjects.');
    return;
  }

  const result = calculateResult(java, ads, python, dbms);

    selectedStudent.result = {
    ...result,
    java: Number(java),
    ads: Number(ads),
    python: Number(python),
    dbms: Number(dbms)
  };

  localStorage.setItem('students', JSON.stringify(students));

  if (typeof sendEmailNotification === 'function' && selectedStudent.email) {
    sendEmailNotification({
      recipientEmail: selectedStudent.email,
      subject: 'Your B.Tech result has been published',
      messageText: `Hello ${selectedStudent.name}, your latest B.Tech result has been published with grade ${selectedStudent.result.grade}.`,
      type: 'result'
    });
  }
  renderResults();
  showMarksMessage('success', `${selectedStudent.name}'s result saved successfully.`);
  clearMarksForm();
  populateStudentSelect();
});

clearMarksBtn.addEventListener('click', function () {
  clearMarksForm();
});

populateStudentSelect();
renderResults();
