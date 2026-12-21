// Service worker da extensão. Guarda quais abas estão sendo acompanhadas, tira os prints
// e deixa cada evento numa chave própria do storage para o painel transformar em nota.
const INTERVALO_PRINT = 1000;
let ultimoPrint = 0;

chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});

// No modo "navegador de teste" (aberto pelo comando qa-scout), toda aba de site é acompanhada.
async function estado() {
  const { abas = [], capturando: ligado = false, capturarAte = null } = await chrome.storage.session.get(['abas', 'capturando', 'capturarAte']);
  // Acabou o tempo planejado da sessão: para de capturar mesmo com o painel fechado.
  const capturando = ligado && !(capturarAte && Date.now() >= capturarAte);
  const { 'qascout.modo': modo } = await chrome.storage.local.get('qascout.modo');
  const todas = modo === 'navegador';
  const acompanha = tab => todas ? /^(https?|file):/.test(tab.url || '') : abas.includes(tab.id);
  return { abas, capturando, todas, acompanha };
}

// O acesso aos sites é opcional no manifesto: a pessoa concede na primeira vez que clica em
// "Acompanhar a aba atual" (o print exige acesso a todos os sites; não dá para pedir site a site).
// Com o acesso concedido, o pagina.js passa a rodar desde o início de cada página para pegar
// erros de JavaScript; sem ele, nada é registrado.
const ACESSO = { origins: ['<all_urls>'] };
const SCRIPT_PAGINA = { id: 'qascout-pagina', matches: ['http://*/*', 'https://*/*', 'file:///*'], js: ['extensao/pagina.js'], runAt: 'document_start', world: 'MAIN', allFrames: true };
async function sincronizaScriptPagina() {
  const tem = await chrome.permissions.contains(ACESSO);
  const ativos = await chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT_PAGINA.id] });
  if (tem && !ativos.length) await chrome.scripting.registerContentScripts([SCRIPT_PAGINA]).catch(() => {});
  if (!tem && ativos.length) await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_PAGINA.id] }).catch(() => {});
}
sincronizaScriptPagina();
chrome.permissions.onAdded.addListener(sincronizaScriptPagina);
chrome.permissions.onRemoved.addListener(sincronizaScriptPagina);

async function injeta(tabId) {
  try {
    // Abas já abertas antes do acesso não receberam o pagina.js: injeta também (ele não roda duas vezes).
    // allFrames: iframes do mesmo site também são capturados (o content.js ignora os de outros sites).
    await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ['extensao/pagina.js'], world: 'MAIN' }).catch(() => {});
    await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, files: ['extensao/content.js'] });
    return true;
  } catch (e) { return false; }
}

// Endereços vão para notas, relatório e bug copiado no Jira/GitHub: antes de gravar, some usuário e
// senha da URL e os valores com cara de segredo viram "***" (GHSA-cfw4-mm55-5g5v). Parâmetros comuns,
// como ?cep=01001000 ou ?pagina=2, ficam como estão, porque ajudam a reproduzir.
const CHAVE_SENSIVEL = /token|code|secret|senha|pass|pwd|auth|session|sess|sid|key|sig|jwt|otp|nonce|state|cookie|bearer|credential|ticket|hash|email|cpf/i;
const PARECE_SEGREDO = v => /^eyJ[\w-]+\.[\w-]+/.test(v) // JWT
  || (v.length >= 24 && /[a-z]/i.test(v) && /\d/.test(v) && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v));
