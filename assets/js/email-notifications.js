const emailForm = document.getElementById('emailForm');
const studentSelect = document.getElementById('studentSelect');
const recipientEmail = document.getElementById('recipientEmail');
const subject = document.getElementById('subject');
const message = document.getElementById('message');
const emailMessage = document.getElementById('emailMessage');

let students = JSON.parse(localStorage.getItem('students')) || [];
// Initialize EmailJS - replace with your EmailJS user ID
if (typeof emailjs !== 'undefined' && typeof emailjs.init === 'function') {
  emailjs.init('YOUR_EMAILJS_USER_ID'); // <-- replace with your user ID
}
function showEmailMessage(type, text) {
  emailMessage.className = `alert mt-3 ${type === 'success' ? 'alert-success' : 'alert-danger'}`;
  emailMessage.textContent = text;
  emailMessage.classList.remove('d-none');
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

emailForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const selectedStudent = students.find((student) => student.studentId === studentSelect.value);
  if (!selectedStudent) {
    showEmailMessage('error', 'Please select a student.');
    return;
  }

  const templateParams = {
    to_email: recipientEmail.value,
    subject: subject.value,
    message: `${message.value}\n\nStudent: ${selectedStudent.name}\nStudent ID: ${selectedStudent.studentId}`
  };

  // Replace the service and template IDs with your EmailJS values
  const SERVICE_ID = 'your_service_id';
  const TEMPLATE_ID = 'your_template_id';

  if (!SERVICE_ID || !TEMPLATE_ID) {
    showEmailMessage('error', 'Please configure EmailJS service and template IDs in assets/js/email-notifications.js');
    return;
  }

  emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
    .then(function () {
      showEmailMessage('success', 'Notification sent successfully.');
    })
    .catch(function (err) {
      console.error('EmailJS error:', err);
      showEmailMessage('error', 'Failed to send notification. Check EmailJS configuration in the console.');
    });
});

populateStudentSelect();
