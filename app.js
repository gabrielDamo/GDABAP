"use strict";

// ══════════════════════════════════════
// PROJETOS — adicione aqui
// ══════════════════════════════════════
const PROJECTS = [
  {
    id:"alv",title:"Projeto ALV Report",
    desc:"Relatório ALV com filtros, layout personalizado e organização de saída de dados.",
    tags:["ABAP","ALV","Open SQL"],
    openUrl:"projetos/projeto-alv/index.html",
    files:[
      {name:"Z_REPORT_ALV.abap",type:"abap",hint:"Programa principal",  url:"projetos/projeto-alv/Z_REPORT_ALV.abap"},
      {name:"index.html",       type:"html",hint:"Documentação web",    url:"projetos/projeto-alv/index.html"},
      {name:"style.css",        type:"css", hint:"Estilo da página",    url:"projetos/projeto-alv/style.css"},
      {name:"README.txt",       type:"txt", hint:"Leia-me do projeto",  url:"projetos/projeto-alv/README.txt"},
    ],
  },
];

// ══════════════════════════════════════
// SINTAXE — adicione aqui
// ══════════════════════════════════════
const SYNTAX = [
  {title:"DATA, TYPES e Constantes",           desc:"Declarar variáveis, tipos locais e constantes.",      cat:"Fundamentos",icon:"📦",url:"sintaxe/variaveis.html"},
  {title:"IF / ELSEIF / ELSE / CASE",          desc:"Condições e estruturas de controle de fluxo.",        cat:"Fundamentos",icon:"🔀",url:"sintaxe/condicoes.html"},
  {title:"DO / WHILE / LOOP",                  desc:"Laços e iterações com exemplos práticos.",            cat:"Fundamentos",icon:"🔁",url:"sintaxe/loops.html"},
  {title:"FORM e PERFORM",                     desc:"Sub-rotinas e passagem de parâmetros.",               cat:"Fundamentos",icon:"⚙️",url:"sintaxe/form.html"},
  {title:"Internal Tables — APPEND/READ/LOOP", desc:"Criação, leitura e iteração em tabelas internas.",   cat:"Tabelas",    icon:"📋",url:"sintaxe/internal-tables.html"},
  {title:"SORT e DELETE em Tables",            desc:"Ordenação, remoção de duplicatas e filtragem.",       cat:"Tabelas",    icon:"🗂️",url:"sintaxe/sort-delete.html"},
  {title:"SELECT — Open SQL básico",           desc:"SELECT simples, WHERE, JOIN e INTO TABLE.",           cat:"SQL",        icon:"🗃️",url:"sintaxe/select.html"},
  {title:"SELECT — Subqueries e Aggregates",   desc:"COUNT, SUM, MAX, GROUP BY e subselects.",            cat:"SQL",        icon:"📈",url:"sintaxe/select-advanced.html"},
  {title:"ALV Grid — Configuração básica",     desc:"Montar ALV com fieldcatalog e layout.",              cat:"ALV",        icon:"📊",url:"sintaxe/alv-basico.html"},
  {title:"Classes e Objetos (OOP básico)",     desc:"Definição de CLASS, METHOD e instanciação.",         cat:"OOP",        icon:"🧩",url:"sintaxe/oop.html"},
];

