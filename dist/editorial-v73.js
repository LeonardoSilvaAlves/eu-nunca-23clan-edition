'use strict';
/* V7.3 — Original, direct adult prompts and genuinely demanding party challenges.
   The age gate and the previous rhythm director are preserved. */
(()=>{
const lines=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const rendered=q=>q.v72Text||q.shortText||q.text;
let written=0;
function replace(bank,age,rows,format,filter=()=>true){
 const used=new Set(bank.map(q=>norm(rendered(q))));const pool=bank.filter(q=>q.ageRating===age&&filter(q)&&!q.v72Handwritten).sort((a,b)=>Number(!!a.v72Curated)-Number(!!b.v72Curated)||Number(!!a.v7Curated)-Number(!!b.v7Curated));
 let i=0;for(const row of rows){const [t,c,seconds,kind]=row;if(used.has(norm(t)))continue;const q=pool[i++];if(!q)throw Error('V73 pool exhausted '+format);used.add(norm(t));Object.assign(q,{text:t,shortText:t,v72Text:t,comment:c,v73Strong:true,v73Authored:true,v72Quality:3,v72Curated:true,v72Family:'v73-'+norm(t),v72Format:kind||format,fresh:true,simple:true,...(seconds?{seconds}:{} )});written++}
}
const adultQuestions=lines(`
falei que a transa foi boa só pra não ferir o ego da pessoa.|Diploma em atuação.
tive vontade de ir embora antes de terminar uma transa.|O relógio nunca andou tão devagar.
transei com alguém que eu tinha jurado não pegar nem fodendo.|O famoso discurso que envelheceu mal.
fiquei com alguém só porque tava com tesão e zero interesse na pessoa.|O cupido nem foi chamado.
perdi a vontade na hora H por causa de um comentário idiota.|O clima pediu demissão.
tive uma fantasia que fiquei com vergonha de contar até pra quem eu namorava.|Arquivo confidencial.
fingi que não tava com tesão porque a pessoa era completamente errada pra mim.|O cérebro e o corpo em guerra.
deixei alguém acreditar que era bom de cama quando não era.|Crítica especializada comprada.
transei com alguém e depois fiquei feliz de não ter que conversar mais.|O after foi o silêncio.
me arrependi de ter mandado uma foto íntima de mim mesmo.|O botão de desfazer fez falta.
recebi uma mensagem safada na pior hora possível.|Notificação inimiga da paz.
meti um fora por causa de uma coisa que aconteceu na cama.|Avaliação de uma estrela.
tive tesão em alguém que eu achava insuportável.|O gosto pessoal foi pro caralho.
fiquei com vergonha de admitir que não sabia fazer algo na cama.|A autoconfiança era marketing.
fui pra casa de alguém já sabendo que não queria nada sério.|A intenção nem tava escondida.
tive um orgasmo e logo depois perdi todo o interesse na pessoa.|Plot twist do cérebro.
fiquei puto porque a pessoa quis ir embora logo depois da transa.|O ego ficou no chão.
terminei uma relação e senti mais falta do sexo do que da pessoa.|Saudade bem específica.
tentei parecer mais experiente sexualmente do que realmente era.|Currículo com informação inventada.
tive medo de falar que não tava curtindo a transa.|O papo reto salvava.
ri numa hora íntima e estraguei completamente o clima.|O comediante apareceu sem convite.
dei match pensando em sexo e acabei me apaixonando.|O tiro saiu pela culatra.
senti atração por duas pessoas que eram amigas entre si.|O algoritmo virou uma novela.
me senti usado depois de ficar com alguém.|O pós-crédito foi cruel.
usei a desculpa de dormir cedo só pra evitar transar.|Agenda misteriosamente lotada.
tive um sonho erótico com alguém que conheço e fiquei sem graça depois.|O subconsciente não ajuda.
falei uma merda tentando ser sexy e quis sumir na mesma hora.|A sedução morreu ali.
me comparei com uma antiga parceria sexual de quem eu tava ficando.|Competição imaginária desnecessária.
perdi a atração quando ouvi alguém se gabar demais da própria performance.|Quem vende tanto assim?
flertava com alguém só pela validação, sem querer pegar a pessoa.|Alimentando o próprio ego.
quis transar com alguém mas fiquei com vergonha de tomar a iniciativa.|O modo avião emocional.
tive química absurda com uma pessoa que era péssima pra mim.|O cérebro pediu recurso.
transei com alguém que tinha acabado de conhecer e depois esqueci o nome.|Muito prazer, literalmente.
quis repetir uma ficada que foi uma merda porque a atração era forte.|Segunda temporada da cagada.
já me senti inseguro com meu corpo durante uma transa.|A cabeça às vezes atrapalha tudo.
me surpreendi porque alguém que parecia tímido tinha uma personalidade muito safada.|Nunca julgue o pacote.
fiz questão de não contar uma ficada porque sabia que a galera ia me zoar.|O departamento de sigilo trabalhou.
já confundi uma conversa de madrugada com convite pra transar.|Leitura de contexto reprovada.
já tive uma conversa constrangedora sobre sexo que acabou virando piada.|A reunião perdeu a pauta.
fiquei com alguém que eu achava que jamais teria chance.|O impossível desbloqueado.
já quis transar com alguém e depois mudei totalmente de ideia no mesmo encontro.|Reviravolta em tempo recorde.
já fiquei com alguém que tinha o mesmo nome de uma pessoa que eu não suportava.|O nome vinha com defeito de fábrica.
já escondi que tava com ciúme de uma amizade por sentir atração.|Amizade com subtexto.
já me arrependi de ter aberto o jogo sobre uma preferência íntima.|O sigilo foi embora.
já terminei uma ficada e fui direto falar com outra pessoa.|Transição de elenco.
já reclamei da vida sexual de uma relação sem conversar sobre isso com a pessoa.|O feedback foi pro lugar errado.
já tentei impressionar alguém na cama e acabei passando vergonha.|O marketing foi melhor que a entrega.
já me senti estranho por não ter vontade quando a outra pessoa tinha.|Nem tudo é sobre você.
já fiquei com alguém e percebi que a química só existia na minha cabeça.|A propaganda enganou o consumidor.
já contei uma versão editada de uma transa pros amigos.|Censura por motivos de dignidade.
já tive medo de ser julgado por uma fantasia sexual.|A imaginação não pediu autorização.
já disse que queria só sexo e fiquei ofendido quando a pessoa levou isso a sério.|A lógica foi embora.
já fiz uma declaração no calor do momento e me arrependi depois.|O cérebro voltou do intervalo.
já fiquei com tanto tesão que esqueci o motivo de estar puto com alguém.|A discussão foi adiada.
já tive uma transa tão sem graça que fiquei pensando em outra coisa.|A mente abriu outra aba.
já perdi noites de sono pensando numa ficada que a outra pessoa provavelmente nem lembra.|Cinema particular.
já fiquei sem graça porque ouvi uma conversa sobre mim e minha vida amorosa.|O podcast não tinha autorizado o convidado.
já fiquei com alguém só pra ver se uma fama que a pessoa tinha era verdade.|Investigação de campo.
já me senti atraído por alguém do círculo de amigos e nunca fiz nada.|Segredo bem guardado.
já achei que eu era o melhor sexo da vida de alguém sem ter prova nenhuma.|A pesquisa foi feita pelo próprio candidato.
já percebi que a transa era boa mas o relacionamento era uma merda.|O resto do pacote veio com defeito.
já tive vergonha de pedir algo simples na cama.|O papo foi mais difícil que a prática.
já saí com alguém e senti falta do meu próprio espaço depois.|A paz de casa venceu.
já dei risada nervosa quando alguém falou de sexo comigo.|O sistema entrou em modo emergência.
já fiquei curioso sobre uma experiência íntima e nunca tive coragem de experimentar.|Curiosidade com freio de mão.
já ouvi uma história sexual de alguém e fiquei olhando diferente pra pessoa.|A imagem mental não foi solicitada.
já tive vontade de ficar com um amigo e preferi não arriscar a amizade.|O dilema veio forte.
já perdi a linha numa conversa safada e fiquei com vergonha de reler depois.|Apagar não apaga da memória.
já fiquei com alguém e descobri depois que tínhamos conhecidos em comum.|Cidade grande, círculo minúsculo.
já me arrependi de ter confundido desejo com confiança.|O instinto não lê currículo.
já tentei esquecer uma humilhação amorosa ficando com outra pessoa.|Remédio errado pro problema.
já tive um momento íntimo interrompido por uma ligação totalmente aleatória.|O universo não respeitou o roteiro.
já fiquei com alguém sabendo que meus amigos iam achar uma decisão horrível.|O conselho entrou por um ouvido.
já inventei uma desculpa porque não queria passar a noite junto.|O travesseiro teve prioridade.
já gostei mais da conversa safada do que do encontro pessoalmente.|O trailer era melhor que o filme.
já senti vergonha de admitir que tava há muito tempo sem transar.|Estatística não define ninguém.
já quis que uma ficada ficasse em segredo e a própria pessoa contou.|O vazamento foi interno.
já percebi que a atração acabou depois de conhecer melhor a pessoa.|A personalidade cancelou a assinatura.
já fiquei com alguém por curiosidade e não repetiria nem de graça.|Experimento concluído.
já quis evitar um encontro porque só tinha vontade de sexo e não queria iludir ninguém.|Pelo menos houve lucidez.
já me senti intimidado por alguém que falava de sexo com muita confiança.|A coletiva de imprensa acabou cedo.
já me surpreendi com uma preferência sexual minha.|O próprio manual precisou de atualização.
já perdi a coragem de mandar uma mensagem safada depois de escrever tudo.|Rascunho histórico.
já fiquei com alguém e depois tive que fingir naturalidade na frente dos amigos.|Atuação no elenco principal.
já pensei em dizer não numa situação íntima e fiquei feliz de ter dito.|Respeitar o próprio limite é vitória.
já tive química com alguém sem conseguir conversar cinco minutos com a pessoa.|Conexão rápida, papo inexistente.
já levei um fora depois de achar que a ficada tinha sido incrível.|A avaliação não foi bilateral.
já falei groselha de sexo só pra não parecer inexperiente.|A fonte era o além.
já fiquei com alguém que era totalmente diferente do meu tipo.|O algoritmo recomendou certo.
já senti atração por um adulto que conheci num evento de família sem ser parente.|O constrangimento veio de graça.
já fiz uma escolha amorosa péssima por causa de uma transa boa.|A consciência não teve voto.
já fiquei tão nervoso antes de transar que quase desisti.|A ansiedade entrou na sala.
já tive vontade de perguntar se a pessoa gostou e fiquei com medo da resposta.|Pesquisa de satisfação cancelada.
já tive uma conversa sobre limites íntimos que foi mais interessante que o próprio encontro.|A sinceridade ganhou.
já senti tesão em alguém e fiquei puto comigo mesmo por isso.|O conselho interno perdeu.
já me senti estranho por curtir ficar sozinho mais do que ter um contatinho.|Paz também vicia.
já fiquei com vergonha de uma cantada que funcionou.|A cagada deu certo.
já fiquei sem reação quando alguém admitiu que tinha uma fantasia comigo.|Carregando resposta...
já tive medo de admitir pra um amigo que tava apaixonado por alguém que eu só queria pegar.|O plano original falhou.
`);
replace(QUESTIONS,18,adultQuestions.map(x=>{const [t,c]=x.split('|');return ['Eu nunca '+t.replace(/^já /,'')+'.',c]}),'adulto',q=>q.category==='Proibidão +18'&&q.intensity>=4);
const conf=lines(`
Qual foi a pior merda que aconteceu contigo durante uma transa?|A mesa merece o contexto.
Qual foi a coisa mais brochante que alguém disse na hora H?|O clima saiu pela porta.
Qual é a tua maior insegurança na cama?|A resposta sincera vale mais que pose.
Qual foi a mentira mais descarada que tu contou sobre sexo?|O currículo tá sob auditoria.
Tu já fingiu orgasmo? Por quê?|A atuação foi indicada ao prêmio.
Qual foi a maior vergonha que tu passou tentando ser sexy?|O marketing saiu errado.
O que tu acha que é superestimado no sexo?|Opinião impopular chegando.
Qual foi a fantasia que tu mais teve vergonha de admitir?|Sem precisar contar detalhes.
Qual foi a maior burrada que tu fez por tesão?|A razão ficou sem bateria.
Qual é a coisa que mais mata teu tesão numa pessoa?|O botão de desligar.
Tu já quis transar com alguém que não suportava? O que aconteceu?|Química não é caráter.
Qual foi o pior fora que tu levou depois de uma ficada?|O ego ficou no chão.
Qual foi a última vez que tu achou que ia transar e deu tudo errado?|O roteiro foi cancelado.
Qual foi a relação em que o sexo era bom e o resto era uma merda?|O pacote veio errado.
Tu já ficou com alguém que seus amigos iam reprovar? Por quê?|A assembleia não aprovou.
Qual foi o motivo mais idiota de tu ter perdido a vontade na hora?|A curva do interesse despencou.
Qual foi o elogio íntimo que mais mexeu com teu ego?|O incentivo funcionou.
Qual foi a coisa mais esquisita que tu já falou tentando flertar?|A vergonha é coletiva.
Tu prefere admitir que uma transa foi ruim ou deixar a pessoa achar que foi boa?|O feedback é difícil.
Qual foi o maior mico que tu passou numa casa onde foi ficar com alguém?|A testemunha era a mobília.
Qual foi a pior desculpa que tu já deu pra não transar?|O compromisso misterioso.
Qual foi o momento em que tu percebeu que tinha confundido sexo com sentimento?|O cérebro chegou atrasado.
Qual foi a maior cagada que tu omitiu quando contou uma história de ficada?|A edição final não era fiel.
Qual é uma coisa que tu não repetiria numa experiência íntima?|O aprendizado teve custo.
Qual foi a coisa mais ridícula que tu fez pra parecer experiente?|A propaganda foi enganosa.
Tu já gostou mais da mensagem safada que da pessoa ao vivo? Conta.|O trailer ganhou.
Qual é teu maior arrependimento envolvendo atração por alguém?|A consciência tem memória.
Qual foi a coisa que tu demorou pra aprender sobre seus próprios limites?|Sem caô.
Tu já ficou puto quando alguém quis ir embora logo depois de transar? Conta.|A expectativa era só tua?
Qual é uma opinião sobre sexo que tu acha que a galera aqui discordaria?|O debate vai render.
Qual foi a tua maior quebra de expectativa num encontro íntimo?|A realidade não tinha filtro.
Qual foi a maior vergonha envolvendo uma mensagem safada sua?|Rascunho devia ter ficado rascunho.
Qual foi a vez que tu mais se sentiu feito de otário numa ficada?|O aprendizado veio no soco.
Qual escolha de contatinho tu teria vergonha de defender?|A defesa não vai ser fácil.
Qual foi o maior climão que tu já criou por estar com tesão na pessoa errada?|A lógica pediu demissão.
Qual foi a tua maior mentira pra parecer desapegado depois de transar?|A pose não enganou ninguém.
Qual foi a coisa mais sem noção que tu ouviu de alguém sobre sexo?|O cérebro deu tela azul.
Qual é a tua red flag mais difícil de assumir quando tá a fim de alguém?|Sem terceirizar a culpa.
Qual foi o pior conselho sexual que tu já recebeu?|A fonte não era confiável.
Qual é o maior erro que tu não quer repetir na tua vida sexual?|Papo reto.
Qual foi a maior vez que tu confundiu atração com confiança?|O instinto errou o caminho.
Tu já escondeu uma ficada porque tava com vergonha de ter escolhido aquela pessoa?|O segredo pesa.
Qual foi a situação mais engraçada que tu viveu numa hora íntima?|A dignidade ficou pra trás.
Qual foi o gesto mais estranho que alguém fez tentando te seduzir?|O manual não previa.
Qual foi a tua maior ilusão depois de uma noite juntos?|O amanhã não colaborou.
Qual foi o pior elogio que tu recebeu tentando ser seduzido?|A intenção não salvou.
Qual é uma coisa que tu mudou de ideia sobre sexo depois de ter experiência?|Upgrade no manual.
Qual foi a maior mentira que tu contou pro grupo pra não admitir que tomou um fora?|O roteiro oficial foi inventado.
`).map(x=>x.split('|'));
replace(CONFESSIONS,18,conf,'confissao');
const nofilter=lines(`
Já fingiu que a transa foi do caralho e depois contou pros amigos que foi uma bosta? Conta o motivo.|A avaliação mudou dependendo do público.
Já sentiu tesão por alguém que tu morre de vergonha de admitir? Sem nomes, explica o porquê.|A atração não pediu aprovação.
Qual assunto íntimo tu evita porque tem medo de parecer inexperiente?|O currículo não precisa ser inventado.
Qual foi o maior clima de merda que rolou antes de uma transa?|O trailer já avisava.
Já ficou pensando em outra pessoa depois de transar com alguém? Conta sem identificar ninguém.|O cérebro abriu outra aba.
Qual foi a coisa mais inesperada que descobriu sobre teu próprio desejo?|A atualização não veio com aviso.
Já teve tanta vergonha durante uma ficada que quis ir embora? O que rolou?|A saída de emergência chamou.
Qual é uma atitude na cama que tu não tolera de jeito nenhum?|O limite não é negociável.
Já falou que tava a fim de sexo só pra parecer descolado? Qual foi a cagada?|A sinceridade teria economizado tempo.
Qual foi a pessoa que te fez perceber que atração física não resolve porra nenhuma?|A química não fez milagre.
Já se arrependeu de ter sido sincero sobre o que gosta sexualmente? Por quê?|A verdade não precisava ser julgada.
Já achou que uma ficada ia virar relacionamento e a outra pessoa queria só transar? Conta.|O roteiro veio desencontrado.
Já percebeu que alguém estava mais interessado em te pegar do que em te conhecer? O que tu fez?|O sinal tava na cara.
Qual foi a maior quebra de ego que tu teve depois de elogiar demais a própria performance?|A propaganda foi ousada.
Já beijou alguém e percebeu no mesmo instante que não queria transar? Conta.|O interesse sumiu sem dar tchau.
Já fez papel de emocionado depois de uma transa e fingiu que tava de boa?|O personagem não convenceu.
Qual é uma preferência íntima que tu tinha antes e mudou completamente?|A versão antiga ficou obsoleta.
Já recebeu uma cantada tão safada que ficou sem saber onde enfiar a cara? Qual foi a reação?|O sistema deu tela azul.
Já chegou num encontro jurando que ia transar e descobriu que a pessoa tinha outro plano?|A expectativa era unilateral.
Qual foi o momento em que tu percebeu que tava pagando de fodão sem saber porra nenhuma de sexo?|A humildade chegou atrasada.
Já se sentiu aliviado quando uma ficada não virou sexo? Por quê?|O destino fez um favor.
Qual foi a situação que mais fez tu duvidar do próprio papo de sedução?|O comercial não vendeu.
Já admitiu que não queria continuar uma experiência íntima e ficou orgulhoso de si? Conta.|Limite respeitado é vitória.
Qual foi a maior diferença entre o que tu imaginava sobre uma pessoa e o que realmente sentiu na hora H?|O trailer era outra coisa.
Já misturou carência, tesão e orgulho numa situação só? Como deu merda?|Receita do desastre.
Qual foi a maior vergonha que tu sentiu por causa de uma fantasia sua, sem precisar descrever a fantasia?|O tribunal é imaginário.
Já quis repetir uma transa apesar de não querer ver a pessoa de novo? Explica essa contradição.|A lógica foi pra casa.
Qual foi o pior momento em que teu próprio nervosismo estragou o clima?|O corpo abriu um chamado.
Já deu um fora por perceber que a pessoa não respeitava teu limite? Conta sem nomes.|O sinal vermelho funcionou.
Qual situação fez tu entender que sexo bom não significa relação boa?|A química não pagou o resto.
Já teve um date em que o papo era sensacional e a química era zero? Como saiu dessa?|A amizade chegou antes do romance.
Qual foi a coisa mais idiota que tu acreditava sobre sexo antes de aprender melhor?|O manual antigo tava errado.
Já julgou alguém pela fama de safado e depois descobriu que a realidade era outra?|O marketing não era auditado.
Qual foi a pior desculpa que alguém já te deu depois de uma ficada?|A criatividade não faltou.
Já gostou de alguém que nem era teu tipo e ficou puto com o próprio gosto? Conta.|O algoritmo discordou.
Qual foi a conversa íntima mais desconfortável que terminou te fazendo bem?|A sinceridade venceu.
Já ouviu alguém se gabar de sexo e ficou pensando que era conversa fiada? O que entregou?|A fonte era ele mesmo.
Qual foi o maior arrependimento que tu teve por ter escondido um desejo em vez de falar claramente?|A comunicação faltou.
Já riu de nervoso quando alguém foi direto demais sobre o que queria? O que aconteceu?|O riso era protocolo de emergência.
Qual parte do seu jeito de flertar tu acha tão vergonhosa que nem tu consegue defender?|O advogado pediu demissão.
`).map(x=>x.split('|'));
replace(V5_BANKS.nofilter,18,nofilter,'sem-filtro');
const generalChallenges=lines(`
Fique de pé ou sentado no centro da resenha e faça um stand-up de 45 segundos zoando três cagadas suas. A mesa precisa rir de pelo menos uma.|O comediante é o próprio desastre.|45|standup
Escolha seu pior hábito real e faça uma entrevista de emprego de um minuto tentando vender esse hábito como qualidade. A mesa faz duas perguntas.|Contratação duvidosa.|60|entrevista
Faça um roast de si mesmo com cinco piadas diferentes, sem elogiar nem se defender. Tem 45 segundos.|Hoje o alvo é você.|45|roast
Improvise uma dancinha ridícula de 30 segundos sem música. A mesa escolhe o nome da dança e você tem que incorporar.|A dignidade ficou no sofá.|40|danca
Conte um mico real sem citar terceiros. Depois, reencene como se fosse filme de ação. A mesa tem que entender o que ocorreu.|A bilheteria vai falir.|60|cena
Faça um discurso de um minuto pedindo desculpas à sua dignidade por três decisões idiotas reais que você tomou.|A retratação pública chegou.|60|discurso
A mesa escolhe três palavras absurdas. Faça um rap de oito versos, usando as três e pelo menos quatro rimas.|Sem beat e sem desculpa.|60|rap
Escolha um voluntário. Faça uma batalha de caras feias de 30 segundos, sem encostar. Quem rir primeiro perde.|O rosto não vai aguentar.|30|cara
Diga cinco defeitos seus que você realmente precisa melhorar e dê um exemplo real de dois deles, sem expor outras pessoas.|A autocrítica bateu forte.|60|sinceridade
Converse por 45 segundos como se fosse um influenciador desesperado vendendo sua pior qualidade. A mesa inventa duas objeções.|Publicidade duvidosa.|60|venda
Faça uma serenata ridícula de 30 segundos para uma garrafa de água ou outro objeto. Invente a letra na hora.|Romance com objetos inanimados.|35|musica
Escolha um voluntário que aceite brincar. Faça uma imitação carinhosa e exagerada dele por 25 segundos; ele decide se ficou reconhecível.|O dublê tá contratado?|25|imitacao
Responda cinco perguntas rápidas sobre seus próprios hábitos feitas pela mesa. Pode vetar perguntas íntimas, mas não enrolar nas que aceitar.|O interrogatório começou.|60|entrevista
A mesa escolhe um personagem fictício. Imite voz e gestos sem dizer o nome durante 30 segundos até acertarem.|Oscar ou vergonha.|30|imitacao
Faça uma coreografia de três passos, nomeie cada passo e repita inteira duas vezes sem errar.|O tutorial ficou suspeito.|45|danca
Em 40 segundos, diga dez coisas que você já fez que hoje considera uma baita cagada, sem identificar outras pessoas.|O inventário da vergonha.|40|lista
Fale por 60 segundos sem dizer tipo, mano, né, eu ou literalmente. A mesa escolhe o assunto e conta os erros. Só vale zero.|O vocabulário vai sofrer.|60|palavras
Faça um debate consigo mesmo: você de hoje contra você de três anos atrás, alternando voz, durante 45 segundos. Dê dois argumentos de cada lado.|Briga com o próprio passado.|45|vozes
Invente uma música de quatro versos sobre seu pior mico e cante na frente da mesa. Vale desafinar, não vale só falar.|Arte contemporânea questionável.|45|musica
A mesa escolhe um objeto. Faça uma cena de novela chorando pela perda dele por 30 segundos, sem rir.|O Oscar nunca esteve tão longe.|30|cena
Em 30 segundos, diga 12 palavras que não contenham a letra A. Não vale nome próprio nem repetição.|O cérebro vai pedir férias.|30|lista
Diga os nomes de dez países sem repetir a primeira letra, em 40 segundos. A mesa confere.|Geografia do sofrimento.|40|memoria
Invente um trava-língua de 12 palavras e repita três vezes seguidas em voz alta sem tropeçar.|A língua pediu demissão.|50|palavras
Faça uma narração épica, com efeitos sonoros feitos pela boca, de sua pior decisão de compra. Dure 45 segundos.|O documentário do prejuízo.|45|narracao
Apresente uma tese defendendo que você é o pior candidato a organizar o próximo rolê. Use quatro exemplos reais e sem citar terceiros.|Candidatura rejeitada.|45|defesa
A mesa escolhe três animais. Faça uma cena em que os três brigam por um lugar na fila, imitando cada voz. Tem 45 segundos.|O zoológico perdeu o controle.|45|vozes
Faça um tutorial de maquiagem imaginária ou de penteado absurdo, sem objetos, narrando todos os passos por 40 segundos.|A beleza foi embora.|40|cena
Conte uma história verdadeira de um fora ou de uma rejeição não amorosa. Em seguida, faça a versão como se fosse uma conquista.|A propaganda venceu.|60|historia
Apresente três motivos pelos quais você seria cancelado num reality show fictício, usando seus hábitos reais. A mesa escolhe o pior.|A edição já tem material.|45|sinceridade
Faça três poses ridículas de capa de álbum e dê título a cada álbum, sem rir de si mesmo.|O single já flopou.|40|pose
A mesa escolhe cinco palavras comuns. Explique uma mentira absurda usando todas em 45 segundos e aguente duas perguntas sem se contradizer.|O detector tá ligado.|60|mentira
Cante uma música conhecida só com sons de animais até a mesa reconhecer. Tem 30 segundos.|O karaokê foi interditado.|30|musica
Escolha um amigo que aceite brincar e faça uma apresentação de 30 segundos convencendo a mesa de que ele venceria um reality fictício. Ele pode vetar piadas.|O assessor de campanha chegou.|30|discurso
Imite um locutor de madrugada narrando cinco atos cotidianos seus como se fossem crimes fictícios. Tem 45 segundos.|Plantão da sua vergonha.|45|narracao
A mesa escolhe três emoções. Conte a mesma história curta três vezes, uma em cada emoção, sem mudar o final.|A atuação vai mudar tudo.|60|cena
Faça um discurso de vitória por um troféu imaginário de maior vacilão. Agradeça a três hábitos seus e dê uma promessa absurda.|A categoria era disputada.|40|discurso
Defenda durante 40 segundos uma opinião ridícula escolhida pela mesa, sem ofender pessoas reais. Dê três argumentos diferentes.|O advogado faltou.|40|debate
Em 30 segundos, nomeie doze personagens de filmes, séries ou desenhos sem repetir a obra.|A memória vai entregar.|30|memoria
Diga a pior desculpa real que já inventou. A mesa faz três perguntas como se fosse um júri e você tem 45 segundos pra se defender.|A defesa não tem provas.|60|defesa
Invente um slogan e uma propaganda de 45 segundos para vender seu maior mico como experiência turística.|O pacote inclui humilhação.|45|venda
`);
const adultChallenges=lines(`
Fale três red flags suas na hora de ficar com alguém e explique uma que realmente já deu merda, sem citar nomes.|A ficha criminal do flerte.|45|sinceridade
Faça uma cantada tão sem vergonha quanto conseguir para um objeto da sala e sustente a cena por 30 segundos sem rir.|Sedução nível mobiliário.|30|cantada
Conte seu pior mico tentando transar ou flertar, sem expor ninguém, e depois reencene só a sua reação.|A dignidade saiu mais cedo.|60|cena
Faça uma entrevista fictícia de namoro durante um minuto. A mesa faz três perguntas sobre ciúme, tesão ou compromisso; responda sem fugir das que aceitar.|Processo seletivo cruel.|60|entrevista
Monte uma bio de namoro brutalmente honesta, com três defeitos reais, uma qualidade e uma frase de abertura ridícula. Leia para a mesa.|A concorrência agradece.|45|bio
Faça um discurso de 45 segundos pedindo desculpa ao seu próprio ego por três foras que recebeu. Sem citar nomes.|A assessoria teve trabalho.|45|discurso
Improvise uma propaganda de 40 segundos para um curso fictício chamado Como Parar de Ser Trouxa por Tesão. Inclua três aulas e um slogan.|Vagas limitadas, infelizmente.|40|venda
Invente três cantadas de duplo sentido sem obscenidade gráfica. A mesa precisa rir de pelo menos uma.|O trocadilho é criminoso.|45|cantada
Faça um monólogo de 45 segundos sobre seu pior hábito amoroso e depois imite sua própria desculpa esfarrapada.|O réu e o advogado são você.|45|vozes
Confesse uma opinião sobre sexo que você acha que a galera discordaria e defenda com três argumentos, sem atacar ninguém.|Vai dar debate.|60|debate
Faça um stand-up de 45 segundos sobre os próprios fiascos de flerte. Precisa incluir três piadas suas.|A terapia ganhou concorrência.|45|standup
Diga três verdades sobre seus próprios hábitos íntimos que você tem coragem de admitir, sem detalhes gráficos nem identificar outras pessoas.|O sigilo da mesa é importante.|45|sinceridade
A mesa sugere três palavras ridículas. Invente uma cantada de duplo sentido usando as três, e apresente como se fosse num date fictício.|A falta de vergonha foi convocada.|30|cantada
Improvise uma cena de um date fictício em que você interpreta os dois lados e um deles solta uma red flag absurda. Dure 45 segundos.|A química foi pro caralho.|45|cena
Conte sua pior tentativa real de impressionar alguém e diga duas coisas que faria diferente hoje.|A versão atual tem atualização.|45|historia
Faça um discurso de venda de si mesmo como ficante: três vantagens, três desvantagens e uma cláusula absurda.|O contrato tem letras miúdas.|45|venda
A mesa escolhe um adjetivo. Faça três cantadas fictícias com esse adjetivo: uma cafona, uma engraçada e uma dramática.|Três chances de passar vergonha.|35|cantada
Faça um julgamento fictício de sua pior decisão por tesão. Interprete a acusação e a defesa por 45 segundos, sem citar envolvidos.|O processo vai longe.|45|defesa
Exponha um hábito seu de flerte que você considera vergonhoso e faça uma imitação exagerada dele por 30 segundos.|A evolução foi lenta.|45|imitacao
Tente sustentar por 45 segundos uma conversa de date fictício com uma almofada, como se ela estivesse te dando um fora.|A almofada tem critérios.|45|cena
Descreva seu tipo ideal usando somente metáforas de comida, sem dizer nenhuma característica literal. A mesa tenta entender.|A fome foi confundida.|40|palavras
Dê um discurso de conselho amoroso de um minuto que o seu eu antigo ignoraria. Cite três erros seus de verdade, sem nomes.|A consciência chegou tarde.|60|discurso
Faça uma batalha de cantadas ruins contra um voluntário, cada um inventa três. A mesa escolhe a pior; vale só ficção.|O perdedor da vergonha ganha.|60|duelo
Faça uma música de oito versos sobre um namoro imaginário que deu errado por causa de uma batata. Cante tudo sem ler.|O refrão merece terapia.|60|musica
Imite o seu próprio comportamento quando está a fim de alguém, com três cenas rápidas. A mesa precisa reconhecer as atitudes.|O personagem é você.|45|imitacao
Conte uma história de um fora que você aceitaria contar, em versão dramática e depois em versão de narrador esportivo.|A derrota teve replay.|60|narracao
Crie um anúncio de emprego para a vaga de seu próximo ficante fictício. Inclua quatro requisitos e dois motivos para ser demitido.|O RH do amor enlouqueceu.|40|venda
Escolha um objeto e declare amor a ele usando cinco frases diferentes de duplo sentido, sem rir por 35 segundos.|O objeto não pediu isso.|35|cantada
A mesa escolhe um cenário de date fictício. Invente três desculpas absurdas para sair dele e defenda a pior numa entrevista.|A fuga merece um prêmio.|45|entrevista
Faça a versão de um áudio de desculpas amoroso imaginário sem usar saudade, amor, desculpa, volta ou eu. Dure 40 segundos.|O vocabulário pediu socorro.|40|palavras
Explique seu pior defeito como ficante usando uma apresentação de vendas de um minuto. A mesa faz duas objeções.|Garantia não inclusa.|60|venda
Invente cinco regras absurdas de relacionamento para um casal fictício e defenda a mais ridícula por 30 segundos.|O contrato nunca seria assinado.|45|debate
Faça uma cena de comédia de 45 segundos sobre alguém que tenta parecer safado e fracassa. Interprete só personagens fictícios.|A sedução virou sitcom.|45|cena
Conte seu mico amoroso mais ridículo que você topar contar e faça um discurso de premiação para ele com três agradecimentos.|A vergonha virou troféu.|60|discurso
A mesa te dá três situações fictícias de flerte. Responda com a pior cantada possível em cada uma, sem repetir palavras principais.|A destruição da moral é artística.|45|cantada
Faça uma apresentação chamada Cinco Motivos Pra Não Me Dar Moral, com três defeitos verdadeiros e dois inventados; a mesa tenta adivinhar os falsos.|O marketing reverso veio forte.|60|mentira
Defenda sua pior red flag amorosa por 40 segundos como se fosse um advogado, mas encerre assumindo um erro verdadeiro.|A sentença veio pronta.|45|defesa
Faça uma narração estilo documentário da sua vida de flerte, imitando três espécies fictícias de animal. Tem 45 segundos.|O reino animal merece respeito.|45|narracao
Escolha uma música, improvise quatro versos de uma paródia original sobre tesão mal resolvido e cante para a mesa.|O feat foi cancelado.|45|musica
Faça um pitch de namoro fictício tentando conquistar uma cadeira sem usar elogios, e responda às duas objeções que a mesa inventar.|A cadeira não tá convencida.|45|entrevista
`);
for(const [age,arr] of [[0,generalChallenges],[18,adultChallenges]])replace(CHALLENGES,age,arr.map(x=>{const [t,c,s,k]=x.split('|');return[t,c,Number(s),k]}),'desafio');
// New challenge texts feed duels too, except tests requiring other volunteers or disclosure.
for(const age of [0,18]){
 const tasks=CHALLENGES.filter(q=>q.ageRating===age&&q.v73Authored&&!/voluntário|amigo que aceite|íntimos|real que você|real de|reais|confesse/i.test(q.text));
 replace(V5_BANKS.duel,age,tasks.map(q=>['Cada rival, na sua vez: '+q.text,'A mesa escolhe quem cumpriu melhor a prova.',q.seconds,q.v72Format]),'duelo');
}
const directAdult=/\b(?:transa(?:r|ou|ndo|s)?|sexo|sexual|tesão|orgasmo|broch[oa][unrt]?|cama|fantasia(?:s)?|íntim[oa]s?|safad[oa]s?)\b/i;
for(const bank of [QUESTIONS,CONFESSIONS,V5_BANKS.nofilter])for(const q of bank)if(q.ageRating===18&&q.v72Quality>0&&directAdult.test(rendered(q)))q.v73Strong=true;
globalThis.V73_AUDIT={written,adultQuestions:QUESTIONS.filter(q=>q.v73Authored&&q.ageRating===18).length,confessions:CONFESSIONS.filter(q=>q.v73Authored).length,nofilter:V5_BANKS.nofilter.filter(q=>q.v73Authored).length,challenges:CHALLENGES.filter(q=>q.v73Authored).length,duels:V5_BANKS.duel.filter(q=>q.v73Authored).length};
})();
