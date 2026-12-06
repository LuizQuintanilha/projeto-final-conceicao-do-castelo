const form = document.getElementById('cadastro');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let tudoCerto = true;

    function valida(id, erroId, condicao) {
      const campo = document.getElementById(id);
      const erro = document.getElementById(erroId);
      if (!condicao) {
        erro.style.display = 'block';
        campo.classList.add('campo-erro');
        tudoCerto = false;
      } else {
        erro.style.display = 'none';
        campo.classList.remove('campo-erro');
      }
    }

    valida('nome', 'erro-name', document.getElementById('nome').value.trim().length >= 12);
    valida('email', 'erro-email', document.getElementById('email').value.includes('@'));
    valida('data', 'erro-data', document.getElementById('data').value !== '');
    valida('pessoas', 'erro-pessoas', document.getElementById('pessoas').value !== '');
    valida('mensagem', 'erro-mensagem', document.getElementById('mensagem').value.trim().length >= 10);

    if (tudoCerto) {
      const nome = document.getElementById('nome').value.trim().split(' ')[0];
      const msg = document.getElementById('msg-sucesso');
      msg.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada.`;
      msg.style.display = 'block';
      form.reset();
    }
  });
}

const mensagem = document.getElementById('mensagem');
if (mensagem) {
  const contador = document.createElement('small');
  contador.textContent = '0/500 caracteres';
  mensagem.after(contador);
  mensagem.addEventListener('input', () => {
    contador.textContent = `${mensagem.value.length}/500 caracteres`;
  });
}