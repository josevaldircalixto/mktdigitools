/**
 * =========================================================================
 * CONFIGURAÇÃO CENTRAL DO SITE — Marketing Digitools
 * =========================================================================
 * Este é o ÚNICO arquivo que você precisa editar para alterar informações
 * que aparecem em várias páginas do site (WhatsApp, YouTube, e-mail etc.).
 *
 * COMO TROCAR O NÚMERO DE WHATSAPP (leva menos de 1 minuto):
 *   1. Troque apenas o valor de "number" abaixo, em WHATSAPP.number.
 *   2. Use somente números, no formato internacional, sem "+", sem
 *      espaços e sem traços. Exemplo Paraguai: 595982054465
 *      (55 = código do país, DDD/DD + número, sem o "+").
 *   3. Salve o arquivo. Pronto — todos os botões "Falar no WhatsApp" do
 *      site inteiro (inclusive /whatsapp) passam a usar o novo número
 *      automaticamente. Você NÃO precisa editar nenhuma página em HTML.
 *
 * Instruções completas para cada campo estão no README.md.
 * ========================================================================= */
window.SITE_CONFIG = {
  brandName: "Marketing Digitools",
  domain: "https://marketingdigitools.com.br",

  // ---- WHATSAPP: edite apenas aqui ----
  whatsapp: {
    number: "595982054465", // ALTERE SOMENTE ESTE VALOR PARA TROCAR O NÚMERO
    // Mensagem padrão: AGENDAR A ANÁLISE GRÁTIS. É usada por todos os
    // botões do site, menos os de recuperação de perfil.
    defaultMessage: [
      "Olá, José! Quero agendar a análise grátis do meu perfil no Google.",
      "",
      "Nome da empresa: ",
      "Cidade: ",
      "Link do perfil: ",
      "Melhor dia e horário: ",
    ].join("\n"),
    // Única exceção: /whatsapp?servico=recuperacao
    messagesByService: {
      recuperacao: [
        "Olá, José! Preciso de ajuda para recuperar meu Perfil da Empresa no Google.",
        "",
        "Nome da empresa: ",
        "Cidade: ",
        "O que aconteceu forneça detalhes: ",
      ].join("\n"),
    },
  },

  youtubeUrl: "https://www.youtube.com/@Tutoriaisdigitools",

  // TODO (administrativo): preencha com o e-mail comercial real antes de publicar.
  email: "",

  social: {
    // TODO (administrativo): preencha quando o perfil existir.
    instagram: "",
  },

  // TODO (administrativo): preencha os IDs reais antes de publicar em produção.
  analytics: {
    gtmId: "", // Exemplo: "GTM-XXXXXXX"
    ga4Id: "", // Exemplo: "G-XXXXXXXXXX"
    googleAdsConversionId: "", // Exemplo: "AW-XXXXXXXXX"
  },
};
