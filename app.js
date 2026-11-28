// =========================================================
// BANCO TEMPORÁRIO (sessionStorage - reseta ao dar F5)
// =========================================================
const navEntries = performance.getEntriesByType("navigation");
if (navEntries.length > 0 && navEntries[0].type === "reload") {
  sessionStorage.removeItem("appInfantilDB");
  sessionStorage.removeItem("reelIndexAtual");
  sessionStorage.removeItem("termoBuscaAtual");
  sessionStorage.removeItem("buscaExecutada");
  sessionStorage.removeItem("ultimaPaginaDaBusca");
}

const ESTADO_INICIAL = {
  favoritosIds: ["luna", "sid", "dora", "wildkratts"],
  listas: [
    {
      id: "lista-1",
      nome: "Desenhos para alunos do fundamental 1:",
      itens: ["pocoyo", "octonautas", "scooby", "picapau", "sarah"]
    }
  ],
  avaliacoes: {
    bluey: [
      { autor: "Davi", nota: 5, titulo: "Incrível!", texto: "Esse desenho é espetacular meu filho de 3 anos adorou muito! Ele gostou tanto que deu para ver a alegria no rosto dele" },
      { autor: "Maria", nota: 5, titulo: "Sensacional", texto: "Aprendizado leve e divertido para assistir em família." },
      { autor: "Lucas", nota: 4.5, titulo: "Muito educativo", texto: "Os pais aprendem tanto quanto as crianças com as brincadeiras do Bandit e da Chilli." },
      { autor: "Carla", nota: 5, titulo: "O favorito aqui de casa", texto: "Episódios curtos, criativos e sem exageros visuais. Recomendo demais!" }
    ],
    monica: [
      { autor: "Renata", nota: 4.5, titulo: "Clássico atemporal!", texto: "Cresci lendo os gibis e agora assisto os episódios do Bairro do Limoeiro com meus filhos. Muito divertido!" },
      { autor: "Felipe", nota: 4, titulo: "Ótimas histórias", texto: "Os planos infalíveis do Cebolinha continuam engraçados demais, mas alguns episódios recentes são bem curtinhos." },
      { autor: "Patrícia", nota: 5, titulo: "Cultura brasileira", texto: "Excelente para incentivar a leitura e a amizade entre as crianças." },
      { autor: "Thiago", nota: 4, titulo: "Bom entretenimento", texto: "Divertido para ver em família nos fins de semana, prende bem a atenção." }
    ],
    galinha: [
      { autor: "Camila", nota: 4.5, titulo: "Salva na hora do almoço!", texto: "Meu bebê fica hipnotizado com as músicas e as cores. Ajuda muito no dia a dia." },
      { autor: "Rafael", nota: 4, titulo: "Músicas clássicas", texto: "Ótimo para ensinar cantigas antigas para os pequenos, só enjoa um pouco para os adultos depois de repetir muito." },
      { autor: "Juliana", nota: 5, titulo: "Perfeito para bebês", texto: "Animação simples, alegre e muito bem feita para a primeira infância." },
      { autor: "Bruno", nota: 4, titulo: "Bem educativo", texto: "Ajuda bastante na coordenação motora e nas primeiras palavras." }
    ]
  },
  minhaNota: {}
};

