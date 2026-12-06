module.exports=async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"Método não permitido."});
 const apiKey=process.env.OPENAI_API_KEY;if(!apiKey)return res.status(500).json({error:"A chave OPENAI_API_KEY não está configurada nas variáveis de ambiente da Vercel."});
 try{
  const {prompt}=req.body||{};if(typeof prompt!=="string"||!prompt.trim())return res.status(400).json({error:"Descreva a imagem que deseja criar."});
  if(prompt.length>1000)return res.status(400).json({error:"A descrição deve ter no máximo 1.000 caracteres."});
  const response=await fetch("https://api.openai.com/v1/images/generations",{method:"POST",headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-image-1",prompt:"Crie uma imagem vertical 9:16, visualmente marcante, adequada como capa ou cena de vídeo TikTok. Não inclua logotipos, marcas d'água nem texto legível, a menos que o usuário peça. Descrição: "+prompt.trim(),size:"1024x1536",quality:"medium",output_format:"png"})});
  const payload=await response.json();if(!response.ok){console.error("OpenAI image error:",payload.error?.message||response.status);return res.status(502).json({error:"Não foi possível gerar a imagem. Verifique o acesso à geração de imagens e o faturamento da OpenAI."})}
  const encoded=payload.data?.[0]?.b64_json;if(!encoded)return res.status(502).json({error:"A OpenAI não retornou a imagem."});
  return res.status(200).json({image:"data:image/png;base64,"+encoded});
 }catch(error){console.error("generate-image:",error);return res.status(500).json({error:"Erro interno ao gerar imagem. Tente novamente."})}
};