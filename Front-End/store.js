  const carrosselCampanha = document.querySelector('#carrossel-campanhas');
  if (carrosselCampanha) {
    const paineis = [...carrosselCampanha.querySelectorAll('.painel-campanha')];
    const indicadores = [...carrosselCampanha.querySelectorAll('.indicador-campanha')];
    const botaoAnterior = carrosselCampanha.querySelector('.campanha-anterior');
    const botaoProximo = carrosselCampanha.querySelector('.proxima-campanha');
    const botaoPausar = carrosselCampanha.querySelector('.botao-pausar-carrossel');
    const regiaoPaineis = carrosselCampanha.querySelector('.paineis-campanha');
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
    let painelAtivo = 0;
    let temporizadorAvancoAutomatico;
    let estaPausado = movimentoReduzido.matches;
    let ponteiroSobreElemento = false;
    let possuiFoco = false;

    function atualizarPainel(indice, anunciar = false) {
      painelAtivo = (indice + paineis.length) % paineis.length;
      paineis.forEach((painel, indicePainel) => {
        const estaAtivo = indicePainel === painelAtivo;
        if (estaAtivo) painel.querySelector('img').loading = 'eager';
        painel.hidden = !estaAtivo;
        painel.classList.toggle('ativo', estaAtivo);
        indicadores[indicePainel].classList.toggle('ativo', estaAtivo);
        if (estaAtivo) indicadores[indicePainel].setAttribute('aria-current', 'true');
        else indicadores[indicePainel].removeAttribute('aria-current');
      });
      regiaoPaineis.setAttribute('aria-live', anunciar ? 'polite' : 'off');
    }

    function agendarAvancoAutomatico() {
      window.clearInterval(temporizadorAvancoAutomatico);
      if (estaPausado || ponteiroSobreElemento || possuiFoco || document.hidden) return;
      temporizadorAvancoAutomatico = window.setInterval(() => atualizarPainel(painelAtivo + 1), 6000);
    }

    function definirPausado(pausado) {
      estaPausado = pausado;
      botaoPausar.setAttribute('aria-pressed', String(pausado));
      botaoPausar.setAttribute(
        'aria-label',
        pausado ? 'Retomar rotação automática' : 'Pausar rotação automática'
      );
      agendarAvancoAutomatico();
    }

    botaoAnterior.addEventListener('click', () => {
      atualizarPainel(painelAtivo - 1, true);
      agendarAvancoAutomatico();
    });
    botaoProximo.addEventListener('click', () => {
      atualizarPainel(painelAtivo + 1, true);
      agendarAvancoAutomatico();
    });
    indicadores.forEach((marcador, indice) => {
      marcador.addEventListener('click', () => {
        atualizarPainel(indice, true);
        agendarAvancoAutomatico();
      });
    });
    botaoPausar.addEventListener('click', () => {
      definirPausado(botaoPausar.getAttribute('aria-pressed') !== 'true');
    });
    carrosselCampanha.addEventListener('mouseenter', () => {
      ponteiroSobreElemento = true;
      agendarAvancoAutomatico();
    });
    carrosselCampanha.addEventListener('mouseleave', () => {
      ponteiroSobreElemento = false;
      agendarAvancoAutomatico();
    });
    carrosselCampanha.addEventListener('focusin', () => {
      possuiFoco = true;
      agendarAvancoAutomatico();
    });
    carrosselCampanha.addEventListener('focusout', evento => {
      if (!carrosselCampanha.contains(evento.relatedTarget)) {
        possuiFoco = false;
        agendarAvancoAutomatico();
      }
    });
    document.addEventListener('visibilitychange', agendarAvancoAutomatico);
    movimentoReduzido.addEventListener('change', evento => {
      if (evento.matches) definirPausado(true);
    });
    definirPausado(estaPausado);
  }

  const logoParalaxe = document.querySelector('.marca-paralaxe');
  let quadroAnimacaoParalaxe = 0;
  window.addEventListener('scroll', () => {
    if (quadroAnimacaoParalaxe) return;
    quadroAnimacaoParalaxe = window.requestAnimationFrame(() => {
      logoParalaxe.style.setProperty('--deslocamento-paralaxe', `${Math.min(window.scrollY * -0.12, 0)}px`);
      quadroAnimacaoParalaxe = 0;
    });
  }, { passive: true });

  // mobile menu (simple toggle placeholder)
  const botaoMenu = document.querySelector('.botao-menu');
  const linksNavegacao = document.querySelector('.links-navegacao');
  if(botaoMenu){
    botaoMenu.addEventListener('click', ()=>{
      const aberto = linksNavegacao.style.display === 'flex';
      linksNavegacao.style.display = aberto ? 'none' : 'flex';
      if (!aberto) {
        linksNavegacao.style.cssText = 'display:flex; position:absolute; top:100%; left:0; right:0; background:#faf8f2; flex-direction:column; padding:24px 40px; gap:18px; border-bottom:1px solid rgba(61,75,58,0.16);';
      } else {
        linksNavegacao.removeAttribute('style');
      }
    });
  }

  const gradeProdutos = document.querySelector('#grade-produtos');
  const estadoCatalogo = document.querySelector('#estado-catalogo');
  const filtroCategoria = document.querySelector('#filtro-categoria');
  const buscaProdutos = document.querySelector('#busca-produtos');
  const formularioNovidades = document.querySelector('#formulario-novidades');
  const estadoNovidades = document.querySelector('#estado-novidades');
  const quantidadeCarrinho = document.querySelector('#contador-sacola');
  const dialogoCarrinho = document.querySelector('#dialogo-sacola');
  const dialogoConfirmacaoCompra = document.querySelector('#dialogo-confirmacao-compra');
  const listaProdutosConfirmados = document.querySelector('#lista-produtos-confirmados');
  const numeroPedidoConfirmado = document.querySelector('#numero-pedido-confirmado');
  const totalPedidoConfirmado = document.querySelector('#total-pedido-confirmado');
  const documentoPedidoConfirmado = document.querySelector('#documento-pedido-confirmado');
  const dialogoProduto = document.querySelector('#dialogo-produto');
  const imagemDialogoProduto = document.querySelector('#imagem-dialogo-produto');
  const categoriaDialogoProduto = document.querySelector('#categoria-dialogo-produto');
  const tituloDialogoProduto = document.querySelector('#titulo-dialogo-produto');
  const precoDialogoProduto = document.querySelector('#preco-dialogo-produto');
  const descricaoDialogoProduto = document.querySelector('#descricao-dialogo-produto');
  const tamanhoDialogoProduto = document.querySelector('#tamanho-dialogo-produto');
  const materialDialogoProduto = document.querySelector('#material-dialogo-produto');
  const estoqueDialogoProduto = document.querySelector('#estoque-dialogo-produto');
  const tecnicaDialogoProduto = document.querySelector('#tecnica-dialogo-produto');
  const botaoAdicionarDialogoProduto = document.querySelector('#adicionar-dialogo-produto');
  const itensCarrinho = document.querySelector('#itens-sacola');
  const totalCarrinho = document.querySelector('#total-sacola');
  const botaoFinalizarCompra = document.querySelector('#botao-finalizar-compra');
  const estadoFinalizacaoCompra = document.querySelector('#estado-finalizacao-compra');
  const avisoLoginCompra = document.querySelector('#aviso-login-compra');
  const rotuloConta = document.querySelector('#rotulo-conta');
  const botaoSair = document.querySelector('#botao-sair');
  const CHAVE_CARRINHO = 'ecofashion-sacola';
  let produtos = [];
  let categorias = [];
  let carrinho = lerCarrinho();
  let finalizacaoPendente = false;
  let produtoSelecionado = null;
  let usuarioAutenticado = false;

  async function carregarUsuarioAtual() {
    try {
      const respostaHttp = await fetch('/auth/me');
      if (respostaHttp.status === 401) return;
      const dadosResposta = await respostaHttp.json();
      if (!respostaHttp.ok) throw new Error(dadosResposta.erro || `Falha ao carregar conta (${respostaHttp.status}).`);
      usuarioAutenticado = true;
      rotuloConta.textContent = 'Minha conta';
      botaoSair.hidden = false;
      if (!avisoLoginCompra.hidden) {
        avisoLoginCompra.hidden = true;
        estadoFinalizacaoCompra.textContent = '';
        estadoFinalizacaoCompra.dataset.estado = 'informacao';
      }
    } catch (erro) {
      console.error('Não foi possível verificar a sessão.', erro);
    }
  }

  function lerCarrinho() {
    try {
      const dadosSalvos = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || '[]');
      return Array.isArray(dadosSalvos) ? dadosSalvos.filter(item =>
        Number.isInteger(item.id_produto) && typeof item.nome === 'string'
        && Number.isFinite(item.preco) && Number.isInteger(item.quantidade)
        && item.quantidade > 0
      ) : [];
    } catch (erro) {
      console.error('Não foi possível carregar a sacola salva.', erro);
      return [];
    }
  }

  function formatarMoeda(value) {
    return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function exibirMensagemCatalogo(mensagem, estado) {
    estadoCatalogo.textContent = mensagem;
    estadoCatalogo.dataset.estado = estado === 'error' ? 'erro' : 'informacao';
    estadoCatalogo.hidden = false;
  }

  function adicionarImagemOuEspacoReservado(moldura, produto) {
    if (typeof produto.imagem_url === 'string' && produto.imagem_url.trim()) {
      try {
        const urlImagem = new URL(produto.imagem_url, window.location.origin);
        if (urlImagem.protocol === 'http:' || urlImagem.protocol === 'https:') {
          const imagem = document.createElement('img');
          imagem.src = urlImagem.href;
          imagem.alt = produto.nome;
          imagem.loading = 'lazy';
          imagem.addEventListener('error', () => {
            imagem.remove();
            const espacoReservado = document.createElement('span');
            espacoReservado.className = 'espaco-reservado-produto';
            espacoReservado.textContent = 'Imagem indisponível';
            moldura.append(espacoReservado);
          }, { once: true });
          moldura.append(imagem);
          return;
        }
      } catch (erro) {
        console.error('URL de imagem inválida para o produto.', erro);
      }
    }

    const espacoReservado = document.createElement('span');
    espacoReservado.className = 'espaco-reservado-produto';
    espacoReservado.textContent = 'EcoFashion';
    moldura.append(espacoReservado);
  }

  function renderizarProdutos() {
    const termoBusca = buscaProdutos.value.trim().toLocaleLowerCase('pt-BR');
    const categoriaSelecionada = filtroCategoria.value;
    const filtrados = produtos.filter(produto => {
      const correspondeNome = String(produto.nome).toLocaleLowerCase('pt-BR').includes(termoBusca);
      const correspondeCategoria = !categoriaSelecionada || String(produto.id_categoria) === categoriaSelecionada;
      return correspondeNome && correspondeCategoria;
    });

    gradeProdutos.replaceChildren();
    if (filtrados.length === 0) {
      exibirMensagemCatalogo(produtos.length ? 'Nenhum produto corresponde aos filtros.' : 'Nenhum produto cadastrado ainda.', 'info');
      return;
    }

    estadoCatalogo.hidden = true;
    for (const produto of filtrados) {
      const categoria = categorias.find(item => Number(item.id_categoria) === Number(produto.id_categoria));
      const cartao = document.createElement('article');
      cartao.className = 'cartao-produto';

      const moldura = document.createElement('div');
      moldura.className = 'moldura-produto';
      const etiqueta = document.createElement('span');
      etiqueta.className = 'etiqueta';
      etiqueta.textContent = categoria?.nome || 'Coleção';
      moldura.append(etiqueta);
      adicionarImagemOuEspacoReservado(moldura, produto);

      const nome = document.createElement('h3');
      nome.className = 'nome-produto';
      nome.textContent = produto.nome;

      const metadados = document.createElement('div');
      metadados.className = 'metadados-produto';
      const preco = document.createElement('span');
      preco.className = 'preco-produto';
      preco.textContent = formatarMoeda(produto.preco);
      const tamanho = document.createElement('span');
      tamanho.className = 'preco-produto';
      tamanho.textContent = `Tam. ${produto.tamanho}`;
      metadados.append(preco, tamanho);

      const detalhes = document.createElement('p');
      detalhes.className = 'detalhes-produto';
      detalhes.textContent = `${produto.material_sustentavel} · ${Number(produto.estoque)} em estoque`;

      const botaoAdicionar = document.createElement('button');
      botaoAdicionar.type = 'button';
      botaoAdicionar.className = 'botao-adicionar-produto';
      botaoAdicionar.textContent = Number(produto.estoque) > 0 ? 'Adicionar à sacola' : 'Indisponível';
      botaoAdicionar.disabled = Number(produto.estoque) <= 0;
      botaoAdicionar.addEventListener('click', () => adicionarAoCarrinho(produto));

      const linkProduto = document.createElement('a');
      linkProduto.className = 'abrir-detalhes-produto';
      linkProduto.href = `#produto-${produto.id_produto}`;
      linkProduto.setAttribute('aria-label', `Ver detalhes de ${produto.nome}`);
      linkProduto.append(moldura, nome, metadados, detalhes);
      linkProduto.addEventListener('click', evento => {
        evento.preventDefault();
        abrirDetalhesProduto(produto);
      });

      cartao.append(linkProduto, botaoAdicionar);
      gradeProdutos.append(cartao);
      if (typeof observadorIntersecao !== 'undefined') observadorIntersecao.observe(cartao);
    }
  }

  function abrirDetalhesProduto(produto) {
    produtoSelecionado = produto;
    const categoria = categorias.find(item => Number(item.id_categoria) === Number(produto.id_categoria));
    imagemDialogoProduto.replaceChildren();
    adicionarImagemOuEspacoReservado(imagemDialogoProduto, produto);

    categoriaDialogoProduto.textContent = categoria?.nome || 'Coleção';
    tituloDialogoProduto.textContent = produto.nome;
    precoDialogoProduto.textContent = formatarMoeda(produto.preco);
    descricaoDialogoProduto.textContent = produto.descricao || 'Peça autoral EcoFashion.';
    tamanhoDialogoProduto.textContent = produto.tamanho || 'Não informado';
    materialDialogoProduto.textContent = produto.material_sustentavel || 'Não informado';
    estoqueDialogoProduto.textContent = Number(produto.estoque) > 0
      ? `${Number(produto.estoque)} disponível(is)`
      : 'Indisponível';
    tecnicaDialogoProduto.textContent = Number(produto.tecnica_upcycling) > 0
      ? 'Peça feita com técnica de upcycling'
      : 'Peça autoral EcoFashion';
    botaoAdicionarDialogoProduto.disabled = Number(produto.estoque) <= 0;
    botaoAdicionarDialogoProduto.textContent = botaoAdicionarDialogoProduto.disabled ? 'Indisponível' : 'Adicionar à sacola';
    dialogoProduto.showModal();
  }

  function renderizarCarrinho() {
    const quantidade = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
    quantidadeCarrinho.textContent = String(quantidade);
    itensCarrinho.replaceChildren();

    if (carrinho.length === 0) {
      const vazio = document.createElement('p');
      vazio.className = 'aviso-sacola';
      vazio.textContent = 'Sua sacola está vazia.';
      itensCarrinho.append(vazio);
    }

    for (const item of carrinho) {
      const linha = document.createElement('div');
      linha.className = 'linha-sacola';
      const descricao = document.createElement('div');
      const nome = document.createElement('div');
      nome.className = 'nome-linha-sacola';
      nome.textContent = item.nome;
      const metadados = document.createElement('div');
      metadados.className = 'detalhes-linha-sacola';
      metadados.textContent = `${formatarMoeda(item.preco)} cada · ${formatarMoeda(item.preco * item.quantidade)}`;
      descricao.append(nome, metadados);

      const produto = produtos.find(itemProduto => Number(itemProduto.id_produto) === item.id_produto);
      const estoque = Number(produto?.estoque ?? item.estoque);
      const controlesQuantidade = document.createElement('div');
      controlesQuantidade.className = 'quantidade-sacola';
      const diminuir = document.createElement('button');
      diminuir.type = 'button';
      diminuir.textContent = '−';
      diminuir.disabled = item.quantidade <= 1;
      diminuir.setAttribute('aria-label', `Diminuir quantidade de ${item.nome}`);
      diminuir.addEventListener('click', () => alterarQuantidadeCarrinho(item.id_produto, -1));
      const valorQuantidade = document.createElement('span');
      valorQuantidade.textContent = String(item.quantidade);
      const aumentar = document.createElement('button');
      aumentar.type = 'button';
      aumentar.textContent = '+';
      aumentar.disabled = !Number.isFinite(estoque) || item.quantidade >= estoque;
      aumentar.setAttribute('aria-label', `Aumentar quantidade de ${item.nome}`);
      aumentar.addEventListener('click', () => alterarQuantidadeCarrinho(item.id_produto, 1));
      controlesQuantidade.append(diminuir, valorQuantidade, aumentar);
      descricao.append(controlesQuantidade);

      const remover = document.createElement('button');
      remover.type = 'button';
      remover.className = 'remover-sacola';
      remover.textContent = 'Remover';
      remover.setAttribute('aria-label', `Remover ${item.nome} da sacola`);
      remover.addEventListener('click', () => removerDoCarrinho(item.id_produto));
      linha.append(descricao, remover);
      itensCarrinho.append(linha);
    }

    totalCarrinho.textContent = formatarMoeda(carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0));
    botaoFinalizarCompra.disabled = carrinho.length === 0 || finalizacaoPendente;
  }

  function salvarCarrinho() {
    try {
      localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
      renderizarCarrinho();
    } catch (erro) {
      console.error('Não foi possível salvar a sacola neste navegador.', erro);
      exibirMensagemCatalogo('Não foi possível salvar a sacola neste navegador.', 'error');
    }
  }

  function alterarQuantidadeCarrinho(idProduto, alteracao) {
    const item = carrinho.find(itemCarrinho => itemCarrinho.id_produto === idProduto);
    if (!item) return;

    const produto = produtos.find(itemProduto => Number(itemProduto.id_produto) === idProduto);
    const estoque = Number(produto?.estoque ?? item.estoque);
    const proximaQuantidade = item.quantidade + alteracao;
    if (proximaQuantidade < 1) return;
    if (Number.isFinite(estoque) && proximaQuantidade > estoque) {
      estadoFinalizacaoCompra.textContent = 'A quantidade não pode ultrapassar o estoque disponível.';
      estadoFinalizacaoCompra.dataset.estado = 'erro';
      return;
    }

    item.quantidade = proximaQuantidade;
    estadoFinalizacaoCompra.textContent = '';
    estadoFinalizacaoCompra.dataset.estado = 'informacao';
    salvarCarrinho();
  }

  function removerDoCarrinho(idProduto) {
    carrinho = carrinho.filter(item => item.id_produto !== idProduto);
    salvarCarrinho();
  }

  function adicionarAoCarrinho(produto) {
    const existente = carrinho.find(item => item.id_produto === Number(produto.id_produto));
    if (existente && existente.quantidade >= Number(produto.estoque)) {
      exibirMensagemCatalogo('A quantidade solicitada já atingiu o estoque disponível.', 'error');
      return;
    }
    if (existente) {
      existente.quantidade += 1;
      existente.nome = produto.nome;
      existente.preco = Number(produto.preco);
      existente.estoque = Number(produto.estoque);
    }
    else carrinho.push({
      id_produto: Number(produto.id_produto),
      nome: produto.nome,
      preco: Number(produto.preco),
      quantidade: 1,
      estoque: Number(produto.estoque)
    });
    salvarCarrinho();
  }

  async function finalizarCompra() {
    if (carrinho.length === 0 || finalizacaoPendente) return;

    const itensDaCompra = carrinho.map(item => ({ ...item }));
    finalizacaoPendente = true;
    avisoLoginCompra.hidden = true;
    estadoFinalizacaoCompra.textContent = 'Concluindo compra...';
    estadoFinalizacaoCompra.dataset.estado = 'informacao';
    renderizarCarrinho();

    try {
      const respostaHttp = await fetch('/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itens: itensDaCompra.map(item => ({
            id_produto: item.id_produto,
            quantidade: item.quantidade
          }))
        })
      });
      const dadosResposta = await respostaHttp.json();
      if (respostaHttp.status === 401) {
        if (usuarioAutenticado) {
          estadoFinalizacaoCompra.textContent = 'Não foi possível validar sua sessão. Atualize a página e tente novamente.';
          estadoFinalizacaoCompra.dataset.estado = 'erro';
          return;
        }
        estadoFinalizacaoCompra.textContent = 'Entre na sua conta para concluir a compra. Sua sacola continuará salva neste navegador.';
        estadoFinalizacaoCompra.dataset.estado = 'erro';
        avisoLoginCompra.hidden = false;
        return;
      }
      if (!respostaHttp.ok) {
        estadoFinalizacaoCompra.textContent = dadosResposta.erro || 'Não foi possível concluir a compra.';
        estadoFinalizacaoCompra.dataset.estado = 'erro';
        if (respostaHttp.status === 409) carregarCatalogo();
        return;
      }

      listaProdutosConfirmados.replaceChildren(...itensDaCompra.map(item => {
        const produto = document.createElement('li');
        produto.textContent = `${item.nome} · ${item.quantidade} ${item.quantidade === 1 ? 'unidade' : 'unidades'}`;
        return produto;
      }));
      carrinho = [];
      salvarCarrinho();
      numeroPedidoConfirmado.textContent = `#${dadosResposta.id_venda}`;
      totalPedidoConfirmado.textContent = formatarMoeda(dadosResposta.valor_total);
      documentoPedidoConfirmado.textContent = dadosResposta.numero_nota;
      dialogoCarrinho.close();
      dialogoConfirmacaoCompra.showModal();
      carregarCatalogo();
    } catch (erro) {
      console.error('Não foi possível concluir a compra demonstrativa.', erro);
      estadoFinalizacaoCompra.textContent = 'Não foi possível confirmar o resultado da compra. Sua sacola foi mantida; confira os registros antes de tentar novamente.';
      estadoFinalizacaoCompra.dataset.estado = 'erro';
    } finally {
      finalizacaoPendente = false;
      renderizarCarrinho();
    }
  }

  async function carregarCatalogo() {
    exibirMensagemCatalogo('Carregando produtos...', 'info');
    try {
      const [respostaProdutos, respostaCategorias] = await Promise.all([
        fetch('/produtos'),
        fetch('/categorias')
      ]);
      if (!respostaProdutos.ok) throw new Error(`Falha ao carregar produtos (${respostaProdutos.status}).`);
      if (!respostaCategorias.ok) throw new Error(`Falha ao carregar categorias (${respostaCategorias.status}).`);

      const [dadosProdutos, dadosCategorias] = await Promise.all([
        respostaProdutos.json(),
        respostaCategorias.json()
      ]);
      if (!Array.isArray(dadosProdutos) || !Array.isArray(dadosCategorias)) {
        throw new Error('A API retornou um formato inesperado para o catálogo.');
      }

      produtos = dadosProdutos;
      categorias = dadosCategorias;
      const categoriaSelecionada = filtroCategoria.value;
      filtroCategoria.replaceChildren(new Option('Todas as categorias', ''));
      for (const categoria of categorias) {
        const opcao = document.createElement('option');
        opcao.value = String(categoria.id_categoria);
        opcao.textContent = categoria.nome;
        filtroCategoria.append(opcao);
      }
      if (categorias.some(categoria => String(categoria.id_categoria) === categoriaSelecionada)) {
        filtroCategoria.value = categoriaSelecionada;
      }
      for (const item of carrinho) {
        const produto = produtos.find(itemProduto => Number(itemProduto.id_produto) === item.id_produto);
        if (produto) {
          item.nome = produto.nome;
          item.preco = Number(produto.preco);
          item.estoque = Number(produto.estoque);
        }
      }
      renderizarProdutos();
      renderizarCarrinho();
    } catch (erro) {
      console.error('Não foi possível carregar o catálogo.', erro);
      exibirMensagemCatalogo('Não foi possível carregar os produtos. Verifique a conexão com a API e tente recarregar a página.', 'error');
    }
  }

  buscaProdutos.addEventListener('input', renderizarProdutos);
  filtroCategoria.addEventListener('change', renderizarProdutos);
  formularioNovidades.addEventListener('submit', evento => {
    evento.preventDefault();
    estadoNovidades.textContent = 'A inscrição na newsletter ainda não está disponível nesta versão.';
  });
  document.querySelector('#abrir-sacola').addEventListener('click', () => {
    renderizarCarrinho();
    dialogoCarrinho.showModal();
  });
  document.querySelector('.botao-sacola').addEventListener('click', () => {
    renderizarCarrinho();
    dialogoCarrinho.showModal();
  });
  document.querySelector('#fechar-sacola').addEventListener('click', () => dialogoCarrinho.close());
  document.querySelector('#botao-voltar-loja').addEventListener('click', () => {
    dialogoConfirmacaoCompra.close();
    document.querySelector('#colecao').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('#fechar-dialogo-produto').addEventListener('click', () => dialogoProduto.close());
  botaoAdicionarDialogoProduto.addEventListener('click', () => {
    if (!produtoSelecionado) return;
    adicionarAoCarrinho(produtoSelecionado);
    dialogoProduto.close();
  });
  botaoFinalizarCompra.addEventListener('click', finalizarCompra);
  botaoSair.addEventListener('click', async () => {
    try {
      const respostaHttp = await fetch('/auth/logout', { method: 'POST' });
      if (!respostaHttp.ok) throw new Error(`Falha ao sair (${respostaHttp.status}).`);
      usuarioAutenticado = false;
      rotuloConta.textContent = 'Entrar';
      botaoSair.hidden = true;
    } catch (erro) {
      console.error('Não foi possível encerrar a sessão.', erro);
      window.alert('Não foi possível sair da conta. Tente novamente.');
    }
  });

  renderizarCarrinho();
  carregarCatalogo();
  carregarUsuarioAtual();
