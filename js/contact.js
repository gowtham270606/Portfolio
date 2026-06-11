// ===== CONTACT FORM =====
function handleSend() {
  const name  = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg   = document.getElementById('c-msg').value.trim();

  if (!name || !email || !msg) {
    alert('Please fill all fields!');
    return;
  }

  window.location.href =
    `mailto:mgowtham0904@email.com` +
    `?subject=Portfolio Contact from ${encodeURIComponent(name)}` +
    `&body=${encodeURIComponent(msg)}`;
}