// ══════════════════════════════════════
// INTEGRAÇÕES SAP — edite aqui
// ══════════════════════════════════════
const INTEGRATIONS = [
  {
    id: "sap-powerbi",
    title: "SAP ERP → Power BI",
    icon: "📊",
    category: "Analytics",
    status: "concluido",
    statusLabel: "Concluído",
    desc: "Extração automática de dados transacionais do SAP via OData e CDS Views para dashboards em tempo real no Power BI.",
    longDesc: `Integração que expõe dados do SAP via serviço OData criado com ABAP e consome diretamente no Power BI Desktop como fonte de dados nativa. Os dados de vendas, estoque e pedidos são atualizados a cada 30 minutos via agendamento no Power BI Service.`,
    flow: [
      { icon:"⚙️", label:"SAP ERP",    desc:"Fonte de dados" },
      { icon:"🏗️", label:"CDS View",   desc:"Modelagem ABAP" },
      { icon:"🔗", label:"OData v2",   desc:"Protocolo REST" },
      { icon:"📊", label:"Power BI",   desc:"Visualização" },
    ],
    tags: ["ABAP","CDS Views","OData","Power BI","Analytics"],
    tech: ["SE11","SEGW","Power BI Desktop","DAX"],
    impact: "Relatórios que levavam 2h manuais agora atualizam em tempo real",
    color: "#f59e0b",
  },
  {
    id: "sap-whatsapp",
    title: "SAP → WhatsApp Business",
    icon: "💬",
    category: "Mensageria",
    status: "concluido",
    statusLabel: "Concluído",
    desc: "Disparo automático de notificações SAP (pedidos, NFs, alertas) via API do WhatsApp Business usando RFC e chamada HTTP ABAP.",
    longDesc: `Programa ABAP que monitora eventos do SAP (emissão de NF-e, aprovação de pedido, alertas de estoque mínimo) e realiza chamada HTTP para a API oficial do WhatsApp Business Cloud. Utiliza módulo de função RFC remoto para comunicação assíncrona e garantia de entrega.`,
    flow: [
      { icon:"⚙️", label:"SAP Event",      desc:"Gatilho interno" },
      { icon:"🔌", label:"RFC / BAPI",      desc:"Módulo de função" },
      { icon:"🌐", label:"HTTP ABAP",       desc:"cl_http_client" },
      { icon:"💬", label:"WhatsApp API",    desc:"Cloud API Meta" },
    ],
    tags: ["ABAP","RFC","HTTP Client","WhatsApp API","Mensageria"],
    tech: ["SE37","cl_http_client","SM59","WhatsApp Business API"],
    impact: "Clientes recebem status de pedido automaticamente sem intervenção manual",
    color: "#22c55e",
  },
  {
    id: "sap-ecommerce",
    title: "SAP Estoque → E-commerce",
    icon: "🛒",
    category: "E-commerce",
    status: "concluido",
    statusLabel: "Concluído",
    desc: "Sincronização bidirecional de estoque entre SAP MM e plataforma de e-commerce via API REST. Pedidos do site geram movimento de material no SAP automaticamente.",
    longDesc: `Solução que expõe dados de estoque do SAP via BAPI e os publica em endpoint REST consumido pelo e-commerce. Quando um pedido é gerado no site, um webhook aciona um programa ABAP via HTTP que executa o BAPI_GOODSMVT_CREATE para baixa de estoque. Comunicação 100% em tempo real.`,
    flow: [
      { icon:"⚙️", label:"SAP MM",         desc:"Gestão de material" },
      { icon:"🔌", label:"BAPI",            desc:"Interface padrão SAP" },
      { icon:"🔗", label:"REST API",        desc:"JSON / HTTPS" },
      { icon:"🛒", label:"E-commerce",      desc:"Loja online" },
    ],
    tags: ["ABAP","BAPI","REST","JSON","MM","E-commerce"],
    tech: ["BAPI_GOODSMVT_CREATE","SE37","SM59","REST/JSON"],
    impact: "Eliminou divergências de estoque entre SAP e loja — zero venda de produto sem estoque",
    color: "#8b5cf6",
  },
  {
    id: "sap-excel-auto",
    title: "SAP → Excel Automatizado",
    icon: "📑",
    category: "Automação",
    status: "concluido",
    statusLabel: "Concluído",
    desc: "Geração automática de planilhas Excel complexas a partir de relatórios SAP via OLE Automation no ABAP, eliminando exports manuais.",
    longDesc: `Uso de OLE Automation (ActiveX) no ABAP para criar planilhas Excel diretamente do SAP com formatação avançada, gráficos, fórmulas e múltiplas abas. O usuário executa a transação e recebe o arquivo Excel formatado pronto para envio, sem nenhuma intervenção manual de formatação.`,
    flow: [
      { icon:"⚙️", label:"Programa ABAP",  desc:"SE38 / Report" },
      { icon:"📋", label:"Open SQL",        desc:"Busca de dados" },
      { icon:"🖥️", label:"OLE Automation", desc:"ActiveX Excel" },
      { icon:"📑", label:"Excel .xlsx",    desc:"Arquivo final" },
    ],
    tags: ["ABAP","OLE","Excel","Automação","Relatório"],
    tech: ["SE38","OLE Automation","Microsoft Excel","Open SQL"],
    impact: "Economiza ~3 horas/semana de trabalho manual de formatação de relatórios",
    color: "#10b981",
  },
  {
    id: "sap-azure",
    title: "SAP Data → Azure Cloud",
    icon: "☁️",
    category: "Cloud",
    status: "em-desenvolvimento",
    statusLabel: "Em desenvolvimento",
    desc: "Pipeline de dados do SAP para Azure Data Lake via OData + Azure Data Factory. Base para analytics com Azure Synapse e modelos de IA.",
    longDesc: `Arquitetura de integração que usa CDS Views expostas via OData como fonte para o Azure Data Factory. Os dados são ingeridos incrementalmente (por delta de data), armazenados no Azure Data Lake Storage Gen2 e processados no Synapse Analytics para uso em modelos de machine learning e relatórios avançados.`,
    flow: [
      { icon:"⚙️", label:"SAP ERP",             desc:"Fonte" },
      { icon:"🏗️", label:"CDS + OData",          desc:"Extração" },
      { icon:"🏭", label:"Azure Data Factory",   desc:"Pipeline" },
      { icon:"☁️", label:"Azure Data Lake",      desc:"Storage" },
    ],
    tags: ["ABAP","CDS","OData","Azure","Data Factory","Cloud"],
    tech: ["CDS Views","SEGW","Azure Data Factory","ADLS Gen2","Synapse"],
    impact: "Em construção — objetivo: análise preditiva de estoque com ML",
    color: "#0ea5e9",
  },
  {
    id: "sap-fiscal",
    title: "SAP → Sistema Fiscal (NF-e)",
    icon: "🧾",
    category: "Fiscal",
    status: "concluido",
    statusLabel: "Concluído",
    desc: "Emissão automatizada de NF-e pelo SAP com integração a Sefaz e comunicação com sistema emissor externo via BAPI e Web Service.",
    longDesc: `Integração do SAP com o processo de emissão de Nota Fiscal Eletrônica. O programa ABAP executa o BAPI de faturamento, constrói o XML da NF-e conforme layout SEFAZ e envia via Web Service (WSDL/SOAP) para o servidor do emissor fiscal. O retorno da autorização é gravado no documento SAP automaticamente.`,
    flow: [
      { icon:"⚙️", label:"SAP SD/MM",       desc:"Faturamento" },
      { icon:"🔌", label:"BAPI Billing",     desc:"Dados da NF" },
      { icon:"📡", label:"SOAP / WSDL",      desc:"Web Service" },
      { icon:"🧾", label:"Sefaz / Emissor",  desc:"Autorização" },
    ],
    tags: ["ABAP","BAPI","SOAP","NF-e","SD","Fiscal"],
    tech: ["BAPI_BILLINGDOC_CREATEMULTIPLE","SOAMANAGER","WSDL/SOAP","SE37"],
    impact: "Eliminou emissão manual — NF autorizada em segundos após faturamento SAP",
    color: "#f97316",
  },
];

