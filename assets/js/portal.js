/**
 * 🚀 Portal Utilities - Smart B.Tech Student Portal
 * Shared components: Toast notifications, AOS init, Back to Top, Navbar, Footer
 */

(function() {
  'use strict';

  // ============================================================
  // 🍞 Toast Notification System
  // ============================================================
  const Toast = {
    container: null,

    /**
     * Initialize the toast container
     */
    init() {
      if (!document.querySelector('.toast-container')) {
        this.container = document.createElement('div');
        this.container.className = 'toast-container';
        this.container.setAttribute('aria-live', 'polite');
        this.container.setAttribute('aria-relevant', 'additions');
        document.body.appendChild(this.container);
      } else {
        this.container = document.querySelector('.toast-container');
      }
    },

    /**
     * Show a toast notification
     * @param {string} message - Toast message
     * @param {'success' | 'error' | 'warning' | 'info'} type - Toast type
     * @param {number} duration - Auto-dismiss duration in ms (0 = manual close)
     */
    show(message, type = 'info', duration = 4000) {
      if (!this.container) this.init();

      const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
      };

      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      toast.setAttribute('role', 'alert');
      toast.innerHTML = `
        <span class="toast-icon"><i class="fas ${icons[type] || icons.info}"></i></span>
        <span class="toast-message">${this._escapeHtml(message)}</span>
        <button class="toast-close" aria-label="Close notification">&times;</button>
      `;

      // Close button handler
      toast.querySelector('.toast-close').addEventListener('click', () => {
        this._dismiss(toast);
      });

      this.container.appendChild(toast);

      // Auto-dismiss
      if (duration > 0) {
        setTimeout(() => {
          this._dismiss(toast);
        }, duration);
      }
    },

    /**
     * Dismiss a toast with animation
     */
    _dismiss(toast) {
      if (toast.classList.contains('toast-out')) return;
      toast.classList.add('toast-out');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    },

    /**
     * Escape HTML to prevent XSS
     */
    _escapeHtml(text) {
      const div = document.createElement('div');
      div.appendChild(document.createTextNode(text));
      return div.innerHTML;
    }
  };

  // ============================================================
  // 🔙 Back to Top Button
  // ============================================================
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    const handleScroll = () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 🎬 AOS (Animate on Scroll) Initialization
  // ============================================================
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50,
        delay: 50
      });
    }
  }

  // ============================================================
  // 📱 Mobile Navbar Toggle
  // ============================================================
  function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('navbarNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('show');
    });
  }

  // ============================================================
  // ✅ Initialization
  // ============================================================
  document.addEventListener('DOMContentLoaded', function() {
    Toast.init();
    initBackToTop();
    initAOS();
    initMobileNav();
  });

  // Expose Toast globally
  window.Toast = Toast;

})();