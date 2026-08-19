// =============================================================================
// Netlify Function — redirecionamento 302 dinâmico para o WhatsApp.
// Só é usada se você ativar as regras em /_redirects (veja aquele arquivo).
// =============================================================================
//
// COMO TROCAR O NÚMERO DE WHATSAPP AQUI:
//   Prefira configurar a variável de ambiente WHATSAPP_NUMBER no painel da
//   Netlify (Site settings -> Environment variables). Se preferir editar o
//   código diretamente, troque apenas a constante FALLBACK_NUMBER abaixo.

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

exports.handler = async function (event) {
  const number = process.env.WHATSAPP_NUMBER || FALLBACK_NUMBER;
  const params = event.queryStringParameters || {};
  const servico = params.servico;
  let message = (servico && MESSAGES_BY_SERVICE[servico]) || DEFAULT_MESSAGE;

  if (params.utm_source) {
    message += ` (Origem: ${params.utm_source})`;
  }

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return {
    // 302 = redirecionamento TEMPORÁRIO (exigido pelo projeto: nunca 301/308,
    // já que o número de destino pode mudar no futuro).
    statusCode: 302,
    headers: {
      Location: url,
      "Cache-Control": "no-store",
    },
    body: "",
  };
};