function mascaraParams(texto) {
  const params = new URLSearchParams(texto);
  let mudou = false;
  for (const [k, v] of [...params]) if (v && (CHAVE_SENSIVEL.test(k) || PARECE_SEGREDO(v))) { params.set(k, '***'); mudou = true; }
  return mudou ? params.toString().replace(/%2A%2A%2A/g, '***') : texto;
}
function mascaraUrl(url) {
  let u;
  try { u = new URL(url); } catch (e) { return String(url || ''); }
  u.username = ''; u.password = '';
  u.pathname = u.pathname.split('/').map(seg => PARECE_SEGREDO(decodeURIComponentSeguro(seg)) ? '***' : seg).join('/');
  if (u.search) u.search = mascaraParams(u.search.slice(1));
  // No fragmento: rotas de SPA (#/checkout) ficam; parâmetros (#access_token=...) passam pela mesma máscara.
  if (u.hash.includes('=')) {
    const h = u.hash.slice(1), i = h.indexOf('?');
    u.hash = i >= 0 ? h.slice(0, i + 1) + mascaraParams(h.slice(i + 1)) : mascaraParams(h);
  }
  return u.href;
}
function decodeURIComponentSeguro(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

async function guardaEvento(ev) {
  if (ev.url) ev.url = mascaraUrl(String(ev.url)).slice(0, 2000);
  // Título e URL vêm da página: com limite, uma página com título gigante não enche o storage (#103).
  if (ev.titulo != null) ev.titulo = String(ev.titulo).slice(0, 300);
  const chave = `qascout.ev.${ev.ts}.${Math.random().toString(36).slice(2, 7)}`;
  await chrome.storage.local.set({ [chave]: ev });
  await contaNoIndicador(ev);
}

// Com o painel fechado a captura continua: os eventos esperam no storage até o painel abrir.
// O painel mantém uma porta aberta ("painel"); sem nenhuma, as abas acompanhadas mostram o aviso
// flutuante (content.js) com quantos registros já esperam e o último. painéis fica no storage.session
// para sobreviver ao service worker dormir.
const IND = 'qascout.indicador';
let fila = Promise.resolve();
const emFila = f => (fila = fila.then(f, f));
async function painelAberto() { return ((await chrome.storage.session.get('paineis')).paineis || 0) > 0; }
function atualizaIndicador() {
  return emFila(async () => {
    const { capturando } = await estado();
    const aberto = await painelAberto();
    const { [IND]: atual = {} } = await chrome.storage.local.get(IND);
    const ativo = capturando && !aberto;
    if (!ativo) { if (atual.ativo || atual.n) await chrome.storage.local.set({ [IND]: { ativo: false } }); return; }
    const { capturarAte = null } = await chrome.storage.session.get('capturarAte');
    if (!atual.ativo || atual.ate !== capturarAte) await chrome.storage.local.set({ [IND]: { ...(atual.ativo ? atual : { n: 0, ultimo: '' }), ativo: true, desde: atual.ativo ? atual.desde : Date.now(), ate: capturarAte } });
  });
}
function contaNoIndicador(ev) {
  return emFila(async () => {
    const { [IND]: atual } = await chrome.storage.local.get(IND);
    if (!atual || !atual.ativo) return;
    await chrome.storage.local.set({ [IND]: { ...atual, n: (atual.n || 0) + 1, ultimo: String(ev.desc || '').slice(0, 90) } });
  });
}
chrome.runtime.onConnect.addListener(porta => {
  if (porta.name !== 'painel') return;
  emFila(async () => chrome.storage.session.set({ paineis: ((await chrome.storage.session.get('paineis')).paineis || 0) + 1 })).then(atualizaIndicador);
  porta.onDisconnect.addListener(() => {
    emFila(async () => chrome.storage.session.set({ paineis: Math.max(0, ((await chrome.storage.session.get('paineis')).paineis || 0) - 1) })).then(atualizaIndicador);
  });
});
chrome.storage.onChanged.addListener((m, area) => { if (area === 'session' && (m.capturando || m.capturarAte)) atualizaIndicador(); });

// Os atalhos do content.js (Alt+número, Alt+Shift+M) só valem nas abas acompanhadas com a captura
// ligada (#107). Cada aba pergunta ao carregar; aqui avisa todas quando o estado muda.
async function estadoAtalhos(tab) {
  const { capturando, acompanha } = await estado();
  const { capturarAte = null } = await chrome.storage.session.get('capturarAte');
  return { ativo: capturando && acompanha(tab), ate: capturarAte };
}
async function avisaAtalhos() {
  const abas = await chrome.tabs.query({});
  for (const tab of abas) {
    if (!/^(https?|file):/.test(tab.url || '')) continue;
    const r = await estadoAtalhos(tab);
    chrome.tabs.sendMessage(tab.id, { cmd: 'atalhos', ...r }).catch(() => {});
  }
}
chrome.storage.onChanged.addListener((m, area) => {
  if ((area === 'session' && (m.capturando || m.capturarAte || m.abas)) || (area === 'local' && m['qascout.modo'])) avisaAtalhos().catch(() => {});
});
// Navegador reaberto: nenhum painel aberto ainda e nenhuma captura em andamento.
chrome.runtime.onStartup.addListener(() => chrome.storage.local.set({ [IND]: { ativo: false } }));

// sidePanel.open só vale no gesto do clique: nada de await antes dele. O modo fica guardado em memória.
let modoAtual = null;
chrome.storage.local.get('qascout.modo').then(r => { modoAtual = r['qascout.modo'] || ''; });
chrome.storage.onChanged.addListener((m, area) => { if (area === 'local' && m['qascout.modo']) modoAtual = m['qascout.modo'].newValue || ''; });
async function abrePainel(tab) {
  if (modoAtual !== 'navegador') { await chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {}); return; }
  // No navegador de teste o painel é uma janela popup: traz de volta ou abre outra.
  const url = chrome.runtime.getURL('index.html');
  // Padrão de URL do tabs.query não aceita chrome-extension://: filtra à mão.
  const aba = (await chrome.tabs.query({})).find(t => (t.url || '').startsWith(url));
  if (aba) { await chrome.windows.update(aba.windowId, { focused: true }).catch(() => {}); return; }
  await chrome.windows.create({ url, type: 'popup', width: 440, height: 900, left: 0, top: 0 }).catch(() => {});
}

