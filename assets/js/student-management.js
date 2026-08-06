const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const searchInput = document.getElementById('searchInput');
const photoInput = document.getElementById('photo');
const photoPreview = document.getElementById('photoPreview');
const formMessage = document.getElementById('formMessage');
const resetFormBtn = document.getElementById('resetFormBtn');

let students = JSON.parse(localStorage.getItem('students')) || [];
let editingId = null;

function showFormMessage(type, text) {
  formMessage.className = `alert mt-3 ${type === 'success' ? 'alert-success' : 'alert-danger'}`;
  formMessage.textContent = text;
  formMessage.classList.remove('d-none');
}

function generateStudentId() {
  const count = students.length + 1;
  return `STU-${String(count).padStart(3, '0')}`;
}

function saveStudents() {
  localStorage.setItem('students', JSON.stringify(students));
}

function renderStudents() {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchTerm) ||
      student.rollNumber.toLowerCase().includes(searchTerm) ||
      student.className.toLowerCase().includes(searchTerm)
    );
  });

  if (!filteredStudents.length) {
    studentList.innerHTML = '<div class="student-card">No student records yet.</div>';
    return;
  }

  studentList.innerHTML = filteredStudents
    .map((student, index) => {
      return `
        <div class="student-card">
          <h3>${student.name}</h3>
          <p><strong>ID:</strong> ${student.studentId}</p>
          <p><strong>Roll:</strong> ${student.rollNumber}</p>
          <p><strong>Class:</strong> ${student.className}</p>
          <p><strong>Attendance:</strong> ${student.attendance}%</p>
          <p><strong>Subjects:</strong> ${student.subjects}</p>
          <div class="form-actions">
            <button type="button" class="btn btn-sm btn-outline-primary" onclick="editStudent(${index})">Edit</button>
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${index})">Delete</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function resetForm() {
  studentForm.reset();
  photoPreview.style.display = 'none';
  document.getElementById('studentId').value = generateStudentId();
  editingId = null;
  studentForm.querySelector('button[type="submit"]').textContent = 'Save Student';
}

function editStudent(index) {
  const student = students[index];
  document.getElementById('studentId').value = student.studentId;
  document.getElementById('name').value = student.name;
  document.getElementById('rollNumber').value = student.rollNumber;
  document.getElementById('gender').value = student.gender;
  document.getElementById('dob').value = student.dob;
  document.getElementById('phone').value = student.phone;
  document.getElementById('email').value = student.email;
  document.getElementById('className').value = student.className;
  document.getElementById('section').value = student.section;
  document.getElementById('semester').value = student.semester;
  document.getElementById('attendance').value = student.attendance;
  document.getElementById('subjects').value = student.subjects;
  editingId = index;
  studentForm.querySelector('button[type="submit"]').textContent = 'Update Student';
  showFormMessage('success', 'Editing student profile. Update and save when ready.');
}

function deleteStudent(index) {
  students.splice(index, 1);
  saveStudents();
  renderStudents();
  showFormMessage('success', 'Student record deleted.');
}

function handlePhotoPreview(file) {
  if (!file) {
    photoPreview.style.display = 'none';
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    photoPreview.src = event.target.result;
    photoPreview.style.display = 'block';
  };

  reader.readAsDataURL(file);
}

studentForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const studentData = {
    studentId: document.getElementById('studentId').value,
    name: document.getElementById('name').value.trim(),
    rollNumber: document.getElementById('rollNumber').value.trim(),
    gender: document.getElementById('gender').value,
    dob: document.getElementById('dob').value,
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    className: document.getElementById('className').value.trim(),
    section: document.getElementById('section').value.trim(),
    semester: document.getElementById('semester').value.trim(),
    attendance: document.getElementById('attendance').value,
    subjects: document.getElementById('subjects').value.trim()
  };

  if (!studentData.name || !studentData.rollNumber || !studentData.gender || !studentData.dob || !studentData.phone || !studentData.email || !studentData.className || !studentData.section || !studentData.semester || !studentData.attendance || !studentData.subjects) {
    showFormMessage('error', 'Please fill in all required fields.');
    return;
  }

  if (editingId !== null) {
    students[editingId] = { ...students[editingId], ...studentData };
    showFormMessage('success', 'Student updated successfully.');
  } else {
    students.push(studentData);
    showFormMessage('success', 'Student saved successfully.');
  }

  saveStudents();
  renderStudents();
  resetForm();
});

photoInput.addEventListener('change', function () {
  handlePhotoPreview(photoInput.files[0]);
});

searchInput.addEventListener('input', renderStudents);
resetFormBtn.addEventListener('click', resetForm);

resetForm();
renderStudents();