// ──────────────────────────────────────
// HELPERS
// ──────────────────────────────────────
const icoMap  = {abap:"🟩",html:"🟧",css:"🟦",js:"🟨",pdf:"📄",txt:"📝",img:"🖼️",json:"📋"};
const hintMap = {abap:"ABAP",html:"HTML",css:"CSS",js:"JavaScript",pdf:"PDF",txt:"Texto",img:"Imagem",json:"JSON"};
const ico  = t => icoMap[t]  || "📁";
const hint = t => hintMap[t] || "Arquivo";

const statusColors = {
  "concluido":        { bg:"rgba(34,197,94,.15)",  border:"rgba(34,197,94,.35)",  text:"#22c55e" },
  "em-desenvolvimento":{ bg:"rgba(245,158,11,.13)", border:"rgba(245,158,11,.35)", text:"#f59e0b" },
  "planejado":        { bg:"rgba(139,92,246,.13)",  border:"rgba(139,92,246,.35)", text:"#8b5cf6" },
};

// ──────────────────────────────────────
// TEMA
// ──────────────────────────────────────
const html = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
html.setAttribute("data-theme", localStorage.getItem("gbTheme") || "dark");
themeBtn?.addEventListener("click", () => {
  const n = html.dataset.theme === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", n);
  localStorage.setItem("gbTheme", n);
});

