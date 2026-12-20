import json, pathlib, random, re, collections, io, contextlib, sys
with contextlib.redirect_stdout(sys.stderr):
 import content_v2
Q=content_v2.Q; C=content_v2.conf; D=content_v2.challenges; T=content_v2.trivia
fresh={}
def add(cat,raw):
 fresh[cat]=[tuple(x.split('|',1)) for x in raw.strip().splitlines() if x.strip()]
 assert all(len(x)==2 for x in fresh[cat])
add('Aquecimento', '''
falei "tô chegando" deitado na cama|O Google Maps da tua casa é foda.
abri a geladeira de novo sabendo que não tinha porra nenhuma|Vai que nasce um açaí.
desmarquei um rolê porque tava com preguiça de tomar banho|Higiene 1 x 0 resenha.
fingi que não vi alguém na rua pra não ter que conversar|Modo NPC ativado.
fui no banheiro só pra fugir de uma conversa insuportável|O vaso virou sala VIP.
meti um "kkkk" sem achar graça nenhuma|Atuação de milhões.
falei que ia dormir e passei três horas no TikTok|Boa noite pro caralho.
dei uma desculpa esfarrapada pra não emprestar dinheiro|O banco fechou cedo.
tentei pagar de inteligente e falei merda com confiança|Confiável, porém errado.
fiquei puto porque alguém comeu a comida que eu tava guardando|Isso é crime contra a humanidade.
dei aquela stalkeada e sabia coisa que não tinha como eu saber|O FBI perdeu um agente.
deletei uma mensagem e torci pra ninguém ter lido|A notificação foi mais rápida.
entrei no ônibus e só depois percebi que era o ônibus errado|Parabéns pelo turismo involuntário.
disse que era rapidinho e sumi por duas horas|O fuso horário é particular.
fiquei vendo o grupo pegar fogo sem responder nada|O verdadeiro camarote.
menti que tava sem bateria pra não responder|A bateria durava 99%.
falei "nem ligo" e fiquei pensando naquilo o dia inteiro|Ligou pra caralho.
fui procurar meu celular com a lanterna do próprio celular|O cérebro pediu demissão.
comprei uma merda achando que era promoção só pelo preço|O desconto era na inteligência.
falei mal de uma música e depois decorei o refrão|O hater virou fã-clube.
tomei uma decisão idiota por estar morrendo de fome|O estômago não tem diploma.
fiz cara de que entendi e fui pesquisar depois|O Google tem participação nos lucros.
mandei "cheguei" sem nem ter saído|O Uber do pensamento foi rápido.
fiquei feliz quando cancelaram um plano que eu aceitei|O melhor rolê é o cancelado.
fingi estar usando fone pra não dar papo|Bluetooth conectado à paz.
''')
add('Resenha', '''
fui no rolê só porque queria pegar uma pessoa específica|O ingresso era só um pedágio.
saí dizendo que ia pegar geral e voltei sem nem um selinho|O placar foi cruel.
fui embora do nada sem dar tchau pra ninguém|Sumiu igual salário.
perdi meus amigos na festa e fiz amizade com desconhecidos|Nova equipe contratada.
passei metade do rolê procurando um amigo desaparecido|O mais difícil era achar o filho da mãe.
fiquei na festa só porque tinha comida|A atração principal era o salgadinho.
cheguei no rolê e quis ir embora em cinco minutos|O check-in foi mais longo que a estadia.
dei ideia de um rolê e fui o primeiro a furar|O fundador abandonou a empresa.
fiz amizade com o segurança de uma festa|Networking de portaria.
inventei que conhecia o DJ pra tentar entrar|O DJ nem sabia teu CPF.
peguei ranço de alguém por escolher uma música merda|DJ investigado pelo grupo.
mandei um áudio do rolê e só dava pra ouvir barulho|Podcast patrocinado pela caixa de som.
entrei no karaokê achando que cantava bem e passei vergonha|O microfone pediu férias.
fui num aniversário sem saber direito de quem era|Parabéns pra você, seja lá quem for.
tentei organizar o grupo e todo mundo fez o contrário|A democracia virou caos.
perdi um amigo no mercado porque cada um tinha ido olhar uma coisa|Operação localização de idiota.
comi a última coisa da mesa e fingi que não fui eu|O principal suspeito tava mastigando.
cheguei tão atrasado que a resenha já tava acabando|Entrou nos créditos finais.
mandei uma foto horrorosa de alguém no grupo sem querer|O arquivo confidencial vazou.
fiquei mais tempo escolhendo o que pedir do que comendo|O cardápio virou TCC.
saí com uma roupa nada a ver com o lugar|O dress code foi um boato.
disse que ia voltar pro rolê e fui embora pra casa|O retorno era simbólico.
criei uma piada interna que o grupo ainda usa anos depois|O meme tem carteira assinada.
fui a única pessoa que não entendeu a fofoca do grupo|Chegou no episódio oito.
ri tanto de um amigo que comecei a chorar|A resenha quase deu tela azul.
''')
add('Vergonha Alheia', '''
curti uma foto de anos atrás stalkeando alguém|Parabéns, arqueólogo.
mandei print da conversa pra própria pessoa da conversa|O FBI demitiu no mesmo dia.
mandei uma indireta e a pessoa respondeu "pra quem?"|A bala voltou pro atirador.
chamei uma pessoa de amor sem querer|O corretor emocional falhou.
acenei pra alguém que tava acenando pra outra pessoa|A outra pessoa ganhou dois cumprimentos.
dei um tchau e as duas pessoas foram pro mesmo lado|Prorrogação constrangedora.
fui dar beijo no rosto e acertei o lugar errado|Coreografia desastrosa.
fiquei com uma comida presa no dente sem ninguém me avisar|Os amigos eram cúmplices.
meu estômago fez um barulho bem na hora em que todo mundo ficou quieto|A barriga pediu o microfone.
fui pesquisar uma pessoa e abri o perfil com ela do lado|O modo anônimo morreu.
andei com o zíper aberto sem perceber|Ventilação involuntária.
tentei disfarçar um tombo fingindo que era de propósito|Parkour de qualidade duvidosa.
esqueci que tava com o microfone aberto e soltei um palavrão|O áudio era um extra.
mandei um "te amo" e apaguei correndo|O print não aceita desculpa.
respondi uma mensagem no grupo errado e quis sumir|Mudança de endereço recomendada.
fingi que tava mexendo no celular depois de levar um vácuo ao vivo|O celular virou escudo.
troquei o nome de alguém bem na frente da pessoa|O RH da memória falhou.
fui contar uma fofoca e a pessoa envolvida apareceu do nada|A porta tinha sensor de merda.
fiz pose pra uma foto e era vídeo|O making of foi melhor.
me empolguei contando uma história e ninguém deu risada|O silêncio financiou o trauma.
tentei abrir a porta de um carro que não era o meu|A cara de pau era a única chave.
entrei no banheiro errado e saí fingindo naturalidade|A arquitetura te traiu.
tentei parecer gostoso numa foto e parecia que tava com dor|O charme foi pro hospital.
fui apresentar alguém e esqueci o nome|Cadastramento emergencial.
deixei cair alguma coisa e culpei outra pessoa no automático|O suspeito tava na mesma cena.
''')
add('Relacionamentos', '''
fiquei com ciúme de alguém que nem ficava comigo|Namoro imaginário, sofrimento real.
fui atrás de ex sabendo que ia me foder emocionalmente|A recaída veio com frete grátis.
disse que não queria nada sério e fiquei emocionado|O combinado saiu pela culatra.
stalkeei a pessoa nova que meu ex tava pegando|Pesquisa comparativa sem bolsa.
fiz ciúme de propósito e depois fiquei puto com a reação|O tiro voltou sem aviso.
mandei mensagem pro crush e apaguei antes de entregar|A coragem tinha prazo de validade.
tive ranço de alguém só porque meu crush gostava da pessoa|O triângulo era todo na tua cabeça.
tratei contatinho como namorado sem ter combinado nada|Contrato imaginário de exclusividade.
perdoei uma pessoa que meus amigos mandaram bloquear|O conselho perdeu de goleada.
peguei alguém pra tentar esquecer outra pessoa|A terapia não era essa.
fiquei com uma pessoa por carência e me arrependi|O coração comprou no impulso.
falei que tava solteiro e feliz e fiquei chorando por ficante|Publicidade enganosa.
fiquei esperando o story de alguém só pra responder|A emboscada era digital.
quase falei "eu te amo" depois de um único beijo|Já tava escolhendo nome do cachorro.
tomei ghosting e fiquei inventando desculpa pra pessoa|O defensor público do vácuo.
fiquei pensando na resposta perfeita depois que a discussão acabou|O argumento chegou de Sedex.
aumentei uma história pra parecer menos trouxa|Edição de diretor.
me apaixonei por alguém que não fazia nem o mínimo|O mínimo virou luxo.
fiquei com alguém e depois percebi que gostava mesmo do amigo dela|O cupido errou de destinatário.
senti ciúme de curtida no Instagram|A CLT do stalker tava em dia.
fingi que não tava interessado pra tentar chamar atenção|O marketing foi uma merda.
voltei a conversar com alguém que jurei bloquear|O desbloqueio foi automático.
fiquei vendo se a pessoa tava online e não me respondia|O plantão do WhatsApp é insalubre.
fiquei esperando a pessoa terminar um relacionamento|O banco de reservas tava lotado.
fui num date só pra não ficar sozinho|O encontro era uma carência com CPF.
''')
add('Confissões', '''
falei mal de alguém e depois virei amigo da pessoa|O personagem teve arco de redenção.
menti pros meus amigos pra escapar de uma cagada minha|Foi só uma pequena fraude social.
guardei fofoca que ia explodir um grupo inteiro|O cofre tava quente.
fiquei com inveja de um amigo e fingi felicidade|O sorriso era CLT.
me fiz de vítima sabendo que a culpa era minha|Atuação digna de novela das nove.
fiquei torcendo secretamente pra um casal terminar|O cupido adversário.
inventei que tava bem porque não queria ouvir conselho|O "tô suave" tava no limite.
deixei alguém de castigo no vácuo de propósito|A cadeia era o WhatsApp.
senti vontade de sumir de todos os grupos ao mesmo tempo|A paz solicitou demissão.
tive um segredo que até hoje não contei pra ninguém|O arquivo tá trancado.
menti sobre o motivo de ter acabado uma amizade|O relatório oficial não conta tudo.
fui a favor de uma decisão só pra não parecer chato|Democracia por preguiça.
fingi não lembrar de algo muito vergonhoso|Memória seletiva PRO.
dei conselho que nem eu seguia|Coach do próprio fracasso.
fiquei com vergonha do tipo de pessoa por quem gostava|O gosto contrariou o discurso.
já quis pedir desculpa e deixei o orgulho vencer|O ego tomou conta do caixa.
achei que ia ser julgado e inventei uma versão bonitinha|A realidade teve filtro.
culpei o destino por uma cagada que fiz sozinho|O universo entrou com recurso.
senti saudade de alguém que me fez mal|O coração não lê aviso.
já fiquei com raiva por meus amigos terem feito um plano sem mim|O grupo entrou na lista de suspeitos.
''')
add('Caos', '''
fui parar num rolê aleatório sem conhecer nem metade das pessoas|Missão secundária desbloqueada.
fiz uma aposta idiota só pra não amarelar|O ego apostou, você pagou.
comprei algo completamente desnecessário porque tava barato|Economizou dinheiro gastando dinheiro.
aceitei um convite sem perguntar onde era e me fodi|Localização surpresa.
dei ideia pra uma treta e depois virei mediador|O bombeiro causou o incêndio.
tentei consertar uma coisa e estraguei outra|O tutorial era patrocinado pelo caos.
me perdi numa cidade sem bateria no celular|Modo sobrevivência sem mapa.
fui resolver um problema e voltei com três|Promoção leve um, ganhe dois.
inventei um plano na hora e convenci geral a seguir|Liderança sem evidência.
pedi comida no endereço errado|O entregador fez turismo.
fiz um pix pra pessoa errada|A economia entrou em pânico.
marquei dois rolês no mesmo horário e dei migué num deles|O calendário montou uma quadrilha.
fiquei tentando abrir a porta errada por tempo demais|A fechadura tava inocente.
falei uma merda com tanta confiança que convenceram outra pessoa|Fake news artesanal.
tentei improvisar uma desculpa e ganhei um problema maior|A mentira fez hora extra.
perdi a chave e descobri que tava comigo o tempo todo|CSI do próprio bolso.
mandei mensagem pra pessoa errada e continuei por vergonha|O roteiro não permitia volta.
fui seguir um tutorial e fiz tudo de trás pra frente|O manual pediu demissão.
cheguei no rolê errado e fiquei um pouco mesmo assim|Networking de acidente.
falei "relaxa, eu sei o caminho" e me perdi|GPS de cria.
fiz algo só porque um amigo falou "duvido"|O duvido é o maior vilão.
comprei passagem pra data errada|O futuro te cobrou antecipado.
achei que tava gravando um vídeo e não gravei porra nenhuma|O Oscar foi pro botão.
fingi que não fui eu que derrubei uma coisa|O chão não tinha testemunha.
mudei tudo em cima da hora e depois reclamei da desorganização|O caos entrou no grupo.
''')
add('Proibidão +18', '''
fingi um orgasmo só pra acabar logo|A atuação foi mais memorável que a transa.
broxei porque comecei a pensar em outra coisa|O cérebro abriu uma aba na hora errada.
tive tesão em alguém que eu jurava odiar|O corpo tem opinião própria.
fiquei com duas pessoas do mesmo grupo de amigos|A reunião de condomínio vai ser tensa.
transeei com alguém e me arrependi no dia seguinte|O tesão tem amnésia.
fingi que tinha gostado de uma transa que foi uma merda|A crítica saiu só depois dos créditos.
traí a minha própria regra de não voltar com ex|O regulamento deu brecha.
fiquei com alguém com o nome igual ao de um ex|O coração fez reciclagem.
tive vontade de chamar um ex só pela química na cama|A recaída veio sem conversa.
dei em cima de alguém que meu amigo também queria pegar|O campeonato virou mata-mata.
tive um sonho sexual com alguém que eu jamais pegaria|O subconsciente não respeita curadoria.
mandei mensagem safada e fiquei esperando resposta com vergonha|O arrependimento chegou online.
mandei um nude consensual e fiquei analisando cada detalhe antes|O ensaio fotográfico teve direção de arte.
recebi um nude consensual e não sabia como responder|O teclado perdeu todas as palavras.
fiquei tão nervoso que o tesão sumiu na hora H|A ansiedade tocou a campainha.
descobri que alguém era péssimo de beijo e continuei mesmo assim|O benefício da dúvida trabalhou demais.
fui num date pensando só em transar e voltei apaixonado|O casual virou financiamento.
tive uma transa tão ruim que inventei uma desculpa pra ir embora|O despertador do arrependimento tocou.
falei que queria algo casual e depois cobrei atenção de namorado|O contrato tinha cláusula secreta.
já fiquei com alguém só porque tava carente pra caralho|A solidão tava no volante.
tive tesão por uma pessoa muito fora do meu tipo|O algoritmo do corpo mudou sozinho.
dei um beijo e perdi todo o tesão pela pessoa|O trailer prometia mais.
fiquei pensando em outra pessoa durante uma transa|O elenco mudou no meio da cena.
fiquei com alguém que já tinha pegado um amigo meu|A resenha compartilha o universo.
fingi que nem lembrava de uma ficada pra escapar de perguntas|Amnésia conveniente.
me arrependi de ter misturado sexo e sentimento|O barato saiu caro pro coração.
deixei um contatinho esperando porque tinha outro date|Agenda afetiva com dupla reserva.
tive vontade de pegar uma pessoa do grupo e nunca contei|O segredo anda nas reuniões.
recebi uma cantada tão safada que fiquei vermelho|O rosto entregou mais que o chat.
dei uma cantada descarada e tomei um fora na lata|O cupido tomou cartão vermelho.
tentei pagar de safado e falei uma merda sem sentido|Manual do charme em versão beta.
transeei no primeiro encontro|O roteiro pulou a introdução.
dei um gelo em alguém depois de transar porque não queria repetir|O episódio não foi renovado.
pensei em voltar com alguém só por saudade de transar|O coração não foi consultado.
descobri um fetiche próprio e fiquei com vergonha de admitir|O histórico é confidencial.
tive uma fantasia que nunca teria coragem de contar pros amigos|O arquivo tem senha.
me senti atraído por alguém comprometido e fiquei na minha|O bom senso ganhou uma rodada.
fiquei com alguém só por curiosidade|Pesquisa de campo concluída.
tive uma ficada tão ruim que contei pros amigos sem citar nomes|O grupo virou tribunal.
achei uma pessoa gostosa demais e perdi completamente o jeito de falar|A oratória ficou sem sinal.
tive vontade de beijar alguém enquanto tava dando conselho amoroso pra ela|O consultor tinha conflito de interesses.
tentei flertar com alguém e descobri que era tudo simpatia|O tradutor do cupido tava com defeito.
fiquei sem graça porque alguém elogiou meu corpo|O rosto ligou o modo tomate.
tive tesão por alguém só por causa da voz|A qualidade do áudio era absurda.
fiquei com alguém escondido porque sabia que ia dar fofoca|O sigilo tinha prazo de validade.
fingi estar desapegado depois de uma noite incrível|O Oscar ficou em casa.
quis transar mas perdi a vontade depois de conversar com a pessoa|O papo matou o clima.
já ri no meio de uma transa por uma coisa idiota|O romance virou stand-up.
fui pego olhando alguém que eu achava gostoso|O olho foi mais sincero que a boca.
tentei ser sexy e fiz uma pose horrorosa|A propaganda enganou o produto.
fiquei com vergonha de falar o que eu queria na cama|A pauta ficou no rascunho.
percebi que gostava mais da conversa do que da transa|O papo carregou a partida.
tive uma química sexual absurda com uma pessoa sem compatibilidade nenhuma|O coração e o corpo não fizeram reunião.
fiquei com alguém sabendo que meus amigos iam me zoar pra caralho|A ficada vinha com comentários de brinde.
senti tesão por alguém que antes achava insuportável|O ranço mudou de lado.
fiquei com uma pessoa e queria pegar outra do mesmo rolê|A programação tinha atrações paralelas.
fiquei nervoso de falar sobre camisinha num encontro|A conversa importante venceu a vergonha.
passei vergonha tentando mandar uma mensagem quente|O teclado pediu misericórdia.
dei um fora em alguém e depois fui atrás da pessoa|O retorno foi patrocinado pela carência.
tive tesão em uma troca de mensagens completamente inocente|O subtexto tava fora de controle.
fiquei com dois amigos em épocas diferentes e nunca contei|O universo de personagens é compartilhado.
já fiquei com ranço de alguém porque a transa foi ruim|O review foi de uma estrela.
me arrependi de ter dado atenção a um contatinho enrolado|O investimento virou prejuízo.
tentei me convencer de que não tava apaixonado por um ficante|A negação pediu renovação.
fiquei com uma pessoa por causa de uma aposta boba e me arrependi|O prêmio era uma vergonha.
quis terminar uma relação mas sentia falta da intimidade|O coração e o tesão puxavam de lados opostos.
tive um crush que me fazia imaginar coisas que eu nunca diria em voz alta|A versão sem censura ficou em casa.
achei que ia rolar sexo e no fim fiquei só de conchinha|O carinho roubou o papel principal.
já mudei de ideia na hora H e falei que precisava parar|E ainda bem que teu limite foi respeitado.
fiquei com alguém por quem tinha um crush desde a época da escola, já adulto|O reencontro desbloqueou uma memória.
dei um selinho e logo depois fiquei me perguntando que porra eu tava fazendo|O arrependimento tinha sinal 5G.
fui pra casa de alguém pensando que era só amizade e rolou química|O roteiro mudou sem autorização.
tive uma conversa de sexting consensual e fiquei rindo sozinho depois|O celular virou comédia romântica.
já fiquei completamente sem tesão por uma atitude babaca|O charme foi cancelado por justa causa.
já fingi que tava dormindo pra não conversar com um ficante|O ronco era atuação.
descobri que o meu tipo de pessoa era exatamente o que eu criticava|A língua pagou imposto.
fiquei com tanta vergonha depois de uma transa que não sabia nem puxar assunto|O silêncio entrou no elenco.
tive um contatinho que só aparecia quando tava carente|Plantão afetivo não remunerado.
tive um crush tão absurdo que nem eu conseguia explicar|O coração quer o que quer e foda-se.
fiquei com alguém e saí de casa com a roupa do dia anterior|O look ganhou segunda temporada.
tentei impressionar alguém falando de sexo e acabei passando vergonha|Especialista sem certificação.
já me apeguei mais ao sexo do que à pessoa|O resto da relação tava no modo demonstração.
me surpreendi com a química de um beijo que nem tava esperando|O trailer saiu sem anúncio.
pensei em um contatinho numa hora completamente inapropriada|A libido não aceita calendário.
contei pros meus amigos de um date e omiti a parte mais vergonhosa|O filme teve censura seletiva.
passei vontade de pegar alguém numa festa e descobri depois que era recíproco|Dois trouxas pelo preço de um.
já fiquei com alguém e depois percebi que só queria provar alguma coisa pra mim mesmo|O ego pagou o ingresso.
tive tesão por uma característica que eu nem sabia que gostava|Nova DLC de preferências.
já quis sumir depois de mandar uma indireta sexual muito óbvia|Mudança de identidade em análise.
já fiquei com alguém que era muito mais ousado por mensagem do que pessoalmente|A versão web tinha mais recurso.
já inventei que ia dormir só pra evitar um encontro em cima da hora|A cama ganhou do contatinho.
fiquei com vergonha de admitir que tinha gostado muito de uma ficada|O orgulho quis manter o sigilo.
já fui num date com expectativa de merda e me surpreendi pra caralho|O trailer era enganoso.
já me senti atraído por alguém que parecia não fazer ideia de como flertar|O charme era involuntário.
já fiquei com alguém e a pessoa ficou falando do ex depois|O personagem antigo pediu participação.
tive um momento íntimo interrompido pelo celular tocando|A operadora foi terceira roda.
já fiquei tentando lembrar se tinha contado uma história de sexo pra pessoa errada|O arquivo vazou sem rastreamento.
já tive um crush em alguém que eu zoava com meus amigos|O hater fez assinatura premium.
já preferi ficar conversando a transar mesmo estando a fim da pessoa|O papo deu um baile no roteiro.
já tive uma ficada que rendeu mais assunto no grupo do que na vida real|O spin-off foi maior que a série.
já fui tão emocionado depois de um beijo que inventei todo um futuro|O financiamento nem tinha sido aprovado.
''')
# Add hand-written questions distributed through categories; IDs retained for session compatibility.
# Prioritize direct lines in the first cycles; edited variants remain for later long games.
for cat,rows in fresh.items():
 choices=[q for q in Q if q['category']==cat]
 for i,q in enumerate(choices):
  q['stem']=f'{cat}-{i//10}'
  q['fresh']=False
  if i<len(rows):
   t,j=rows[i]; q.update(text='Eu nunca '+t+'.',comment=j,fresh=True,stem='direta-'+q['id'])
