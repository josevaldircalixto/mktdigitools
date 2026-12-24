// =============================================================================
// Netlify Function — redirecionamento 302 dinâmico para o WhatsApp.
// Só é usada se você ativar as regras em /_redirects (veja aquele arquivo).
// =============================================================================
//
// COMO FUNCIONA:
//   - Sem parâmetro (ou com qualquer outro valor): agendar a ANÁLISE GRÁTIS.
//   - ?servico=recuperacao: pedir a RECUPERAÇÃO do perfil.
//
// COMO TROCAR O NÚMERO DE WHATSAPP AQUI:
//   Prefira configurar a variável de ambiente WHATSAPP_NUMBER no painel da
//   Netlify (Site settings -> Environment variables). Se preferir editar o
//   código diretamente, troque apenas a constante FALLBACK_NUMBER abaixo.

const FALLBACK_NUMBER = "595982054465";

const ANALISE_GRATIS_MESSAGE = [
  "Olá, José! Quero agendar a análise grátis do meu perfil no Google.",
  "",
  "Nome da empresa: ",
  "Cidade: ",
  "Link do perfil: ",
  "Melhor dia e horário: ",
].join("\n");

const RECUPERACAO_MESSAGE = [
  "Olá, José! Preciso de ajuda para recuperar meu Perfil da Empresa no Google.",
  "",
  "Nome da empresa: ",
  "Cidade: ",
  "O que aconteceu forneça detalhes: ",
].join("\n");

exports.handler = async function (event) {
  const number = process.env.WHATSAPP_NUMBER || FALLBACK_NUMBER;
  const params = event.queryStringParameters || {};

  let message =
    params.servico === "recuperacao"
      ? RECUPERACAO_MESSAGE
      : ANALISE_GRATIS_MESSAGE;

  if (params.utm_source) {
    message += `\n\n(Origem: ${params.utm_source})`;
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