// ──────────────────────────────────────
// ROTEAMENTO
// ──────────────────────────────────────
const VIEWS = {
  home:        document.getElementById("view-home"),
  projetos:    document.getElementById("view-projetos"),
  integracoes: document.getElementById("view-integracoes"),
  sintaxe:     document.getElementById("view-sintaxe"),
};
const NAV = Array.from(document.querySelectorAll(".nav__link"));

function activateView(route) {
  Object.values(VIEWS).forEach(v => v?.classList.remove("active"));
  VIEWS[route]?.classList.add("active");
  NAV.forEach(a => a.classList.toggle("active", a.dataset.route === route));
}

function scrollToAnchor(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior:"smooth", block:"start" });
}

function setRouteFromHash() {
  const raw = (location.hash || "#home").replace("#","").trim();
  const homeAnchors = new Set(["home","curriculo"]);
  if (homeAnchors.has(raw)) {
    activateView("home");
    if (raw !== "home") scrollToAnchor(raw);
    else window.scrollTo({ top:0, behavior:"smooth" });
    return;
  }
  if (VIEWS[raw]) {
    activateView(raw);
    window.scrollTo({ top:0, behavior:"smooth" });
    return;
  }
  activateView("home");
  window.scrollTo({ top:0, behavior:"smooth" });
}

window.addEventListener("hashchange", setRouteFromHash);
setRouteFromHash();

document.addEventListener("click", e => {
  const a = e.target.closest("[data-route]");
  if (!a) return;
  const r = a.dataset.route;
  if (r === "curriculo") {
    e.preventDefault();
    history.pushState(null,"","#curriculo");
    setRouteFromHash();
    return;
  }
  if (VIEWS[r]) {
    e.preventDefault();
    history.pushState(null,"","#"+r);
    setRouteFromHash();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// ──────────────────────────────────────
// COUNTER
// ──────────────────────────────────────
function runCounters() {
  document.querySelectorAll(".counter").forEach(el => {
    const target = parseInt(el.dataset.to, 10);
    let cur = 0;
    const step = Math.ceil(target / 20);
    const timer = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur + "+";
      if (cur >= target) clearInterval(timer);
    }, 60);
  });
}
setTimeout(runCounters, 800);

// ──────────────────────────────────────
// CARREIRA PANEL
// ──────────────────────────────────────
(function () {
  const btnOpen  = document.getElementById("btnCareerToggle");
  const btnClose = document.getElementById("btnCareerClose");
  const panel    = document.getElementById("careerPanelBig");
  if (!btnOpen || !panel) return;
  const defaultText = btnOpen.textContent || "Alternar carreira";
  btnOpen.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    btnOpen.textContent = panel.hidden ? defaultText : "✕ Fechar";
    if (!panel.hidden) panel.scrollIntoView({ behavior:"smooth", block:"start" });
  });
  btnClose?.addEventListener("click", () => {
    panel.hidden = true;
    btnOpen.textContent = defaultText;
  });
})();