# Make all remaining authored combinations less repetitive and curtail unnatural "AI jokes."
for q in Q:
 if q['fresh']:continue
 q['text']=q['text'].replace('durante uma fase em que','na época que').replace('por uma pessoa que','por alguém que').replace('numa ocasião em que','numa hora que').replace('enquanto','enquanto').replace('me senti atraído','tive uma atração').replace('quando estava com muita pressa','na maior pressa').replace('num encontro de amigos que não via fazia tempo','num reencontro de amigos').replace('num encontro com alguém que eu admirava','perto do meu crush').replace('num momento em que eu estava feliz sozinho','quando eu tava bem solteiro').replace('quando eu estava especialmente carente','numa fase de carência').replace('numa noite que começou completamente diferente','num rolê que saiu do controle').replace('com alguém que me surpreendeu','com alguém que eu nem esperava pegar').replace('fiquei excitado','fiquei com tesão').replace('conversando bastante','mó papo').replace('tava com um','tava com um')
 # Replace spreadsheet-like punchlines with brief human reactions, using context only when natural.
 j=q['comment'].split(';')[0].split(' — ')[0]
 j=re.sub(r'^(Puta merda\. |Caralho, que papelão\. |Aí é foda\. |Que vacilo do caralho\. |A resenha não perdoa\. |A vergonha veio com CPF\. |Foi de base\. |Deu ruim pra cacete\. |Que desgraça de roteiro\. |O bom senso foi de férias\. )','',j)
 q['comment']=j+'.' if not j.endswith('.') else j
 # Shorter commentary; prioritize original jokes for fresh questions. 