const CATALOGO = {
  bluey:      { id: "bluey",      titulo: "Bluey",                       imagem: "images/rectangle-7-199.png",  link: "bluey.html",   pronto: true },
  monica:     { id: "monica",     titulo: "Turma da Mônica",             imagem: "images/monica.jpg",           link: "monica.html",  pronto: true },
  galinha:    { id: "galinha",    titulo: "Galinha Pintadinha",          imagem: "images/rectangle-7-47.png",   link: "galinha.html", pronto: true },
  ben10:      { id: "ben10",      titulo: "Ben 10 (2005)",               imagem: "images/rectangle-29-399.png", link: "#",            pronto: false },
  luna:       { id: "luna",       titulo: "O Show da Luna!",             imagem: "images/rectangle-21-73.png",  link: "#",            pronto: false },
  sid:        { id: "sid",        titulo: "Sid, o Cientista",            imagem: "images/rectangle-23-74.png",  link: "#",            pronto: false },
  dora:       { id: "dora",       titulo: "Dora, a Aventureira",         imagem: "images/rectangle-13-55.png",  link: "#",            pronto: false },
  wildkratts: { id: "wildkratts", titulo: "Go, Diego, Go!",              imagem: "images/rectangle-15-56.png",  link: "#",            pronto: false },
  pocoyo:     { id: "pocoyo",     titulo: "Pocoyo",                      imagem: "images/rectangle-8-48.png",   link: "#",            pronto: false },
  octonautas: { id: "octonautas", titulo: "Octonautas",                  imagem: "images/octonautas.jpg",       link: "#",            pronto: false },
  scooby:     { id: "scooby",     titulo: "Scooby-Doo",                  imagem: "images/rectangle-24-83.png",  link: "#",            pronto: false },
  picapau:    { id: "picapau",    titulo: "Pica-Pau",                    imagem: "images/rectangle-26-84.png",  link: "#",            pronto: false },
  sarah:      { id: "sarah",      titulo: "Sarah & Duck",                imagem: "images/SARAH.jpg",            link: "#",            pronto: false },
  beyblade:   { id: "beyblade",   titulo: "Beyblade: Metal Fusion",      imagem: "images/beyblade.jpg",         link: "#",            pronto: false }
};

function getAppData() {
  const salvo = sessionStorage.getItem("appInfantilDB");
  if (!salvo) {
    sessionStorage.setItem("appInfantilDB", JSON.stringify(ESTADO_INICIAL));
    return JSON.parse(JSON.stringify(ESTADO_INICIAL));
  }
  return JSON.parse(salvo);
}

function saveAppData(data) {
  sessionStorage.setItem("appInfantilDB", JSON.stringify(data));
  window.dispatchEvent(new Event("appDataChanged"));
}

function resetAppData() {
  sessionStorage.setItem("appInfantilDB", JSON.stringify(ESTADO_INICIAL));
  sessionStorage.removeItem("reelIndexAtual");
}

// =========================================================
// FAVORITOS E LISTAS
// =========================================================
function isFavorito(desenhoId) {
  const data = getAppData();
  return data.favoritosIds.includes(desenhoId);
}

function isSalvoEmAlgumaLista(desenhoId) {
  const data = getAppData();
  return data.listas.some(lista => lista.itens.includes(desenhoId));
}

function toggleFavorito(desenhoId) {
  const data = getAppData();
  const idx = data.favoritosIds.indexOf(desenhoId);
  let adicionou = false;

  if (idx === -1) {
    data.favoritosIds.push(desenhoId);
    adicionou = true;
  } else {
    data.favoritosIds.splice(idx, 1);
  }

  saveAppData(data);
  return adicionou;
}

