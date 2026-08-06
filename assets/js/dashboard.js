/**
 * 📊 Dashboard Script - Smart B.Tech Student Portal
 * Handles stats rendering, skeleton loading, counter animation, and progress bars
 */

(function() {
  'use strict';

  const savedStudents = JSON.parse(localStorage.getItem('students')) || [];

  // DOM Elements
  const totalStudentsEl = document.getElementById('totalStudents');
  const averageSGPAEl = document.getElementById('averageSGPA');
  const averageCGPAEl = document.getElementById('averageCGPA');
  const backlogCountEl = document.getElementById('backlogCount');
  const placementEligibleEl = document.getElementById('placementEligible');
  const attendanceAverageEl = document.getElementById('attendanceAverage');
  const recentResultsEl = document.getElementById('recentResults');
  const notificationsListEl = document.getElementById('notificationsList');
  const skeletonLoader = document.getElementById('skeletonLoader');
  const dashboardContent = document.getElementById('dashboardContent');

  // Progress bars
  const passRateEl = document.getElementById('passRate');
  const passRateBar = document.getElementById('passRateBar');
  const placementRateEl = document.getElementById('placementRate');
  const placementRateBar = document.getElementById('placementRateBar');
  const attendanceRateEl = document.getElementById('attendanceRate');
  const attendanceRateBar = document.getElementById('attendanceRateBar');

  /**
   * Get average of numeric values
   * @param {number[]} values
   * @returns {number}
   */
  function getAverage(values) {
    if (!values.length) return 0;
    const total = values.reduce((sum, value) => sum + Number(value), 0);
    return (total / values.length);
  }

  /**
   * Calculate dashboard statistics
   * @param {Array} students
   * @returns {Object}
   */
  function calculateDashboardStats(students) {
    const totalStudents = students.length;
    const sgpaValues = students.map((student) => Number(student.result?.sgpa || 0));
    const cgpaValues = students.map((student) => Number(student.result?.cgpa || 0));
    const backlogCount = students.filter((student) => student.result?.status === 'Backlog').length;
    const placementEligible = students.filter((student) => Number(student.result?.cgpa || 0) >= 7.0).length;
    const attendanceValues = students.map((student) => Number(student.attendance || 0));
    const passedStudents = students.filter((student) => Number(student.result?.percentage || 0) >= 40).length;

    const passRate = totalStudents > 0 ? (passedStudents / totalStudents) * 100 : 0;
    const placementRate = totalStudents > 0 ? (placementEligible / totalStudents) * 100 : 0;
    const avgAttendance = attendanceValues.length > 0 ? getAverage(attendanceValues) : 0;

    return {
      totalStudents,
      averageSGPA: getAverage(sgpaValues).toFixed(2),
      averageCGPA: getAverage(cgpaValues).toFixed(2),
      backlogCount,
      placementEligible,
      attendanceAverage: attendanceValues.length ? `${getAverage(attendanceValues).toFixed(1)}%` : '0%',
      passRate: passRate.toFixed(1),
      placementRate: placementRate.toFixed(1),
      attendanceRate: avgAttendance.toFixed(1)
    };
  }

  /**
   * Animate a counter from 0 to target value
   * @param {HTMLElement} el
   * @param {number} target
   * @param {number} duration
   */
  function animateCounter(el, target, duration = 800) {
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      el.textContent = target % 1 !== 0 ? current.toFixed(2) : Math.round(current);
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /**
   * Animate a progress bar
   * @param {HTMLElement} barEl
   * @param {number} target
   * @param {number} duration
   */
  function animateProgressBar(barEl, target, duration = 1000) {
    let current = 0;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = target * eased;
      barEl.style.width = `${current}%`;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /**
   * Render recent results
   * @param {Array} students
   */
  function renderRecentResults(students) {
    if (!students.length) {
      recentResultsEl.innerHTML = '<div class="activity-item">No results available yet.</div>';
      return;
    }

    recentResultsEl.innerHTML = students
      .slice(-4)
      .reverse()
      .map((student) => {
        const result = student.result || {};
        const statusClass = result.status === 'Pass' ? 'badge badge-success' : 'badge badge-danger';
        return `<div class="activity-item">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${student.name}</strong>
            <span class="${statusClass}">${result.status || 'N/A'}</span>
          </div>
          <div style="font-size:var(--font-size-xs);color:var(--text-muted);margin-top:4px">
            Scored ${result.percentage || 0}% with ${result.grade || 'N/A'} grade
          </div>
        </div>`;
      })
      .join('');
  }

  /**
   * Render notifications
   */
  function renderNotifications() {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];

    if (!notifications.length) {
      notificationsListEl.innerHTML = '<div class="activity-item">No recent notifications.</div>';
      return;
    }

    notificationsListEl.innerHTML = notifications
      .slice(0, 4)
      .map((item) => {
        const date = new Date(item.timestamp);
        const timeStr = date.toLocaleDateString();
        const icon = item.type === 'result' ? 'fa-file-alt' :
                     item.type === 'login' ? 'fa-sign-in-alt' : 'fa-bell';
        return `<div class="activity-item">
          <div style="display:flex;gap:10px;align-items:flex-start">
            <i class="fas ${icon}" style="color:var(--primary-500);margin-top:2px"></i>
            <div>
              <div>${item.message}</div>
              <div style="font-size:var(--font-size-xs);color:var(--text-muted);margin-top:2px">${timeStr}</div>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }

  /**
   * Full dashboard render with animations
   */
  function renderDashboard() {
    const stats = calculateDashboardStats(savedStudents);

    // Animate stat counters
    animateCounter(totalStudentsEl, stats.totalStudents);
    animateCounter(averageSGPAEl, parseFloat(stats.averageSGPA));
    averageCGPAEl.textContent = stats.averageCGPA;
    animateCounter(backlogCountEl, stats.backlogCount);
    animateCounter(placementEligibleEl, stats.placementEligible);
    attendanceAverageEl.textContent = stats.attendanceAverage;

    // Animate progress bars
    passRateEl.textContent = `${stats.passRate}%`;
    animateProgressBar(passRateBar, parseFloat(stats.passRate));

    placementRateEl.textContent = `${stats.placementRate}%`;
    animateProgressBar(placementRateBar, parseFloat(stats.placementRate));

    attendanceRateEl.textContent = `${stats.attendanceRate}%`;
    animateProgressBar(attendanceRateBar, parseFloat(stats.attendanceRate));

    // Render lists
    renderRecentResults(savedStudents);
    renderNotifications();
  }

  // ============================================================
  // Initialization
  // ============================================================

  // Simulate loading delay for skeleton
  setTimeout(() => {
    // Hide skeleton, show content
    if (skeletonLoader) skeletonLoader.style.display = 'none';
    if (dashboardContent) dashboardContent.style.display = 'block';

    // Render dashboard data
    renderDashboard();
  }, 800);

  // Refresh data every 30 seconds
  setInterval(() => {
    const updatedStudents = JSON.parse(localStorage.getItem('students')) || [];
    // Update the savedStudents reference
    savedStudents.length = 0;
    savedStudents.push(...updatedStudents);
    renderDashboard();
  }, 30000);
})();