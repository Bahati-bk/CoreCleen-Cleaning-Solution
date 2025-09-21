(function() {
  // ========== Modal Logic ==========
  const modal = document.getElementById('modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const openBtns = document.querySelectorAll('#open-cta, #open-cta-2, #cta-top');

  function openModal() {
    if (modal) {
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
    }
  }

  function closeModal() {
    if (modal) {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeModal();
  });

  // ========== Form Submission Handlers ==========
  const modalForm = document.getElementById('modal-form');
  if (modalForm) {
    modalForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Request sent. Our team will contact you within 24 hours.');
      closeModal();
      this.reset();
    });
  }

  const quickForm = document.getElementById('quick-form');
  if (quickForm) {
    quickForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thanks! We received your message.');
      this.reset();
    });
  }

  // ========== Scroll to Top Button ==========
  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', function() {
    if (scrollBtn) {
      scrollBtn.style.display = (window.scrollY > 300) ? 'block' : 'none';
    }
  });

  if (scrollBtn) {
    scrollBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== Intersection Observer for Animations ==========
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-anim]').forEach(el => io.observe(el));

  // ========== Smooth Scroll for Navbar Links ==========
  const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const offsetTop = targetElement.offsetTop - headerHeight;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
      }
    });
  });
})();

// ========== Fade-in Animations on Scroll ==========
document.addEventListener("DOMContentLoaded", () => {
  const animItems = document.querySelectorAll("[data-anim]");

  const onScroll = () => {
    animItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        item.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", onScroll);
  onScroll(); // run on load
});

(function(){
  const chatbot = document.getElementById('chatbot');
  const chatHeader = document.getElementById('chat-header');
  const chatWindow = document.getElementById('chat-window');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');

  // Make chatbot visible
  chatbot.style.display = "block";

  // Toggle chat window on header click
  chatHeader.addEventListener('click', () => {
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
  });

  let step = 0;
  let userData = {};

  function botReply(msg) {
    const botMsg = document.createElement('div');
    botMsg.classList.add('chat-bot');
    botMsg.textContent = msg;
    chatMessages.appendChild(botMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function sendMessage() {
    const msg = chatInput.value.trim();
    if(!msg) return;

    const userMsg = document.createElement('div');
    userMsg.classList.add('chat-user');
    userMsg.textContent = msg;
    chatMessages.appendChild(userMsg);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    if(step === 0){
      userData.name = msg;
      botReply(`Nice to meet you, ${msg}! What's your email?`);
      step++;
    } else if(step === 1){
      userData.email = msg;
      botReply('Which service are you interested in? (Office Cleaning, Deep Cleaning, Fumigation, Other)');
      step++;
    } else if(step === 2){
      userData.service = msg;
      botReply(`Thank you ${userData.name}! We will contact you at ${userData.email} regarding ${userData.service}.`);
      step++;
    } else {
      botReply("Our team will reach out soon. Thank you for chatting with CoreCleen!");
    }
  }

  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', e => {
    if(e.key === 'Enter') sendMessage();
  });
})();