function mostrarToast(mensagem) {
  let toast = document.getElementById("appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.className = "app-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = mensagem;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// =========================================================
// MODAL DE SALVAR EM LISTA
// =========================================================
function abrirModalSalvarEmLista(desenhoId) {
  const data = getAppData();
  const item = CATALOGO[desenhoId];
  if (!item) return;

  fecharModais();

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay active";
  overlay.id = "modalOverlay";

  let listasHTML = "";
  if (data.listas.length === 0) {
    listasHTML = `<p class="modal-empty">Nenhuma lista criada ainda.</p>`;
  } else {
    listasHTML = data.listas.map((lista) => {
      const jaTem = lista.itens.includes(desenhoId);
      return `
        <button type="button" class="modal-list-option ${jaTem ? 'saved' : ''}" data-lista-id="${lista.id}">
          <span>${lista.nome.replace(':', '')}</span>
          <i class="ph-fill ${jaTem ? 'ph-check-circle' : 'ph-plus-circle'}"></i>
        </button>
      `;
    }).join("");
  }

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Salvar "${item.titulo}" em:</h3>
        <button type="button" class="modal-close" id="closeModalBtn"><i class="ph-bold ph-x"></i></button>
      </div>
      <div class="modal-body">
        ${listasHTML}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-secondary" id="btnNovaListaDireto">+ Nova lista</button>
        <button type="button" class="btn-primary" id="btnConcluirSaveModal">Concluir</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closeModalBtn").addEventListener("click", fecharModais);
  document.getElementById("btnConcluirSaveModal").addEventListener("click", fecharModais);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) fecharModais();
  });

  overlay.querySelectorAll(".modal-list-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const listaId = btn.dataset.listaId;
      const db = getAppData();
      const listaAlvo = db.listas.find(l => l.id === listaId);
      const icon = btn.querySelector("i");

      if (listaAlvo) {
        const pos = listaAlvo.itens.indexOf(desenhoId);
        if (pos === -1) {
          listaAlvo.itens.push(desenhoId);
          btn.classList.add("saved");
          icon.className = "ph-fill ph-check-circle";
          mostrarToast(`Adicionado em "${listaAlvo.nome.replace(':', '')}"!`);
        } else {
          listaAlvo.itens.splice(pos, 1);
          btn.classList.remove("saved");
          icon.className = "ph-fill ph-plus-circle";
          mostrarToast(`Removido de "${listaAlvo.nome.replace(':', '')}"!`);
        }
        saveAppData(db);
      }
    });
  });

  document.getElementById("btnNovaListaDireto").addEventListener("click", () => {
    abrirModalCriarLista((novaLista) => {
      const db = getAppData();
      const listaCriada = db.listas.find(l => l.id === novaLista.id);
      if (listaCriada && !listaCriada.itens.includes(desenhoId)) {
        listaCriada.itens.push(desenhoId);
        saveAppData(db);
        mostrarToast(`Lista criada e "${item.titulo}" salvo!`);
      }
    });
  });
}

function abrirModalCriarLista(callbackPosCriacao) {
  fecharModais();

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay active";
  overlay.id = "modalOverlay";

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>Criar nova lista</h3>
        <button type="button" class="modal-close" id="closeModalBtn"><i class="ph-bold ph-x"></i></button>
      </div>
      <div class="modal-body">
        <label class="modal-label" for="inputNomeLista">Nome da lista:</label>
        <input type="text" id="inputNomeLista" class="modal-input" placeholder="Ex: Desenhos para aluno do fundamental 2" maxlength="50">
      </div>
      <div class="modal-footer">
        <button type="button" class="btn-secondary" id="cancelModalBtn">Cancelar</button>
        <button type="button" class="btn-primary" id="confirmCriarListaBtn">Criar lista</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const input = document.getElementById("inputNomeLista");
  input.focus();

  document.getElementById("closeModalBtn").addEventListener("click", fecharModais);
  document.getElementById("cancelModalBtn").addEventListener("click", fecharModais);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) fecharModais();
  });

  const confirmar = () => {
    const nomeDigitado = input.value.trim();
    if (!nomeDigitado) {
      input.focus();
      return;
    }
    const db = getAppData();
    const nomeFormatado = nomeDigitado.endsWith(":") ? nomeDigitado : `${nomeDigitado}:`;
    const novaLista = {
      id: "lista-" + Date.now(),
      nome: nomeFormatado,
      itens: []
    };
    db.listas.push(novaLista);
    saveAppData(db);
    fecharModais();
    mostrarToast("Lista criada!");
    if (typeof callbackPosCriacao === "function") {
      callbackPosCriacao(novaLista);
    }
  };

  document.getElementById("confirmCriarListaBtn").addEventListener("click", confirmar);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") confirmar();
  });
}

