const formularioAutenticacao = document.querySelector('[data-formulario-autenticacao]');
const estadoAutenticacao = document.querySelector('#estado-autenticacao');
const botaoEnviarAutenticacao = formularioAutenticacao.querySelector('[type="submit"]');
const perfilConta = document.querySelector('#perfil-conta');
const saudacaoConta = document.querySelector('#boas-vindas-conta');
const botaoSair = document.querySelector('#botao-sair');
const alternarAutenticacao = document.querySelector('#alternar-autenticacao');

function exibirUsuarioAutenticado(usuario) {
  formularioAutenticacao.hidden = Boolean(usuario);
  perfilConta.hidden = !usuario;
  alternarAutenticacao.hidden = Boolean(usuario);
  saudacaoConta.textContent = usuario ? `Sessão iniciada para ${usuario.nome}.` : '';
}

async function carregarUsuarioAtual() {
  try {
    const respostaHttp = await fetch('/auth/me');
    if (respostaHttp.status === 401) return;
    const dadosResposta = await respostaHttp.json();
    if (!respostaHttp.ok) throw new Error(dadosResposta.erro || `Falha ao carregar conta (${respostaHttp.status}).`);
    exibirUsuarioAutenticado(dadosResposta.usuario);
  } catch (erro) {
    console.error('Não foi possível verificar a sessão.', erro);
    estadoAutenticacao.textContent = 'Não foi possível verificar sua sessão. Você ainda pode entrar ou se cadastrar.';
    estadoAutenticacao.dataset.estado = 'erro';
  }
}

formularioAutenticacao.addEventListener('submit', async evento => {
  evento.preventDefault();
  estadoAutenticacao.textContent = '';
  estadoAutenticacao.dataset.estado = 'informacao';

  const dadosFormulario = new FormData(formularioAutenticacao);
  if (dadosFormulario.has('confirmar_senha') && dadosFormulario.get('senha') !== dadosFormulario.get('confirmar_senha')) {
    estadoAutenticacao.textContent = 'As senhas não coincidem.';
    estadoAutenticacao.dataset.estado = 'erro';
    return;
  }

  const dadosEnvio = Object.fromEntries(dadosFormulario.entries());
  delete dadosEnvio.confirmar_senha;
  botaoEnviarAutenticacao.disabled = true;

  try {
    const respostaHttp = await fetch(formularioAutenticacao.dataset.rota, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosEnvio)
    });
    const dadosResposta = await respostaHttp.json();
    if (!respostaHttp.ok) {
      estadoAutenticacao.textContent = dadosResposta.erro || 'Não foi possível acessar sua conta.';
      estadoAutenticacao.dataset.estado = 'erro';
      return;
    }

    window.location.assign('/index.html');
  } catch (erro) {
    console.error('Não foi possível concluir a autenticação.', erro);
    estadoAutenticacao.textContent = 'Não foi possível conectar à loja. Tente novamente.';
    estadoAutenticacao.dataset.estado = 'erro';
  } finally {
    botaoEnviarAutenticacao.disabled = false;
  }
});

botaoSair.addEventListener('click', async () => {
  botaoSair.disabled = true;
  try {
    const respostaHttp = await fetch('/auth/logout', { method: 'POST' });
    if (!respostaHttp.ok) throw new Error(`Falha ao sair (${respostaHttp.status}).`);
    exibirUsuarioAutenticado(null);
    estadoAutenticacao.textContent = '';
  } catch (erro) {
    console.error('Não foi possível encerrar a sessão.', erro);
    estadoAutenticacao.textContent = 'Não foi possível sair da conta. Tente novamente.';
    estadoAutenticacao.dataset.estado = 'erro';
  } finally {
    botaoSair.disabled = false;
  }
});

carregarUsuarioAtual();