// Tira o aviso flutuante da frente antes do print, para ele não aparecer na evidência.
async function printSemIndicador(tab) {
  const { [IND]: st } = await chrome.storage.local.get(IND);
  const oculta = valor => chrome.tabs.sendMessage(tab.id, { cmd: 'ocultarIndicador', valor }, { frameId: 0 }).catch(() => {});
  if (st && st.ativo) await oculta(true);
  try { return await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 70 }); }
  finally { if (st && st.ativo) oculta(false); }
}

chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (msg && msg.qaScout && sender.tab) { registra(msg, sender.tab); return; }
  if (msg && msg.cmd === 'atalhos' && sender.tab) {
    estadoAtalhos(sender.tab).then(responder);
    return true;
  }
  if (msg && msg.cmd === 'quadros' && sender.tab) {
    estado().then(({ acompanha }) => { if (acompanha(sender.tab)) injeta(sender.tab.id); });
    return;
  }
  // Ligar e desligar a captura e escolher abas só vale vindo de uma página da própria extensão (o
  // painel); um content script, que roda junto da página em teste, não manda nisso (#103).
  const daExtensao = typeof sender.url === 'string' && sender.url.startsWith(chrome.runtime.getURL(''));
  if (msg && ['acompanhar', 'parar', 'capturando'].includes(msg.cmd) && !daExtensao) return;
  if (msg && msg.cmd === 'acompanhar') {
    (async () => {
      const { abas } = await estado();
      const ok = await injeta(msg.tabId);
      if (ok && !abas.includes(msg.tabId)) abas.push(msg.tabId);
      await chrome.storage.session.set({ abas });
      responder({ ok });
    })();
    return true;
  }
  if (msg && msg.cmd === 'parar') {
    estado().then(({ abas }) => chrome.storage.session.set({ abas: abas.filter(id => id !== msg.tabId) })).then(() => responder({ ok: true }));
    return true;
  }
  if (msg && msg.cmd === 'abrirPainel' && sender.tab) { abrePainel(sender.tab); return; }
  if (msg && msg.cmd === 'capturando') {
    chrome.storage.session.set({ capturando: !!msg.valor, capturarAte: msg.ate || null }).then(() => responder({ ok: true }));
    return true;
  }
});

// No máximo LIMITE_TAXA eventos por aba a cada segundo; o que passar disso é descartado, para uma
// página não encher o storage nem travar o painel (GHSA-vh88-r3m4-957w).
const LIMITE_TAXA = 60;
const taxa = new Map(); // tabId -> { inicio, n }
function dentroDaTaxa(tabId) {
  const agora = Date.now(), t = taxa.get(tabId);
  if (!t || agora - t.inicio >= 1000) { taxa.set(tabId, { inicio: agora, n: 1 }); return true; }
  return ++t.n <= LIMITE_TAXA;
}
async function registra(msg, tab) {
  if (!dentroDaTaxa(tab.id)) return;
  const { capturando, acompanha } = await estado();
  if (!capturando || !acompanha(tab)) return;
  const ev = { tipo: String(msg.tipo).slice(0, 20), desc: String(msg.desc || '').slice(0, 300), url: msg.url, titulo: msg.titulo, ts: msg.ts };
  if (msg.chave) Object.assign(ev, { chave: msg.chave, vezes: msg.vezes || 1 });
  // Erro de JavaScript chega sugerido como bug; console.error, como risco. A testadora decide na revisão.
  if (msg.tipo === 'erro') ev.nota = msg.grave ? 'bug' : 'ris';
  if (msg.tipo === 'marca' && msg.nota) ev.nota = msg.nota;
  const marca = msg.tipo === 'marca';
  if (tab.active && (marca || (msg.tipo === 'clique' && Date.now() - ultimoPrint >= INTERVALO_PRINT))) {
    if (!marca) ultimoPrint = Date.now();
    try {
      ev.img = await printSemIndicador(tab);
      if (!marca) Object.assign(ev, { x: msg.x, y: msg.y, vw: msg.vw, vh: msg.vh });
    } catch (e) {}
  }
  await guardaEvento(ev);
}

// Abas abertas a partir de uma aba acompanhada entram junto.
chrome.tabs.onCreated.addListener(async tab => {
  const { abas } = await estado();
  if (tab.openerTabId && abas.includes(tab.openerTabId) && !abas.includes(tab.id)) {
    abas.push(tab.id);
    await chrome.storage.session.set({ abas });
  }
});