// =========================================================
// MODAL DE AVALIAÇÃO DO DESENHO (CRIA, EDITA E EXCLUI)
// =========================================================
function abrirModalAvaliacao(desenhoId, notaEscolhida, aoSalvarCallback, aoCancelarCallback) {
  fecharModais();

  const db = getAppData();
  const avaliacaoExistente = (db.avaliacoes && db.avaliacoes[desenhoId])
    ? db.avaliacoes[desenhoId].find(av => av.autor === "Você")
    : null;

  const tituloInicial = avaliacaoExistente ? avaliacaoExistente.titulo : "";
  const textoInicial = avaliacaoExistente ? avaliacaoExistente.texto : "";
  const tituloModal = avaliacaoExistente ? "Editar avaliação" : "Sua avaliação";

  const overlay = document.createElement("div");
  overlay.className = "modal-overlay active";
  overlay.id = "modalOverlay";

  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-header">
        <h3>${tituloModal} (${notaEscolhida.toString().replace('.', ',')} <i class="ph-fill ph-star" style="color:#ffb800;"></i>)</h3>
        <button type="button" class="modal-close" id="closeModalBtn"><i class="ph-bold ph-x"></i></button>
      </div>
      <div class="modal-body">
        <label class="modal-label" for="inputTituloAval">Título da avaliação *</label>
        <input type="text" id="inputTituloAval" class="modal-input" placeholder="Ex: Muito divertido!" maxlength="45">

        <label class="modal-label" for="inputDescAval" style="margin-top:4px;">Descrição da avaliação *</label>
        <textarea id="inputDescAval" class="modal-input modal-textarea" rows="3" placeholder="Conte o que achou deste desenho..." maxlength="220"></textarea>
        <p id="avalErrorMsg" style="color:#f87171;font-size:0.72rem;display:none;">Preencha o título e a descrição para concluir.</p>
      </div>
      <div class="modal-footer" style="justify-content: ${avaliacaoExistente ? 'space-between' : 'flex-end'};">
        ${avaliacaoExistente ? `<button type="button" class="btn-danger-modal" id="deleteAvalBtn"><i class="ph-bold ph-trash"></i> Excluir</button>` : ''}
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-secondary" id="cancelAvalBtn">Cancelar</button>
          <button type="button" class="btn-primary" id="confirmAvalBtn">Concluir</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const inputTitulo = document.getElementById("inputTituloAval");
  const inputDesc = document.getElementById("inputDescAval");
  const errorMsg = document.getElementById("avalErrorMsg");

  inputTitulo.value = tituloInicial;
  inputDesc.value = textoInicial;
  inputTitulo.focus();

  const cancelarFechar = () => {
    fecharModais();
    if (typeof aoCancelarCallback === "function") aoCancelarCallback();
  };

  document.getElementById("closeModalBtn").addEventListener("click", cancelarFechar);
  document.getElementById("cancelAvalBtn").addEventListener("click", cancelarFechar);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) cancelarFechar();
  });

  const btnExcluir = document.getElementById("deleteAvalBtn");
  if (btnExcluir) {
    btnExcluir.addEventListener("click", () => {
      const bancoAtual = getAppData();
      if (bancoAtual.avaliacoes && bancoAtual.avaliacoes[desenhoId]) {
        bancoAtual.avaliacoes[desenhoId] = bancoAtual.avaliacoes[desenhoId].filter(av => av.autor !== "Você");
      }
      if (bancoAtual.minhaNota) {
        delete bancoAtual.minhaNota[desenhoId];
      }
      saveAppData(bancoAtual);
      fecharModais();
      mostrarToast("Avaliação excluída!");
      if (typeof aoSalvarCallback === "function") aoSalvarCallback();
    });
  }

  document.getElementById("confirmAvalBtn").addEventListener("click", () => {
    const titulo = inputTitulo.value.trim();
    const texto = inputDesc.value.trim();

    if (!titulo || !texto) {
      errorMsg.style.display = "block";
      if (!titulo) inputTitulo.focus();
      else inputDesc.focus();
      return;
    }

    const bancoAtual = getAppData();
    if (!bancoAtual.avaliacoes) bancoAtual.avaliacoes = {};
    if (!bancoAtual.avaliacoes[desenhoId]) bancoAtual.avaliacoes[desenhoId] = [];
    if (!bancoAtual.minhaNota) bancoAtual.minhaNota = {};

    bancoAtual.avaliacoes[desenhoId] = bancoAtual.avaliacoes[desenhoId].filter(av => av.autor !== "Você");
    bancoAtual.avaliacoes[desenhoId].unshift({
      autor: "Você",
      nota: notaEscolhida,
      titulo: titulo,
      texto: texto
    });

    bancoAtual.minhaNota[desenhoId] = notaEscolhida;
    saveAppData(bancoAtual);
    fecharModais();
    mostrarToast(avaliacaoExistente ? "Avaliação atualizada!" : "Avaliação publicada!");
    if (typeof aoSalvarCallback === "function") aoSalvarCallback();
  });
}

