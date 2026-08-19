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
    defaultMessage:
      "Olá! Vim pelo site da Marketing Digitools e gostaria de saber mais sobre os serviços.",
    // Mensagens específicas por intenção. A rota /whatsapp?servico=CHAVE
    // usa a mensagem correspondente. Adicione novas chaves à vontade.
    messagesByService: {
      "google-ads":
        "Olá! Vim pelo site da Marketing Digitools e gostaria de saber mais sobre a gestão de Google Ads.",
      "trafego-pago":
        "Olá! Gostaria de saber mais sobre a gestão de tráfego pago para o meu negócio.",
      recuperacao:
        "Olá! Preciso de ajuda para recuperar meu Perfil da Empresa no Google.",
      otimizacao:
        "Olá! Gostaria de melhorar meu Perfil da Empresa no Google e aparecer melhor nas pesquisas locais.",
      gerenciamento:
        "Olá! Gostaria de saber mais sobre o gerenciamento mensal do meu Perfil da Empresa no Google.",
      site: "Olá! Gostaria de saber mais sobre a oferta de site profissional para clientes da Marketing Digitools.",
      contato:
        "Olá! Preenchi o formulário de contato do site e gostaria de conversar sobre os serviços.",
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
