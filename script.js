<script>
  const contactLink = document.getElementById('contact-link');
  const popup = document.getElementById('contact-popup');
  const closeBtn = document.querySelector('.close');

  contactLink.addEventListener('click', (e) => {
    e.preventDefault();
    popup.style.display = 'block';
  });

  closeBtn.addEventListener('click', () => {
    popup.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if (e.target === popup) {
      popup.style.display = 'none';
    }
  });
  
  document.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});
  
</script>
