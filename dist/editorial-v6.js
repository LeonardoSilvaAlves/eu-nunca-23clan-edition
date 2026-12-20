'use strict';
/* Keep every original card ID and category. Select distinct situations first,
   expose meaningful variations, improve a curated subset of repeated entries. */
(function(){
const NEW={
 'Aquecimento':[
 ['Eu nunca entrei no ônibus errado e fui parar longe pra caralho.','O GPS pediu demissão.'],
 ['Eu nunca dei tchau pra alguém que tava dando tchau pra outra pessoa.','Mantém a mão levantada e finge que alongou.'],
 ['Eu nunca mandei áudio xingando alguém no grupo errado.','O botão de apagar nunca pareceu tão longe.'],
 ['Eu nunca fingi que tava no telefone pra escapar de alguém.','Uma ligação direto do além.'],
 ['Eu nunca pedi comida e dormi antes de chegar.','O motoboy jantou no teu lugar?'],
 ['Eu nunca achei dinheiro no bolso e me senti rico.','R$ 20 e a pessoa já se acha investidor.'],
 ['Eu nunca fiz uma compra de madrugada e me arrependi de manhã.','O cartão tem vida própria às 3h.'],
 ['Eu nunca fiquei procurando o celular com ele na mão.','Tem dias que o cérebro trabalha remoto.']
 ],
 'Resenha':[
 ['Eu nunca chamei um amigo pra sair e fui eu que arredei.','O organizador evaporou.'],
 ['Eu nunca dei um apelido tão horrível que pegou até na família.','RG novo desbloqueado.'],
 ['Eu nunca dormi no sofá de um amigo enquanto a festa rolava.','O after foi no mundo dos sonhos.'],
 ['Eu nunca fiz uma vaquinha e esqueci de pagar minha parte.','O tesoureiro quer te ver.'],
 ['Eu nunca fiz a galera esperar porque não sabia o que vestir.','O desfile era obrigatório?'],
 ['Eu nunca levei um convidado que ninguém conhecia.','Spawnou um NPC no rolê.'],
 ['Eu nunca combinei de ir embora e fiquei mais três horas.','Última música número 17.'],
 ['Eu nunca inventei uma desculpa pra não dividir a conta.','A calculadora entrou em depressão.']
 ],
 'Vergonha Alheia':[
 ['Eu nunca fui cantar a música e inventei metade da letra.','Compositor sem autorização.'],
 ['Eu nunca contei uma piada e ninguém riu.','Som de grilo em 4K.'],
 ['Eu nunca dei um abraço numa pessoa que só queria apertar minha mão.','Coreografia experimental.'],
 ['Eu nunca mandei parabéns pra pessoa errada.','Aniversário surpresa mesmo.'],
 ['Eu nunca fui tirar uma foto e tava com a câmera frontal.','Documentário sobre a testa.'],
 ['Eu nunca rachei o bico numa hora em que todo mundo tava sério.','O demônio da risada não perdoa.']
 ],
 'Relacionamentos':[
 ['Eu nunca abri o perfil do atual do meu ex só pra comparar.','Investigação sem orçamento.'],
 ['Eu nunca fiz uma playlist pensando numa pessoa e depois apaguei tudo.','O DJ do término ficou desempregado.'],
 ['Eu nunca respondi story só pra puxar conversa e tomei vácuo.','O marketing falhou.'],
 ['Eu nunca falei que tava de boa e fiquei com ciúme pra caralho.','O Oscar tá chegando.'],
 ['Eu nunca voltei a falar com alguém que jurei bloquear.','O bloqueio era temporário, né?'],
 ['Eu nunca apaguei mensagem pra parecer menos emocionado.','O orgulho digitou e apagou.']
 ],
 'Confissões':[
 ['Eu nunca escondi um mico do grupo por anos.','O arquivo morto abriu.'],
 ['Eu nunca inventei uma história pra parecer mais interessante.','Roteirista de baixo orçamento.'],
 ['Eu nunca falei mal de uma coisa e depois comecei a gostar dela.','O hater virou fã.'],
 ['Eu nunca concordei com a galera só pra não discutir.','A diplomacia da preguiça.'],
 ['Eu nunca fingi que lembrava de uma pessoa.','Nome: meu patrão.']
 ],
 'Caos':[
 ['Eu nunca saí de casa com dois sapatos diferentes.','Look conceitual.'],
 ['Eu nunca fiz um improviso tão ruim que virou solução definitiva.','Engenharia da gambiarra.'],
 ['Eu nunca entrei num rolê sem saber quem tava fazendo aniversário.','Parabéns pra quem for.'],
 ['Eu nunca perdi uma discussão pro corretor automático.','A tecnologia te humilhou.'],
 ['Eu nunca aceitei um desafio idiota só pra provar um ponto.','O ponto nem valia nada.']
 ],
 'Proibidão +18':[
 ['Eu nunca fiquei com alguém e me arrependi antes de chegar em casa.','O pós-crédito acabou com o filme.'],
 ['Eu nunca mandei mensagem com segundas intenções e recebi um bom dia seco.','A estratégia foi de base.'],
 ['Eu nunca tive vontade de ficar com alguém do meu círculo de amigos.','O roteiro da resenha ficou perigoso.'],
 ['Eu nunca fiquei com uma pessoa e depois descobri que era ex de um conhecido.','São Paulo virou uma vila.'],
 ['Eu nunca fui a um date só porque a pessoa era bonita, sabendo que não ia dar certo.','A beleza venceu o bom senso.'],
 ['Eu nunca fingi que não tava interessado pra não parecer emocionado.','O coração fez pose.'],
 ['Eu nunca mandei uma cantada ruim e fiquei surpreso quando funcionou.','A sorte é uma desgraçada.'],
 ['Eu nunca fiquei com alguém que eu tinha falado mal pros amigos.','O grupo tem provas.'],
 ['Eu nunca tive uma conversa comprometedora no pior lugar possível.','O brilho da tela tava no máximo?'],
 ['Eu nunca escondi de um amigo que tava a fim de alguém que ele conhecia.','O roteiro tá ficando tenso.']
 ]};
let edits=0;
for(const [cat,pairs] of Object.entries(NEW)){
 const pool=QUESTIONS.filter(q=>q.category===cat),seen=new Set(),all=new Set(QUESTIONS.map(q=>q.text));let n=0;
 for(const q of pool){
  const key=q.shortText||q.text;
  if(seen.has(key)&&n<pairs.length&&!all.has(pairs[n][0])){
    const [text,comment]=pairs[n++];q.text=text;q.shortText=text;q.comment=comment;q.stem='v6-'+q.id;q.fresh=true;q.simple=true;all.add(text);edits++;
  }else seen.add(key);
 }
}
// Expose real context for duplicated visible cards rather than repeating an identical short title.
// Do not turn generic add-on phrases into a false claim of thousands of new topics.
const banks=[QUESTIONS,CONFESSIONS,CHALLENGES,...Object.values(V5_BANKS)];
for(const bank of banks){
 const seen=new Set();
 for(const q of bank){
   const key=q.shortText||q.text;
   if(seen.has(key)&&q.text!==key&&q.text.length<=160){
     q.shortText=q.text.replace(/^(Sincerão|Sem filtro|Na lata):\s*/i,'');
   }
   seen.add(q.shortText||q.text);
 }
}
const themes=[
 [/atras|chegando|hora marcada|demor/i,'O relógio abriu uma reclamação.'],
 [/mensage|áudio|whatsapp|story|vácuo/i,'O print é patrimônio histórico.'],
 [/ex\b|ciúme|date|ficant/i,'O coração não leu os termos de uso.'],
 [/conta|pagar|dinheiro|caro|preço/i,'O financeiro da resenha tá de olho.'],
 [/menti|fingi|invent/i,'A versão oficial mudou três vezes.'],
 [/dormi|sono|cama/i,'A cama ganhou de lavada.'],
 [/comida|geladeira|batata|pizza|lanche/i,'O último pedaço sempre vira disputa.'],
 [/música|cant|karaokê/i,'A gravadora não autorizou essa versão.'],
 [/foto|vídeo|selfie/i,'A câmera não perdoa ninguém.'],
 [/perdi|esquec|chave/i,'O cérebro entrou no modo avião.']
];
for(const bank of banks)for(const q of bank){if(q.stem?.startsWith('v6-'))continue;const t=themes.find(([r])=>r.test(q.shortText||q.text));if(t&&q.comment&&q.comment.length<46&&/resenha|galera|dignidade|KKKK|entrega|vai dar|roteiro|vai render|porra|grupo/i.test(q.comment)){q.comment=t[1]}}
})();