// A cada página carregada numa aba acompanhada: injeta de novo e registra a navegação.
// Em SPA (history.pushState) o "complete" chega antes de a página trocar o título: se a URL mudou
// e o título ainda é o da página anterior, espera até 1,5 s pelo título novo.
const ultimaPagina = new Map(); // tabId -> { url, titulo }
async function tituloAtualizado(tabId, tab) {
  const antes = ultimaPagina.get(tabId);
  if (!antes || antes.url === tab.url || antes.titulo !== tab.title) return tab;
  for (let i = 0; i < 6; i++) {
    await new Promise(r => setTimeout(r, 250));
    const t = await chrome.tabs.get(tabId).catch(() => null);
    // Se a aba já foi para outra URL, o título novo é de outra página (#31): fica o que havia.
    if (!t || t.url !== tab.url) return tab;
    if (t.title !== antes.titulo) return t;
  }
  return tab;
}
chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
  if (info.status !== 'complete') return;
  const { capturando, acompanha } = await estado();
  if (!acompanha(tab)) return;
  await injeta(tabId);
  tab = await tituloAtualizado(tabId, tab);
  ultimaPagina.set(tabId, { url: tab.url, titulo: tab.title });
  if (capturando) await guardaEvento({ tipo: 'pagina', desc: `${(await frases()).pagina} “${(tab.title || '').slice(0, 80)}”`, url: tab.url, titulo: tab.title, ts: Date.now() });
});

chrome.tabs.onRemoved.addListener(async tabId => {
  ultimaPagina.delete(tabId);
  taxa.delete(tabId);
  const { abas } = await estado();
  if (abas.includes(tabId)) await chrome.storage.session.set({ abas: abas.filter(id => id !== tabId) });
});

// Falhas de rede das abas acompanhadas: respostas 4xx/5xx e requisições que nem chegaram a responder.
// 5xx e falha de conexão chegam como bug; 4xx, como risco. A mesma chamada falhando de novo leva a
// mesma chave, e o painel soma na nota que já existe ("×N") em vez de criar outra.
const IGNORA_REDE = /\/favicon\.ico(\?|$)/;
function caminho(url) {
  try { const u = new URL(mascaraUrl(url)); return (u.pathname + u.search).slice(0, 90); } catch (e) { return String(url).slice(0, 90); }
}
// Frases das notas no idioma escolhido no painel (qascout.idioma).
const FRASES = {
  'pt-BR': { pagina: 'Abriu a página', erro: 'Requisição com erro', falhou: 'Requisição falhou' },
  'pt-PT': { pagina: 'Abriu a página', erro: 'Pedido com erro', falhou: 'Pedido falhou' },
  en: { pagina: 'Opened the page', erro: 'Request error', falhou: 'Request failed' },
  es: { pagina: 'Abrió la página', erro: 'Solicitud con error', falhou: 'Solicitud fallida' },
};
async function frases() {
  const { 'qascout.idioma': id } = await chrome.storage.local.get('qascout.idioma');
  return FRASES[id] || FRASES['pt-BR'];
}
async function falhaDeRede(det, status, erro) {
  if (det.tabId < 0 || IGNORA_REDE.test(det.url)) return;
  const chave = `rede:${det.method} ${caminho(det.url)} ${status || erro}`;
  const agora = Date.now();
  const { capturando, acompanha } = await estado();
  if (!capturando) return;
  const tab = await chrome.tabs.get(det.tabId).catch(() => null);
  if (!tab || !acompanha(tab)) return;
  const F = await frases();
  const desc = status ? `${F.erro}: ${det.method} ${caminho(det.url)} → ${status}`
    : `${F.falhou}: ${det.method} ${caminho(det.url)} (${erro.replace(/^net::/, '')})`;
  await guardaEvento({ tipo: 'rede', nota: !status || status >= 500 ? 'bug' : 'ris', desc, chave, vezes: 1, url: tab.url, titulo: tab.title, ts: agora });
}
const FILTRO_REDE = { urls: ['http://*/*', 'https://*/*'] };
chrome.webRequest.onCompleted.addListener(d => { if (d.statusCode >= 400) falhaDeRede(d, d.statusCode); }, FILTRO_REDE);
// ERR_CACHE_MISS vem de preload/cache (ex.: fontes) e o recurso carrega depois: não é falha para quem usa.
chrome.webRequest.onErrorOccurred.addListener(d => { if (!/ERR_ABORTED|ERR_BLOCKED_BY_CLIENT|ERR_CACHE_MISS/.test(d.error)) falhaDeRede(d, 0, d.error); }, FILTRO_REDE);
