const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

let students = JSON.parse(localStorage.getItem('students')) || [];

function renderSearchResults() {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    searchResults.innerHTML = '<div class="result-card">Type a student ID, name, roll number, or class to search.</div>';
    return;
  }

  const filteredStudents = students.filter((student) => {
    const fields = [
      student.studentId,
      student.name,
      student.rollNumber,
      student.className
    ];

    return fields.some((field) => field.toLowerCase().includes(query));
  });

  if (!filteredStudents.length) {
    searchResults.innerHTML = '<div class="result-card">No matching student found.</div>';
    return;
  }

  searchResults.innerHTML = filteredStudents
    .map((student) => {
      return `
        <div class="result-card">
          <h3>${student.name}</h3>
          <p><strong>ID:</strong> ${student.studentId}</p>
          <p><strong>Roll:</strong> ${student.rollNumber}</p>
          <p><strong>Class:</strong> ${student.className}</p>
          <p><strong>Semester:</strong> ${student.semester}</p>
        </div>
      `;
    })
    .join('');
}

searchInput.addEventListener('input', renderSearchResults);
renderSearchResults();