// ══════════════════════════════════════
// EXPLORADOR DE PROJETOS
// ══════════════════════════════════════
(function () {
  const treeEl   = document.getElementById("sidebarTree");
  const phEl     = document.getElementById("expPlaceholder");
  const detailEl = document.getElementById("expDetail");
  const bcEl     = document.getElementById("breadcrumb");
  if (!treeEl) return;
  let sel = null;

  function renderTree() {
    treeEl.innerHTML = "";
    if (!PROJECTS.length) {
      treeEl.innerHTML = `<div style="padding:16px;color:var(--text2);font-size:13px;text-align:center">Nenhum projeto ainda</div>`;
      return;
    }
    PROJECTS.forEach(p => {
      const wrap = document.createElement("div");
      const isOpen = sel === p.id;
      const btn = document.createElement("button");
      btn.className = `tree-folder-btn${isOpen ? " selected open" : ""}`;
      btn.innerHTML = `<span>${isOpen ? "📂" : "📁"}</span>
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.title}</span>
        <span class="tree-folder-btn__arr">▶</span>`;
      btn.addEventListener("click", () => {
        sel = isOpen ? null : p.id;
        renderTree();
        isOpen ? hideDetail() : showDetail(p);
      });
      wrap.appendChild(btn);
      if (isOpen) {
        const ch = document.createElement("div");
        ch.className = "tree-children";
        p.files.forEach(f => {
          const fb = document.createElement("button");
          fb.className = "tree-file";
          fb.innerHTML = `<span>${ico(f.type)}</span><span>${f.name}</span>`;
          fb.addEventListener("click", ev => { ev.stopPropagation(); window.open(f.url,"_blank"); });
          ch.appendChild(fb);
        });
        wrap.appendChild(ch);
      }
      treeEl.appendChild(wrap);
    });
  }

  function showDetail(p) {
    phEl.hidden = true;
    detailEl.hidden = false;
    document.getElementById("dTitle").textContent = p.title;
    document.getElementById("dDesc").textContent  = p.desc;
    document.getElementById("dOpenBtn").href = p.openUrl;
    if (bcEl) bcEl.innerHTML = `<span>/ projetos / ${p.title}</span>`;
    document.getElementById("dTags").innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join("");
    document.getElementById("dFiles").innerHTML = p.files.map((f,i) => `
      <div class="file-row" style="--fi:${i}">
        <div class="file-row__left">
          <div class="file-icon">${ico(f.type)}</div>
          <div><div class="file-name">${f.name}</div><div class="file-hint">${f.hint || hint(f.type)}</div></div>
        </div>
        <a class="btn btn--sm btn--outline" href="${f.url}" target="_blank" rel="noopener">Abrir</a>
      </div>`).join("");
  }

  function hideDetail() {
    phEl.hidden = false;
    detailEl.hidden = true;
    if (bcEl) bcEl.innerHTML = `<span>/ projetos</span>`;
  }
  renderTree();
})();