# Dedup text if direct questions collide with remaining combinations, retaining curated originals.
seen=set()
for q in sorted(Q,key=lambda q:not q['fresh']):
 t=q['text']
 if t in seen:
  q['text']=t.rstrip('.')+' e fiquei pensando nisso depois.'
 seen.add(q['text'])
assert len(seen)==2500
# Direct confession and challenge prompts for first rounds, no forced disclosure or physical contact.
cf_general=[
('Conta a maior cagada que tu já fez e até hoje tenta esconder.','Assume sem jogar a culpa no universo.'),
('Qual foi o maior papel de trouxa que tu já fez por uma pessoa?','Pode mandar o currículo de trouxa.'),
('Conta uma história em que tu bancou o fodão e se fodeu.','A autoestima tava sem seguro.'),
('Qual mentira tu já contou que ficou grande demais?','O roteiro ganhou temporada própria.'),
('Qual amigo fictício seria o pior cúmplice de uma cagada?','Não entrega nenhum CPF.'),
('Conta a pior desculpa que tu já usou pra fugir de alguém.','O departamento de migué quer te contratar.'),
('Qual foi o maior mico que tu já pagou no rolê?','O grupo promete não esquecer.'),
('Conta uma vez que tu ficou puto por uma besteira.','O orgulho era o problema.'),
('Qual foi a coisa mais idiota que tu fez pra impressionar alguém?','Marketing sem retorno.'),
('Qual foi a maior fofoca sobre ti que te fez pensar: puta merda?','A versão oficial é bem-vinda.'),
('Conta um vacilo teu que hoje dá risada.','Pode zoar o próprio passado.'),
('Qual foi teu pior fora, sem mencionar a pessoa?','O coração tem cicatrizes e piadas.'),
('Conta a vez que tu tomou uma decisão por carência.','A carência não tem diploma.'),
('Qual foi a treta mais completamente idiota que tu arranjou?','O motivo não precisa fazer sentido.'),
('Qual foi o pior migué que já te deram e tu acreditou?','A confiança tava vencida.'),
('Conta uma coisa que tu jurava que nunca faria e fez.','A língua pagou a conta.'),
('Qual foi teu maior momento de emocionado?','Já tava escolhendo as cortinas?'),
('Qual foi a piada interna mais ridícula que já virou tradição?','O meme ganhou residência fixa.'),
('Conta uma história em que o plano deu merda do início ao fim.','Plano B? Nem o A funcionou.'),
('Qual foi a maior vergonha que tu já passou tentando ser engraçado?','O silêncio foi a punchline.')]
cf_adult=[
('Qual foi a coisa mais brochante que já aconteceu num momento íntimo?','O clima morreu sem aviso.'),
('Conta a transa mais engraçada que tu consegue contar, sem detalhes que exponham ninguém.','O romance virou stand-up.'),
('Qual foi a maior vergonha que tu já passou tentando ser sexy?','O charme sofreu acidente de percurso.'),
('Qual foi a maior cagada que tu já fez com um ficante?','O contatinho pediu demissão.'),
('Qual foi a cantada mais safada que já te mandaram e tu realmente curtiu?','Vergonha ou sucesso?'),
('Conta a recaída com ex que hoje tu chama de burrice.','O passado não pagou aluguel.'),
('Qual foi a coisa mais estranha que já te deu tesão?','O gosto é teu e foda-se.'),
('Qual foi a situação em que tu quis fugir de um date?','A saída de emergência era mental.'),
('Já fingiu gostar de uma ficada que foi horrorosa? Conta sem citar nomes.','Duas estrelas pela atuação.'),
('Qual foi a indireta sexual mais óbvia que tu já deixou passar?','O sinal tava piscando em vermelho.'),
('Qual foi a mensagem quente que tu mais se arrependeu de mandar?','O print vive mais que a mensagem.'),
('Qual foi o tipo de pessoa que fez tu questionar teu próprio gosto?','Preferências com atualização automática.'),
('Qual foi a pior ideia que tu teve por estar com tesão?','A libido não é consultora financeira.'),
('Conta uma ocasião em que teu lado desapegado foi de base.','O contatinho virou pauta de terapia.'),
('Qual foi o elogio mais atrevido que te deixou sem resposta?','O teclado travou.'),
('Qual foi o date em que tu achou que ia transar e não rolou porra nenhuma?','O plot twist foi conversar.'),
('Qual foi a atração mais inesperada que tu já teve?','O algoritmo do corpo te traiu.'),
('Conta uma fantasia ou preferência que te surpreendeu, só se tiver vontade.','O arquivo é confidencial.'),
('Qual foi a vez que um beijo acabou totalmente com o tesão?','O trailer não entregou o filme.'),
('Qual foi o contatinho que te fez sentir um completo idiota?','O RH da carência queria conversar.'),
('Tu já confundiu tesão com amor? Conta o que aconteceu.','A emoção vendeu gato por lebre.'),
('Qual foi a pessoa mais improvável que tu teve vontade de pegar, sem identificar ninguém?','O crush não seguia o padrão.'),
('Conta uma vez que tentou flertar e se fodeu bonito.','O cupido ficou devendo.'),
('Qual foi a pior desculpa que tu inventou pra sair de um encontro?','A emergência não constava na agenda.'),
('Qual foi o momento em que tu se arrependeu de misturar sexo e sentimento?','O combinado era outro.'),
('Já teve vontade de voltar com ex só pela atração? Conta sem citar nomes.','A lembrança filtrou os defeitos.'),
('Conta a vez em que recebeu uma cantada tão descarada que ficou sem reação.','O rosto entregou o segredo.'),
('Qual foi a maior vergonha que tu já teve mandando um flerte digital?','O celular merecia férias.'),
('Qual coisa numa pessoa corta teu tesão na hora?','A regra é tua.'),
('Conta uma situação em que tu fez papel de emocionado depois de uma ficada.','O casamento tava só no teu roteiro.')]
for flag,rs in [(0,cf_general),(18,cf_adult)]:
 subset=[x for x in C if x['ageRating']==flag]
 for i,q in enumerate(subset):
  q['fresh']=i<len(rs); q['stem']=f'c{flag}-{i//10}'
  if i<len(rs):q.update(text=rs[i][0],comment=rs[i][1],stem=q['id'])
  else:
   q['text']=q['text'].split(' — ')[0].replace('você','tu').replace('que você','que tu').replace('uma ocasião','uma vez').rstrip('?.')+'?'
   # keep distinct natural variants, rather than formal instructions in every title
   suffix=[' Conta do teu jeito.',' A parte engraçada vale.',' Sem falar nomes.',' Pode contar só o começo.',' Sem expor a conversa de ninguém.',' Começa pelo pior momento.',' Conta como tu reagiu.',' Fala o plot twist.',' Qual foi a parte mais absurda?',' Conta por que tu lembra até hoje.'][i%10]
   q['text']+=suffix
   q['comment']=['E essa porra aconteceu mesmo?','A resenha quer ouvir.','Vai sem nome, mas vai com história.','Aí tem história, hein.','Puta merda, lá vem o plot twist.'][i%5]
