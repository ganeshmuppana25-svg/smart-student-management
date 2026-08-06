function saveNotificationLog(type, message) {
  const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
  notifications.unshift({
    type,
    message,
    timestamp: new Date().toISOString()
  });

  localStorage.setItem('notifications', JSON.stringify(notifications.slice(0, 10)));
}

function sendEmailNotification({ recipientEmail, subject, messageText, type }) {
  saveNotificationLog(type, messageText);

  if (window.emailjs && typeof window.emailjs.send === 'function') {
    const templateParams = {
      to_email: recipientEmail,
      subject: subject,
      message: messageText
    };

    const SERVICE_ID = 'your_service_id';
    const TEMPLATE_ID = 'your_template_id';

    if (!SERVICE_ID || !TEMPLATE_ID) {
      return Promise.resolve({ status: 'queued', recipientEmail });
    }

    return window.emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(function () {
        return { status: 'sent', recipientEmail };
      })
      .catch(function (err) {
        console.error('EmailJS send error:', err);
        return { status: 'queued', recipientEmail };
      });
  }

  return Promise.resolve({ status: 'queued', recipientEmail });
}