// ══════════════════════════════════════
// INTEGRAÇÕES
// ══════════════════════════════════════
(function () {
  const targetsEl  = document.getElementById("integTargets");
  const statsEl    = document.getElementById("integStats");
  const filterRow  = document.getElementById("integFilterRow");
  const gridEl     = document.getElementById("integGrid");
  const backdrop   = document.getElementById("integBackdrop");
  const modal      = document.getElementById("integModal");
  const modalClose = document.getElementById("integModalClose");
  const modalContent = document.getElementById("integModalContent");
  if (!gridEl) return;

  // ── stats
  const total    = INTEGRATIONS.length;
  const done     = INTEGRATIONS.filter(i => i.status === "concluido").length;
  const inProgress = INTEGRATIONS.filter(i => i.status === "em-desenvolvimento").length;
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="integ-stat"><strong>${total}</strong><span>Total</span></div>
      <div class="integ-stat integ-stat--green"><strong>${done}</strong><span>Concluídos</span></div>
      <div class="integ-stat integ-stat--yellow"><strong>${inProgress}</strong><span>Em dev</span></div>`;
  }

  // ── targets no hero banner (ícones dos sistemas externos)
  if (targetsEl) {
    const unique = [...new Set(INTEGRATIONS.map(i => ({ icon: i.icon, label: i.title.split("→")[1]?.trim() || i.category })).map(x => x.icon))];
    targetsEl.innerHTML = INTEGRATIONS.map((integ, idx) => `
      <div class="integ-target" style="--ti:${idx}" title="${integ.title}">
        <span class="integ-target__icon">${integ.icon}</span>
        <span class="integ-target__label">${integ.title.split("→")[1]?.trim() || integ.category}</span>
      </div>`).join("");
  }

  // ── filtros por categoria
  const cats = ["Todos", ...new Set(INTEGRATIONS.map(i => i.category))];
  let activeFilter = "Todos";

  if (filterRow) {
    filterRow.innerHTML = cats.map(c => `
      <button class="integ-filter-btn${c === activeFilter ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");
    filterRow.addEventListener("click", e => {
      const btn = e.target.closest(".integ-filter-btn");
      if (!btn) return;
      activeFilter = btn.dataset.cat;
      filterRow.querySelectorAll(".integ-filter-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === activeFilter));
      renderGrid();
    });
  }

  // ── render grid
  function renderGrid() {
    const items = activeFilter === "Todos"
      ? INTEGRATIONS
      : INTEGRATIONS.filter(i => i.category === activeFilter);

    gridEl.innerHTML = items.map((integ, idx) => {
      const sc = statusColors[integ.status] || statusColors["concluido"];
      const flowHtml = integ.flow.map((f, fi) => `
        <div class="icard-flow__step" style="--fi:${fi}">
          <div class="icard-flow__icon">${f.icon}</div>
          <div class="icard-flow__info">
            <strong>${f.label}</strong>
            <span>${f.desc}</span>
          </div>
        </div>
        ${fi < integ.flow.length - 1 ? '<div class="icard-flow__arrow">→</div>' : ''}`).join("");

      return `
        <div class="icard" style="--idx:${idx}; --accent:${integ.color}" data-id="${integ.id}">
          <div class="icard__accent-bar"></div>
          <div class="icard__head">
            <div class="icard__icon-wrap">
              <span class="icard__icon">${integ.icon}</span>
              <div class="icard__icon-glow"></div>
            </div>
            <div class="icard__head-info">
              <h3 class="icard__title">${integ.title}</h3>
              <div class="icard__meta">
                <span class="icard__status" style="background:${sc.bg};border:1px solid ${sc.border};color:${sc.text}">
                  ${integ.status === "em-desenvolvimento" ? '<span class="icard-dot-pulse"></span>' : ''}
                  ${integ.statusLabel}
                </span>
                <span class="icard__cat">${integ.category}</span>
              </div>
            </div>
          </div>

          <p class="icard__desc">${integ.desc}</p>

          <div class="icard-flow">${flowHtml}</div>

          <div class="icard__tags">
            ${integ.tags.slice(0,4).map(t => `<span class="tag tag--sm">${t}</span>`).join("")}
          </div>

          <div class="icard__footer">
            <div class="icard__impact">
              <span class="icard__impact-icon">⚡</span>
              <span class="icard__impact-text">${integ.impact}</span>
            </div>
            <button class="btn btn--sm btn--outline icard__detail-btn" data-id="${integ.id}">
              Ver detalhes →
            </button>
          </div>
        </div>`;
    }).join("");

    // Intersection observer para animação de entrada
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("icard--visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    gridEl.querySelectorAll(".icard").forEach(el => observer.observe(el));

    // Clique no card ou botão detalhes
    gridEl.addEventListener("click", e => {
      const btn = e.target.closest(".icard__detail-btn");
      const card = e.target.closest(".icard");
      if (btn || card) {
        const id = (btn || card).dataset.id;
        openModal(id);
      }
    });
  }

  // ── modal
  function openModal(id) {
    const integ = INTEGRATIONS.find(i => i.id === id);
    if (!integ || !backdrop || !modal) return;
    const sc = statusColors[integ.status] || statusColors["concluido"];

    const flowHtml = integ.flow.map((f, fi) => `
      <div class="modal-flow__step" style="--fi:${fi}">
        <div class="modal-flow__icon">${f.icon}</div>
        <div class="modal-flow__info">
          <strong>${f.label}</strong>
          <em>${f.desc}</em>
        </div>
        ${fi < integ.flow.length - 1 ? '<div class="modal-flow__arr">→</div>' : ''}
      </div>`).join("");

    modalContent.innerHTML = `
      <div class="modal-head">
        <span class="modal-head__icon">${integ.icon}</span>
        <div>
          <h2 class="modal-head__title">${integ.title}</h2>
          <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">
            <span class="icard__status" style="background:${sc.bg};border:1px solid ${sc.border};color:${sc.text}">
              ${integ.statusLabel}
            </span>
            <span class="icard__cat">${integ.category}</span>
          </div>
        </div>
      </div>

      <p class="modal-desc">${integ.longDesc}</p>

      <div class="modal-section">
        <div class="modal-section__label">Fluxo de dados</div>
        <div class="modal-flow">${flowHtml}</div>
      </div>

      <div class="modal-section">
        <div class="modal-section__label">Tecnologias utilizadas</div>
        <div class="modal-tech-list">
          ${integ.tech.map(t => `<span class="modal-tech-chip"><span class="mono">${t}</span></span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <div class="modal-section__label">Tags</div>
        <div class="tag-row">${integ.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      </div>

      <div class="modal-impact">
        <span class="modal-impact__icon">⚡</span>
        <div>
          <strong>Impacto</strong>
          <p>${integ.impact}</p>
        </div>
      </div>`;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      modal.classList.add("open");
    });
  }

  function closeModal() {
    backdrop.classList.remove("open");
    modal.classList.remove("open");
    setTimeout(() => {
      backdrop.hidden = true;
      document.body.style.overflow = "";
    }, 300);
  }

  modalClose?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  renderGrid();
})();

// ══════════════════════════════════════
// SINTAXE
// ══════════════════════════════════════
(function () {
  const sidebarEl = document.getElementById("syntaxSidebar");
  const listEl    = document.getElementById("syntaxList");
  const labelEl   = document.getElementById("syntaxCatLabel");
  const searchEl  = document.getElementById("syntaxSearch");
  if (!sidebarEl || !listEl) return;

  const cats = ["Todos", ...new Set(SYNTAX.map(s => s.cat))];
  const catIco = c => ({Fundamentos:"🔤",Tabelas:"📋",SQL:"🗃️",ALV:"📊",OOP:"🧩"}[c] || "📁");
  let activeCat = "Todos", q = "";

  function renderSidebar() {
    sidebarEl.innerHTML = `
      <div class="syn-sidebar-head">CATEGORIAS</div>
      <div class="syn-sidebar-list">
        ${cats.map(c => `<button class="cat-btn${activeCat===c?" active":""}" data-cat="${c}">
          <span>${c==="Todos"?"📚":catIco(c)}</span>${c}
        </button>`).join("")}
      </div>`;
  }

  function renderList() {
    if (labelEl) labelEl.textContent = activeCat === "Todos" ? "Todos os tópicos" : activeCat;
    const items = SYNTAX.filter(s => {
      const mc = activeCat === "Todos" || s.cat === activeCat;
      const mq = !q || s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
      return mc && mq;
    });
    if (!items.length) {
      listEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text2)">Nenhum resultado</div>`;
      return;
    }
    listEl.innerHTML = items.map((s,i) => `
      <a class="syn-item" href="${s.url}" target="_blank" rel="noopener" style="--ii:${i}">
        <div class="syn-item__left">
          <div class="syn-item__icon">${s.icon||"📄"}</div>
          <div class="syn-item__info">
            <div class="syn-item__title">${s.title}</div>
            <div class="syn-item__desc">${s.desc}</div>
          </div>
        </div>
        <span class="syn-item__cat">${s.cat}</span>
      </a>`).join("");
  }

  sidebarEl.addEventListener("click", e => {
    const b = e.target.closest(".cat-btn");
    if (b) { activeCat = b.dataset.cat; renderSidebar(); renderList(); }
  });
  searchEl?.addEventListener("input", () => { q = searchEl.value.toLowerCase().trim(); renderList(); });
  renderSidebar();
  renderList();
})();