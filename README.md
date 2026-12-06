# Viraliza AI — Vilson Vibes

Aplicação de criação de conteúdo exclusivamente para TikTok.

## Recursos
- Geração de ganchos, roteiros, legendas, hashtags, chamadas para ação e ideias extras.
- Formatos: vídeo curto, tutorial, storytelling, opinião, apresentação de produto e educativo.
- Geração de imagens verticais com IA.
- Biblioteca local para salvar e copiar conteúdos.
- Interface responsiva em português brasileiro.

## Configuração na Vercel
1. Importe ou conecte este repositório à Vercel.
2. Em Settings → Environment Variables, configure OPENAI_API_KEY com sua chave secreta da OpenAI.
3. Habilite a variável nos ambientes desejados (Production e Preview, se necessário).
4. Faça um novo deploy.

A chave é lida exclusivamente pelas funções em api/ e não deve ser colocada em arquivos do navegador ou commitada no GitHub.

## Endpoints
- POST /api/generate-content — gera conteúdo TikTok usando gpt-4o-mini.
- POST /api/generate-image — gera arte vertical usando gpt-image-1.

## Observação importante
Esta versão é um estúdio de criação de conteúdo para TikTok. Ela não publica automaticamente na conta TikTok nem faz login OAuth. Publicação direta exige integração separada com as APIs oficiais do TikTok, permissões e aprovação aplicáveis.

## Desenvolvimento
O projeto usa HTML, CSS, JavaScript e funções serverless da Vercel. Não há dependências npm obrigatórias.