function fecharModais() {
  const existente = document.getElementById("modalOverlay");
  if (existente) existente.remove();
}

// =========================================================
// ARRASTE COM INÉRCIA PARA TODOS OS CARROSSÉIS
// =========================================================
function iniciarCarrosseis() {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach((carousel) => {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;
    let velocity = 0;
    let lastX = 0;
    let momentumID;

    carousel.addEventListener("dragstart", (e) => e.preventDefault());

    const beginMomentum = () => {
      cancelAnimationFrame(momentumID);
      const step = () => {
        carousel.scrollLeft -= velocity;
        velocity *= 0.93;
        if (Math.abs(velocity) > 0.5) {
          momentumID = requestAnimationFrame(step);
        }
      };
      momentumID = requestAnimationFrame(step);
    };

    carousel.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      cancelAnimationFrame(momentumID);
      isDown = true;
      moved = false;
      startX = e.clientX;
      lastX = e.clientX;
      scrollLeft = carousel.scrollLeft;
      velocity = 0;
    });

    carousel.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      const x = e.clientX;
      const walk = (x - startX) * 1.2;
      velocity = (x - lastX) * 1.1;
      lastX = x;

      if (Math.abs(x - startX) > 5) {
        moved = true;
        if (!carousel.hasPointerCapture(e.pointerId)) {
          carousel.setPointerCapture(e.pointerId);
        }
      }

      if (moved) {
        carousel.scrollLeft = scrollLeft - walk;
      }
    });

    const stopDrag = (e) => {
      if (!isDown) return;
      isDown = false;
      if (carousel.hasPointerCapture(e.pointerId)) {
        carousel.releasePointerCapture(e.pointerId);
      }
      if (moved) {
        beginMomentum();
      }
    };

    carousel.addEventListener("pointerup", stopDrag);
    carousel.addEventListener("pointercancel", stopDrag);

    carousel.addEventListener("click", (e) => {
      if (moved) e.preventDefault();
    });
  });
}

document.addEventListener("DOMContentLoaded", iniciarCarrosseis);
// Impede que links com href="#" puxem a página para o topo ao clicar
document.addEventListener("click", (e) => {
  const linkVazio = e.target.closest('a[href="#"]');
  if (linkVazio) {
    e.preventDefault();
  }
});

// Volta para a tela exata de onde o usuário veio (Busca, Favoritos, Descobertas ou Início)
function voltarPaginaAnterior() {
  if (window.history.length > 1 && document.referrer !== "") {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

// Intercepta cliques na aba BUSCA do menu inferior:
// Se o usuário saiu de um desenho aberto pela Busca, volta direto para o desenho!
document.addEventListener("click", (e) => {
  const linkBusca = e.target.closest('.bottom-nav a[href="busca.html"]');
  if (linkBusca) {
    const ultimaPagina = sessionStorage.getItem("ultimaPaginaDaBusca");
    const paginaAtual = window.location.pathname.split("/").pop();
    if (ultimaPagina && paginaAtual !== ultimaPagina) {
      e.preventDefault();
      window.location.href = ultimaPagina;
    }
  }
});

// Seta de voltar (←) no topo esquerdo das páginas de detalhes
function voltarPaginaAnterior() {
  const veioDaBusca = sessionStorage.getItem("ultimaPaginaDaBusca");
  if (veioDaBusca) {
    // Limpa a página do desenho para voltar para a tela de resultados da Busca
    sessionStorage.removeItem("ultimaPaginaDaBusca");
    window.location.href = "busca.html";
    return;
  }

  if (window.history.length > 1 && document.referrer !== "") {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

// Se o usuário entrar em um desenho por outra tela (Início/Favoritos), não sobrescreve com a busca antiga
document.addEventListener("click", (e) => {
  const linkDesenho = e.target.closest('a[href="bluey.html"], a[href="monica.html"], a[href="galinha.html"]');
  if (linkDesenho) {
    sessionStorage.removeItem("ultimaPaginaDaBusca");
  }
});