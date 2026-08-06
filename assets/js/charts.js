const students = JSON.parse(localStorage.getItem('students')) || [];

function countPassFail() {
  const passed = students.filter((student) => Number(student.result?.percentage || 0) >= 40).length;
  const failed = students.length - passed;
  return { passed, failed };
}

function getSubjectAverages() {
  const subjects = ['java', 'ads', 'python', 'dbms'];
  return subjects.map((subject) => {
    const values = students
      .filter((student) => student.result?.[subject] !== undefined)
      .map((student) => Number(student.result[subject]));
    const average = values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1) : 0;
    return average;
  });
}

function getClassAverage() {
  const values = students.map((student) => Number(student.result?.percentage || 0));
  return values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1) : 0;
}

function getTopStudents() {
  return students
    .slice()
    .sort((a, b) => Number(b.result?.percentage || 0) - Number(a.result?.percentage || 0))
    .slice(0, 10)
    .map((student) => student.name);
}

const passFailCtx = document.getElementById('passFailChart');
new Chart(passFailCtx, {
  type: 'doughnut',
  data: {
    labels: ['Passed', 'Failed'],
    datasets: [{ data: [countPassFail().passed, countPassFail().failed], backgroundColor: ['#16a34a', '#dc2626'] }]
  }
});

const subjectCtx = document.getElementById('subjectChart');
new Chart(subjectCtx, {
  type: 'bar',
  data: {
    labels: ['Java', 'ADS', 'Python', 'DBMS'],
    datasets: [{ label: 'Average Marks', data: getSubjectAverages(), backgroundColor: ['#2563eb', '#7c3aed', '#f59e0b', '#10b981'] }]
  }
});

const classCtx = document.getElementById('classChart');
new Chart(classCtx, {
  type: 'line',
  data: {
    labels: ['Average'],
    datasets: [{ label: 'Class Average', data: [getClassAverage()], borderColor: '#2563eb', fill: false }]
  }
});

const topStudentsCtx = document.getElementById('topStudentsChart');
new Chart(topStudentsCtx, {
  type: 'bar',
  data: {
    labels: getTopStudents(),
    datasets: [{ label: 'Top 10 Students', data: getTopStudents().map(() => 90), backgroundColor: '#4f83ff' }]
  }
});
