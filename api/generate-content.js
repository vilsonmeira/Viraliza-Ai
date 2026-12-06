const OPENAI_URL="https://api.openai.com/v1/chat/completions";
module.exports=async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Método não permitido."});
 const apiKey=process.env.OPENAI_API_KEY;if(!apiKey)return res.status(500).json({error:"A chave OPENAI_API_KEY não está configurada nas variáveis de ambiente da Vercel."});
 try{
  const {idea,format,duration,tone,audience}=req.body||{};
  if(typeof idea!=="string"||!idea.trim())return res.status(400).json({error:"Informe uma ideia para o vídeo."});
  if(idea.length>1200)return res.status(400).json({error:"A ideia deve ter no máximo 1.200 caracteres."});
  const system=["Você é um estrategista criativo especializado exclusivamente em conteúdo orgânico para TikTok em português brasileiro.","Crie conteúdo original, claro, natural e pronto para gravação. Não prometa viralização nem invente tendências ou dados.","Responda SOMENTE com JSON válido, sem markdown e sem texto antes ou depois.",'Formato obrigatório: {"hook":"...","script":"...","caption":"...","hashtags":["#..."],"cta":"...","extraIdeas":["...","...","..."]}.',"O roteiro deve indicar cenas/ações e falas, com ritmo adequado à duração pedida. O gancho deve prender a atenção nos primeiros segundos.","As hashtags devem ser relevantes e específicas, sem excesso. Não inclua nomes de outras redes sociais."].join(" ");
  const user=["Tema/ideia: "+idea.trim(),"Formato: "+(format||"Vídeo curto com gancho forte"),"Duração: "+(duration||"30 a 45 segundos"),"Estilo: "+(tone||"Direto e impactante"),"Público-alvo: "+(audience||"Público geral"),"Crie um conteúdo TikTok completo e original."].join("\n");
  const response=await fetch(OPENAI_URL,{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini",temperature:0.85,response_format:{type:"json_object"},messages:[{role:"system",content:system},{role:"user",content:user}]})});
  const payload=await response.json();if(!response.ok){console.error("OpenAI content error:",payload.error?.message||response.status);return res.status(502).json({error:"A OpenAI não conseguiu gerar o conteúdo. Confira a chave, o faturamento e o acesso ao modelo na sua conta."})}
  const raw=payload.choices?.[0]?.message?.content;if(!raw)return res.status(502).json({error:"A OpenAI retornou uma resposta vazia."});
  let result;try{result=JSON.parse(raw)}catch{return res.status(502).json({error:"A resposta da IA veio em formato inesperado. Tente novamente."})}
  return res.status(200).json({hook:String(result.hook||""),script:String(result.script||""),caption:String(result.caption||""),hashtags:Array.isArray(result.hashtags)?result.hashtags.map(String).slice(0,12):[],cta:String(result.cta||""),extraIdeas:Array.isArray(result.extraIdeas)?result.extraIdeas.map(String).slice(0,5):[]});
 }catch(error){console.error("generate-content:",error);return res.status(500).json({error:"Erro interno ao gerar conteúdo. Tente novamente."})}
};