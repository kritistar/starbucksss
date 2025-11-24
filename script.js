// Menu toggle e pequenas interações
document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', ()=>{
    if(nav.style.display === 'flex') nav.style.display = '';
    else nav.style.display = 'flex';
  });

  // Atualiza ano no footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Newsletter form
  const form = document.getElementById('newsletter');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = document.getElementById('email');
      if(!email.value || !email.value.includes('@')){
        alert('Por favor, insira um e-mail válido.');
        return;
      }
      alert('Obrigado! Verifique seu e-mail para confirmar a inscrição.');
      form.reset();
    });
  }
});