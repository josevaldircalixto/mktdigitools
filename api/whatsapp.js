// =============================================================================
// Vercel Serverless Function — redirecionamento 302 dinâmico para o WhatsApp.
// Ativa automaticamente em /api/whatsapp na Vercel. Para responder também em
// "/whatsapp" (sem "/api"), veja o rewrite em vercel.json.
// =============================================================================
//
// COMO TROCAR O NÚMERO DE WHATSAPP AQUI:
//   Prefira configurar a variável de ambiente WHATSAPP_NUMBER no painel da
//   Vercel (Project Settings -> Environment Variables). Se preferir editar
//   o código diretamente, troque apenas a constante FALLBACK_NUMBER abaixo.

const FALLBACK_NUMBER = "595982054465";

const DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Marketing Digitools e gostaria de saber mais sobre os serviços.";

const MESSAGES_BY_SERVICE = {
  "google-ads":
    "Olá! Vim pelo site da Marketing Digitools e gostaria de saber mais sobre a gestão de Google Ads.",
  "trafego-pago":
    "Olá! Gostaria de saber mais sobre a gestão de tráfego pago para o meu negócio.",
  recuperacao: "Olá! Preciso de ajuda para recuperar meu Perfil da Empresa no Google.",
  otimizacao:
    "Olá! Gostaria de melhorar meu Perfil da Empresa no Google e aparecer melhor nas pesquisas locais.",
  gerenciamento:
    "Olá! Gostaria de saber mais sobre o gerenciamento mensal do meu Perfil da Empresa no Google.",
  site: "Olá! Gostaria de saber mais sobre a oferta de site profissional para clientes da Marketing Digitools.",
  contato:
    "Olá! Preenchi o formulário de contato do site e gostaria de conversar sobre os serviços.",
};

module.exports = (req, res) => {
  const number = process.env.WHATSAPP_NUMBER || FALLBACK_NUMBER;
  const url = new URL(req.url, "https://marketingdigitools.com.br");
  const servico = url.searchParams.get("servico");
  let message = (servico && MESSAGES_BY_SERVICE[servico]) || DEFAULT_MESSAGE;

  const utmSource = url.searchParams.get("utm_source");
  if (utmSource) {
    message += ` (Origem: ${utmSource})`;
  }

  const target = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  // 302 = redirecionamento TEMPORÁRIO (exigido pelo projeto: nunca 301/308).
  res.setHeader("Cache-Control", "no-store");
  res.writeHead(302, { Location: target });
  res.end();
};
