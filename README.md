# Colégio Santa Clara | Matrículas 2027

[Prévia para aprovação](https://aprovacoes.3ads.com.br/lp-santa-clara/matriculas-2027/)

Projeto estático. Edite os textos de exibição em conteudo.json, os componentes em layout-v2.mjs e a ordem em build.mjs. Execute `node build.mjs` e versione os dois HTML gerados junto com as fontes. O original local em copy/ fica fora do repositório.

As marcas, o grafismo, o vídeo e as fotos são do material da campanha e da [galeria do colégio](https://santaclarago.com.br/estrutura/). Fontes Figtree e ícones Lucide com licenças em assets/.

## Antes da campanha

- Validar atividades, turmas e diferenciais do Ensino Médio, resposta sobre inglês e CNPJ.
- Substituir ilustrações de robótica e piscina pelas fotos oficiais. Incluir a legenda da equipe com a foto.
- Ativar a condição de janeiro em build.mjs apenas com a regra aprovada.
- O protótipo não armazena cadastros. O formulário prepara uma mensagem de WhatsApp. Integrar RD Station, confirmar destinatário e exibir confirmação apenas depois de um envio bem-sucedido.
- Configurar tags GA4, Meta e Google Ads no domínio definitivo. O dataLayer emite whatsapp_click e visita_whatsapp com atribuição da URL. Não contabilizar a abertura do WhatsApp como cadastro confirmado.
