/**
 * Marketing Digitools — comportamentos compartilhados do site.
 * Não contém nenhum número de telefone: tudo vem de config.js.
 */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};

  /* ---------------------------------------------------------------------
   * 1) dataLayer helper (Google Tag Manager). Não falha se o GTM não
   *    estiver instalado — apenas guarda os eventos no array.
   * ------------------------------------------------------------------- */
  window.dataLayer = window.dataLayer || [];
  function trackEvent(name, params) {
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
  }
  window.mdtTrackEvent = trackEvent;

  /* ---------------------------------------------------------------------
   * 2) UTM: captura na primeira visita e preserva em sessionStorage,
   *    para que o clique no WhatsApp (mesmo em outra página) preserve
   *    a origem do lead.
   * ------------------------------------------------------------------- */
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  function captureUtm() {
    try {
      var params = new URLSearchParams(window.location.search);
      var found = {};
      var hasAny = false;
      UTM_KEYS.forEach(function (key) {
        var val = params.get(key);
        if (val) {
          found[key] = val;
          hasAny = true;
        }
      });
      if (hasAny) {
        sessionStorage.setItem("mdt_utm", JSON.stringify(found));
      }
      return hasAny ? found : readStoredUtm();
    } catch (e) {
      return {};
    }
  }
  function readStoredUtm() {
    try {
      var raw = sessionStorage.getItem("mdt_utm");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }
  var currentUtm = captureUtm();

  /* ---------------------------------------------------------------------
   * 3) Construtor central de links do WhatsApp.
   *    Usado tanto nas páginas normais (para anexar UTM aos links
   *    /whatsapp?servico=...) quanto na própria página /whatsapp/.
   * ------------------------------------------------------------------- */
  function buildWhatsAppUrl(serviceKey, extraUtm) {
    var wa = (CFG && CFG.whatsapp) || {};
    var number = wa.number || "";
    var messages = wa.messagesByService || {};
    var message = (serviceKey && messages[serviceKey]) || wa.defaultMessage || "";
    var utm = Object.assign({}, currentUtm, extraUtm || {});
    if (utm.utm_source) {
      message += " (Origem: " + utm.utm_source + ")";
    }
    var url = "https://wa.me/" + number;
    if (message) {
      url += "?text=" + encodeURIComponent(message);
    }
    return url;
  }
  window.mdtBuildWhatsAppUrl = buildWhatsAppUrl;

  /* Acrescenta o UTM já capturado aos links internos /whatsapp?servico=... 
     para que a navegação entre páginas não perca a origem do lead. */
  function decorateInternalWhatsAppLinks() {
    var hasUtm = Object.keys(currentUtm).length > 0;
    if (!hasUtm) return;
    var links = document.querySelectorAll('a[href^="/whatsapp"]');
    links.forEach(function (link) {
      try {
        var url = new URL(link.getAttribute("href"), window.location.origin);
        UTM_KEYS.forEach(function (key) {
          if (currentUtm[key] && !url.searchParams.get(key)) {
            url.searchParams.set(key, currentUtm[key]);
          }
        });
        link.setAttribute("href", url.pathname + url.search);
      } catch (e) {
        /* ignora links malformados */
      }
    });
  }

  /* Dispara evento de analytics em qualquer clique de WhatsApp/CTA. */
  function bindWhatsAppTracking() {
    document.addEventListener("click", function (evt) {
      var el = evt.target.closest("[data-wa-service], a[href^='/whatsapp']");
      if (!el) return;
      var service = el.getAttribute("data-wa-service") || "geral";
      trackEvent("whatsapp_click", { service: service });
      if (service && service !== "geral") {
        trackEvent("service_" + service.replace(/-/g, "_") + "_click", {});
      }
    });
  }

  /* ---------------------------------------------------------------------
   * 4) Menu mobile
   * ------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var panel = document.querySelector("[data-nav-mobile]");
    if (!toggle || !panel) return;
    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 5) FAQ accordion (acessível, com aria-expanded)
   * ------------------------------------------------------------------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", isOpen ? "false" : "true");
        btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        panel.style.maxHeight = isOpen ? "0px" : panel.scrollHeight + "px";
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 6) Embeds do YouTube — carrega o iframe só após clique (thumbnail
   *    estática antes disso, para não prejudicar performance).
   * ------------------------------------------------------------------- */
  function initVideoEmbeds() {
    document.querySelectorAll(".video-thumb[data-video-id]").forEach(function (thumb) {
      thumb.addEventListener("click", function loadVideo() {
        var id = thumb.getAttribute("data-video-id");
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        iframe.title = thumb.getAttribute("data-video-title") || "Vídeo do canal Tutoriais Digitools";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        thumb.innerHTML = "";
        thumb.appendChild(iframe);
        trackEvent("youtube_click", { video_id: id });
        thumb.removeEventListener("click", loadVideo);
      });
    });
  }

  /* ---------------------------------------------------------------------
   * 7) Reveal ao rolar a página
   * ------------------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------------
   * 8) Formulário de contato (validação + honeypot).
   *    Sem backend próprio: por padrão, monta um link de WhatsApp com o
   *    resumo da mensagem. Se o projeto usar um endpoint de e-mail
   *    (ex.: Formspree, Netlify Forms, backend próprio), troque a função
   *    handleSubmit conforme as instruções no README.
   * ------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var status = form.querySelector(".form-status");

    form.addEventListener("submit", function (evt) {
      evt.preventDefault();

      // Honeypot: se o campo invisível foi preenchido, é robô — ignora.
      var honeypot = form.querySelector('input[name="empresa_site"]');
      if (honeypot && honeypot.value) return;

      var data = new FormData(form);
      var nome = (data.get("nome") || "").toString().trim();
      var empresa = (data.get("empresa") || "").toString().trim();
      var cidade = (data.get("cidade") || "").toString().trim();
      var telefone = (data.get("telefone") || "").toString().trim();
      var servico = (data.get("servico") || "").toString().trim();
      var mensagem = (data.get("mensagem") || "").toString().trim();

      if (!nome || !telefone) {
        showStatus(status, "err", "Preencha ao menos nome e WhatsApp para continuar.");
        return;
      }

      trackEvent("contact_form_submit", { servico: servico });

      var texto =
        "Olá! Vim pelo formulário do site da Marketing Digitools.\n" +
        "Nome: " + nome +
        (empresa ? "\nEmpresa: " + empresa : "") +
        (cidade ? "\nCidade: " + cidade : "") +
        "\nMeu WhatsApp: " + telefone +
        (servico ? "\nServiço de interesse: " + servico : "") +
        (mensagem ? "\nMensagem: " + mensagem : "");

      var wa = (CFG && CFG.whatsapp) || {};
      var url = "https://wa.me/" + wa.number + "?text=" + encodeURIComponent(texto);

      showStatus(status, "ok", "Tudo certo! Vamos abrir o WhatsApp com sua mensagem já preenchida.");
      window.setTimeout(function () {
        window.location.href = url;
      }, 600);
    });
  }
  function showStatus(el, kind, text) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove("ok", "err");
    el.classList.add(kind, "is-visible");
  }

  /* ---------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    decorateInternalWhatsAppLinks();
    bindWhatsAppTracking();
    initMobileNav();
    initFaq();
    initVideoEmbeds();
    initReveal();
    initContactForm();
  });
})();