# Replace several boring challenge prompts with playful performance, no forced contact or exposure.
d_general=[
('Inventa uma cantada horrível pra uma cadeira.','Se a cadeira recusar, é complicado.'),
('Vende teu celular como se fosse a maior invenção do século.','O comercial não pode ter garantia.'),
('Faz um discurso de presidente anunciando que acabou a coxinha.','Crise nacional.'),
('Narra teu último vacilo como se fosse final de Copa.','OLHA A CAGADA!'),
('Inventa um rap de duas linhas sobre ser trouxa.','O beat tá na tua cabeça.'),
('Faz a voz de um GPS puto explicando como tu se perdeu.','Recalculando essa merda.'),
('Dá uma entrevista como se fosse famoso por dormir até tarde.','O prêmio é um despertador.'),
('Finge que é advogado defendendo alguém que furou o rolê.','Meritíssimo, o sofá era confortável.'),
('Faz a pior propaganda de um produto inútil.','O marketing tá no limite.'),
('Imita um vilão de filme que perdeu por esquecer a senha.','O plano maligno era 123456.'),
('Cria uma tese científica defendendo comer pizza fria.','A banca tá com fome.'),
('Cria um apelido ridículo pra ti mesmo e explica a origem.','Autocrítica liberada.'),
('Inventa um bordão de boteco em cinco segundos.','Vale palavrão.'),
('Faz uma previsão absurda do teu futuro como se fosse vidente.','A bola de cristal tá sem sinal.'),
('Faz uma declaração de amor pro último pedaço de pizza.','O verdadeiro romance.'),
('Diz três argumentos convincentes pra justificar ser atrasado.','O tribunal não acredita.'),
('Cria uma manchete de jornal sobre o maior vacilo que tu já deu.','Notícia urgente: deu merda.'),
('Fala como um narrador de documentário descrevendo teu próprio jeito de andar.','Espécie rara avistada.'),
('Faz uma dublagem imaginária de alguém tentando sair de uma conversa chata.','O banheiro é a rota de fuga.'),
('Manda uma piada ruim sem dar risada da própria piada.','A plateia aceita o desafio.')]
d_adult=[
('Manda a cantada mais safada e ridícula que tu conseguir, pra uma pessoa fictícia.','O cupido pediu demissão.'),
('Inventa um áudio fictício de contatinho tentando voltar depois de sumir.','O papinho vem com defeito.'),
('Faz um perfil de namoro imaginário usando só três frases sinceras e ousadas.','Match ou denúncia de migué?'),
('Dá o pior conselho possível pra um emocionado fictício, em tom de piada.','Não vale seguir essa merda depois.'),
('Inventa uma desculpa pra fugir de um date que broxou completamente.','O compromisso urgente é contigo.'),
('Cria um nome absurdo pra um filme que conta teu pior encontro.','Classificação indicativa: vergonha.'),
('Finge que tá narrando um beijo fictício que deu errado como se fosse futebol.','Perdeu o gol na cara.'),
('Faz uma declaração de amor dramática pro teu contatinho imaginário.','O casual perdeu o contrato.'),
('Diz três coisas que te atraem sem apontar ninguém do grupo.','O gosto é teu e foda-se.'),
('Faz um anúncio de vaga de contatinho fictício com requisitos absurdos.','Benefícios: paz ou terapia.'),
('Cria uma cantada atrevida usando uma comparação com comida.','A vigilância sanitária tá de olho.'),
('Inventa uma resposta sarcástica pra um ex fictício que reapareceu.','O passado tá pedindo Wi-Fi.'),
('Diz qual frase seria a pior coisa pra ouvir num date.','O tesão saiu pela porta dos fundos.'),
('Cria uma indireta safada que também funcione como piada, sem nomear ninguém.','O duplo sentido entrou em campo.'),
('Faz uma cena de alguém pagando de gostoso e quebrando a cara.','O charme tinha prazo de validade.'),
('Inventa o nome de uma música sobre cair na recaída.','A playlist da trouxice cresceu.'),
('Descreve o pior perfil fictício de aplicativo de namoro em três frases.','O botão de recusar tá brilhando.'),
('Faz um discurso dramático de despedida de um beijo ruim.','O coração merece uma pausa.'),
('Cria um slogan de propaganda pro teu tipo de pessoa.','A campanha não tem garantia.'),
('Diz uma bandeira vermelha que faria teu tesão sumir na hora.','Respeitar limite é o básico.')]
for flag,rs in [(0,d_general),(18,d_adult)]:
 subset=[x for x in D if x['ageRating']==flag]
 for i,q in enumerate(subset):
  q['fresh']=i<len(rs);q['stem']=f'd{flag}-{i//10}'
  if i<len(rs):q.update(text=rs[i][0],comment=rs[i][1],stem=q['id'])
  else:
   q['text']=q['text'].replace('Invente','Inventa').replace('Faça','Faz').replace('Fale','Fala').replace('Diga','Diz').replace('Descreva','Descreve').replace('Crie','Cria').replace('Conte','Conta').replace('Narre','Narra').replace('Venda','Vende').replace('Imite','Imita').replace('Finja','Finge').replace('usando um trocadilho','com um trocadilho').replace('em até 30 segundos','sem enrolar').replace('em uma frase','numa frase').replace('como se fosse uma','como se fosse uma')
   q['comment']=['Vai, artista.','Faz a resenha valer.','Manda essa porra sem medo.','A plateia é exigente.','O mico é voluntário.'][i%5]
# Some new direct prompts may overlap; ensure all final texts unique and counts kept.
for bank in [C,D]:
 used=set()
 for q in sorted(bank,key=lambda q:not q['fresh']):
  if q['text'] in used:q['text']+=' Faz do teu jeito, sem repetir.'
  if q['text'] in used:q['text']+=' Pode improvisar.'
  assert q['text'] not in used,q['text']
  used.add(q['text'])
assert len({q['text'] for q in Q})==2500 and len(Q)==2500
assert len(C)==len(D)==len(T)==500
pathlib.Path('dist/data.js').write_text('\n'.join('const '+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';' for k,v in [('QUESTIONS',Q),('CONFESSIONS',C),('CHALLENGES',D),('TRIVIA',T)]),encoding='utf8')
print('Direct editorial:',sum(q['fresh'] for q in Q),sum(q['fresh'] for q in C),sum(q['fresh'] for q in D))
