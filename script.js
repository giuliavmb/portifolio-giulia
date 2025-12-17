document.addEventListener('DOMContentLoaded',function(){
  // inserir ano no rodapé
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // menu mobile
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click', ()=>{
      mainNav.classList.toggle('open');
    });
  }

  // formulário de contato (simples)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        status.textContent = 'Por favor, preencha todos os campos.';
        status.style.color = '#ffb4a2';
        return;
      }
      // Simular envio
      status.textContent = 'Enviando...';
      status.style.color = '#94a3b8';
      setTimeout(()=>{
        status.textContent = 'Mensagem enviada com sucesso — obrigado!';
        status.style.color = '#9be7c4';
        form.reset();
      },700);
    });
  }
});
