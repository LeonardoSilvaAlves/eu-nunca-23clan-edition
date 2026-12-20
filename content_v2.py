import json, re, random, collections, pathlib, sys
from contextlib import redirect_stdout
with redirect_stdout(sys.stderr):
 import content
Q=content.questions
# Each adult subcategory has ten newly authored prompts, paired with ten contexts.
adult=[
('Flertes e ficantes',"""
fiquei com alguém só pelo tesão do momento
peguei uma pessoa e me arrependi pra caralho
dei em cima de alguém que meu amigo também queria pegar
tive vontade de pegar dois ficantes no mesmo rolê
fiquei com alguém por pura carência e depois sumiu o interesse
beijei alguém e pensei que queria muito mais que um beijo
fingi que não queria pegar uma pessoa pra fazer charme
tive um crush proibido dentro do grupo
dei um fora e depois fiquei querendo aquela pessoa
fiquei com alguém sabendo que ia dar uma treta fodida
"""),
('Intimidade consensual',"""
perdi completamente o tesão numa hora íntima
fiquei excitado com um elogio aparentemente inocente
quis transar e acabei desistindo na última hora
tive vergonha de falar o que me dava tesão
fiquei com vontade de transar de novo logo depois de me despedir
broxei por nervosismo numa situação íntima
ri pra caralho no meio de um clima sexual
fingi que estava menos a fim do que realmente estava
tive uma conversa sincera sobre o que não gostei no sexo
descobri que a química na cama era bem diferente da química no papo
"""),
('Relacionamentos casuais',"""
transava com alguém que dizia ser só amigo
fiquei com um contatinho só por conveniência
tive recaída com alguém que prometi bloquear
me fodi emocionalmente num lance que era pra ser só sexo
quis manter um contatinho em segredo
dei um gelo depois de ficar com alguém porque não queria repetir
senti ciúmes de um ficante que nem tinha compromisso comigo
fingi desapego depois de uma noite incrível
tive vontade de voltar pra alguém só por causa da química sexual
saí com alguém mesmo sabendo que era cilada
"""),
('Experiências amorosas',"""
comparei mentalmente a química com duas pessoas
fiquei apaixonado depois de uma transa
tive um beijo tão ruim que perdi a vontade de continuar
fiquei pensando numa pessoa por causa de um sonho quente
me arrependi de ter misturado sexo e sentimento
tive tesão por uma pessoa que eu jurava achar insuportável
quis voltar com um ex só porque sentia falta da intimidade
recebi um elogio sexual que nunca esqueci
fiz planos românticos pra caralho e depois tomei um fora
percebi que estava usando um romance pra esquecer outro
"""),
('Encontros adultos',"""
fui num date querendo só sexo e saí querendo romance
fiquei com alguém e já sabia que não ia rolar de novo
cancelei um date porque perdi o tesão na conversa
me arrumei pra caralho pra um encontro que foi uma merda
tive um date tão bom que esqueci do horário
inventei uma desculpa pra fugir de um date sem química
tive um encontro em que a atração acabou quando a pessoa abriu a boca
achei que ia transar e no fim só fiquei conversando
recebi uma proposta de encontro que me deixou sem reação
saí com alguém por curiosidade e descobri uma química absurda
"""),
('Preferências e fantasias',"""
tive uma fantasia sexual com alguém que jamais contaria
tive tesão por um detalhe muito específico e inesperado
fiquei com vergonha de admitir uma preferência na cama
imaginei uma noite quente com uma pessoa completamente improvável
descobri um fetiche que me pegou de surpresa
tive uma fantasia que preferi manter só na imaginação
conversei sobre fantasias e descobri que pensávamos diferente
fiquei excitado com uma conversa que nem tinha intenção de flertar
percebi que atitude me dava muito mais tesão que aparência
me surpreendi com uma coisa que me fez perder todo o tesão
"""),
('Situações íntimas engraçadas',"""
soltei uma risada fodida quando tentava ser sexy
falei uma merda na hora de flertar e quis sumir
fiquei sem graça depois de tentar fazer uma pose sexy
tive um imprevisto tão absurdo que acabou com o clima
fiquei com vergonha de uma frase que disse na intimidade
tive um momento íntimo interrompido por um barulho ridículo
tentei fazer charme e passei uma vergonha do caralho
fiquei nervoso pra cacete quando o clima esquentou
dei um beijo tão desajeitado que tive vontade de rir
passei vergonha tentando parecer irresistível
"""),
('Mensagens picantes',"""
mandei uma mensagem safada e me arrependi assim que apertei enviar
apaguei um flerte porque achei que tinha passado do ponto
recebi uma mensagem picante e fiquei vermelho pra caralho
fiquei esperando uma resposta depois de mandar uma indireta sexual
tive uma conversa de sexting consensual que me deixou sem graça depois
mandei um elogio ousado e tomei um vácuo de merda
pensei em mandar uma mensagem quente e perdi a coragem
comecei uma conversa com segundas intenções e fui descoberto
recebi uma cantada tão descarada que fiquei sem reação
mandei uma mensagem picante pro destinatário errado
"""),
('Segredos amorosos',"""
guardei em segredo que tinha ficado com alguém do grupo
tive tesão por alguém que meus amigos nem imaginavam
escondi uma recaída com um ex
menti sobre estar desapegado de um contatinho
tive vontade de pegar alguém que eu disse que não pegaria nem fodendo
fiquei sabendo que duas pessoas queriam o mesmo ficante
fingi não lembrar de um beijo que lembrava muito bem
quis saber se alguém ainda sentia tesão por mim
tive uma atração por alguém que me deixava puto
fiquei pensando se valia a pena contar uma história sexual pros amigos
"""),
('Constrangimentos adultos',"""
tomei um fora depois de uma cantada muito ousada
dei em cima de alguém e descobri que tinha interpretado tudo errado
tentei parecer experiente e falei uma besteira do caralho
fiquei vermelho depois de ouvir uma indireta safada
fiquei sem reação quando alguém sugeriu um lance casual
confundi um flerte com uma conversa comum e perdi a chance
falei de um ex num date em que o clima estava quente
esqueci o nome de alguém que tinha acabado de pegar
fui pego olhando pra uma pessoa que achava gostosa
tentei esconder o nervosismo e fiz o maior papel de trouxa
""")]
adult_context=['num rolê','num encontro a dois','depois de conversar bastante','numa fase em que eu estava solteiro','com alguém que conheci pela internet','numa viagem','depois de reencontrar alguém','numa noite que começou completamente diferente','quando eu estava especialmente carente','com alguém que me surpreendeu']
# contexts are rotated by subcategory, not graphic, no third-party identity disclosed
idx=1500
adults=[q for q in Q if q['category']=='Proibidão +18']
for j,(theme,raw) in enumerate(adult):
 bases=[x.strip() for x in raw.strip().splitlines()]
 assert len(bases)==10
 for i,base in enumerate(bases):
  for k,ctx in enumerate(adult_context):
   q=adults[j*100+i*10+k]
   q['text']='Eu nunca '+base+' '+ctx+'.'
   q['comment']=['O tesão não leu o manual de consequências','A dignidade foi buscar um cigarro','Caralho, o roteiro mudou de gênero','O contatinho desbloqueou uma nova temporada','A consciência pediu um minuto de silêncio','O coração e a libido não fizeram reunião','Puta merda, a coragem veio sem manual','O cupido trabalhou com orçamento duvidoso','A autoestima abriu um chamado urgente','A resenha virou cinema proibido'][i]+' — '+['foi o rolê que falou','sem câmera de bastidor','o papo entregou tudo','solteirice em modo freestyle','do chat pro caos','o turismo ganhou história','reprise não autorizada','o plano foi pro caralho','carência assinou o contrato','plot twist de respeito'][k]+'.'
   # avoid exact comment duplication across groups
   q['comment']+= ['',' O flerte foi longe.',' O clima não colaborou.',' O casual ficou complicado.',' O coração sentiu.',' Date com roteiro próprio.',' Preferência em revisão.',' Terapia de vergonha alheia.',' O print não perdoa.',' O sigilo era frágil.'][j]
# new high-energy "Aquecimento" and slang across the remaining categories
warm=[
'falei que estava chegando quando nem tinha saído de casa','fingi estar ocupado pra não encarar uma pessoa chata','menti na cara dura pra fugir de um compromisso','dei uma resposta atravessada e me arrependi pra caralho','fiquei puto com uma besteira e fiz drama','fui trouxa e acreditei numa desculpa muito merda','falei mal de alguém e a pessoa apareceu','me fiz de inocente sabendo que a culpa era minha','fui pego olhando uma conversa alheia sem querer','contei uma mentira e esqueci qual era a versão','dei um vacilo tão grande que quis desaparecer','tentei sair de uma situação de fininho e me fodi','perdi a paciência com alguém por um motivo ridículo','fingi que tava de boa quando tava morrendo de ciúme','deixei alguém no vácuo de propósito','passei vergonha tentando pagar de fodão','me arrependi de uma mensagem que mandei no impulso','falei uma merda num momento completamente errado','fiz uma promessa sabendo que ia amarelar','inventei uma desculpa de última hora e fui desmascarado']
contexts=['num grupo de amigos','no trabalho','na faculdade','numa conversa de família','durante uma viagem','depois de um dia péssimo','num rolê','numa chamada de vídeo','num momento de pressa','com alguém que eu queria impressionar']
for i,q in enumerate([q for q in Q if q['category']=='Aquecimento']):
 q['text']='Eu nunca '+warm[i//10]+' '+contexts[i%10]+'.'
 q['intensity']=2
for i,q in enumerate(Q):
 if q['category']!='Proibidão +18':
  phrase=['Puta merda. ','Caralho, que papelão. ','Aí é foda. ','Que vacilo do caralho. ','A resenha não perdoa. ','A vergonha veio com CPF. ','Foi de base. ','Deu ruim pra cacete. ','Que desgraça de roteiro. ','O bom senso foi de férias. '][i%10]
  q['comment']=phrase+q['comment']
  if q['category']!='Aquecimento' and i%4==0:q['text']=q['text'].replace('muito ','pra caralho ').replace('completamente ','pra cacete ').replace('boba','merda').replace('bobo','merda')
# event banks: 50 distinct base prompts x 10 scenario lenses.
conf_normal=[
'Conte a maior mentira que você inventou para escapar de uma situação','Qual foi o pior vacilo que você deu com um amigo','Qual foi a maior vergonha que você passou tentando parecer fodão','Conte uma fofoca sobre você que te pegou de surpresa, sem expor ninguém','Qual foi a decisão mais merda que você tomou por impulso','Conte sobre uma ocasião em que sua autoestima foi parar no chão','Qual foi a desculpa mais esfarrapada que você já inventou','Conte sobre um fora que te fez repensar a vida','Qual foi a maior treta em que você entrou sem querer','Conte uma história em que você se sentiu um completo trouxa','Qual foi a pior mensagem que mandou no calor da raiva','Conte sobre algo que você jurou nunca fazer e acabou fazendo','Qual foi a ocasião em que você ficou puto consigo mesmo','Conte uma situação em que uma amizade quase virou briga','Qual foi a maior gafe que você cometeu diante de outras pessoas','Conte a vergonha mais absurda que deu pra esconder','Qual foi a sua opinião mais polêmica que mudou com o tempo','Conte um momento em que você teve que engolir o próprio orgulho','Qual foi a sua pior ideia que parecia genial na hora','Conte uma situação em que você percebeu que tinha sido passado pra trás']
conf_adult=[
'Conte sobre um crush que você nunca admitiu ter','Qual foi o momento em que você perdeu todo o tesão por uma pessoa','Conte sobre uma vez que você tomou um fora depois de mandar uma cantada safada','Qual foi o maior vacilo que você deu com um ficante','Conte uma história em que o sexo e o sentimento viraram uma confusão do caralho','Qual foi a sua recaída amorosa mais questionável','Conte sobre uma vez que você se apaixonou por um lance casual','Qual foi a maior vergonha que passou ao tentar ser sexy','Conte sobre uma mensagem safada que você se arrependeu de mandar','Qual foi o pior date que você já teve','Conte uma vez em que a química na cama não correspondeu à expectativa','Qual foi um fetiche ou preferência que te surpreendeu, se quiser compartilhar','Conte sobre um beijo que você preferia esquecer','Qual foi a atração mais improvável que você já sentiu','Conte sobre um contatinho que deu um trabalho do caralho','Qual foi o elogio mais ousado que você já recebeu','Conte sobre um momento íntimo que virou uma piada','Qual foi a fantasia romântica ou sexual mais engraçada que teve','Conte uma ocasião em que ficou com tesão mas perdeu a coragem de flertar','Qual foi sua maior vergonha depois de uma ficada','Conte uma história de um encontro que começou muito quente e terminou estranho','Qual foi a coisa mais sem noção que já te disseram num flerte','Conte sobre uma situação em que decidiu que não queria transar','Qual foi o momento em que percebeu que não existia química com alguém','Conte sobre um segredo amoroso que não precisa identificar ninguém','Qual foi a coisa mais ridícula que fez por carência','Conte sobre uma conversa de sexting consensual que foi engraçada','Qual foi a diferença mais inesperada entre um crush de longe e de perto','Conte uma vez em que fingiu estar desapegado mas não estava','Qual foi a escolha amorosa que hoje você acha uma puta cilada']
lenses=['sem citar nomes','em que você consiga rir da situação hoje','sem mostrar nenhuma conversa privada','que você se sinta à vontade para contar','em até um minuto','com direito à reviravolta mais engraçada','como se fosse uma história de bar','sem precisar revelar detalhes íntimos','contando apenas o que aconteceu com você','que poderia virar uma cena de comédia']
conf=[]
for adultflag,basearr in [(False,conf_normal),(True,conf_adult)]:
 for i,b in enumerate(basearr):
  for k,l in enumerate(lenses):
   conf.append(dict(id=f'c2-{len(conf)+1:03}',text=b+' — '+l+'.',comment=['A defesa tem direito ao silêncio','O advogado da resenha entrou em campo','A versão oficial pode sofrer alterações','O roteiro veio sem censura','Que porra de plot twist'][i%5]+'. '+['O sigilo permanece.','A plateia está pronta.','Nada de expor o print.','Só vale se você quiser.','O tempo é seu.','O fim é o que interessa.','Hora de contar do seu jeito.','Só o que for confortável.','Personagem principal: você.','O cinema perdeu um roteiro.'][k],category='Proibidão +18' if adultflag else 'Confissões',ageRating=18 if adultflag else 0))
challenge_normal=[
'Imite um amigo fictício tentando explicar uma merda que fez','Invente uma desculpa horrível para chegar atrasado','Faça um discurso dramático defendendo sua comida favorita','Fale como um locutor narrando a própria derrota','Venda um objeto imaginário como se fosse um produto de luxo','Conte uma piada ruim com total seriedade','Faça uma declaração de amor para um objeto da sala','Invente um apelido absurdo para si mesmo','Crie uma manchete de jornal sobre uma situação boba','Finja ser um vilão que perdeu por um motivo idiota','Faça uma propaganda de um produto completamente inútil','Imite uma pessoa fictícia tentando pedir desculpas','Crie um bordão para representar o próprio grupo','Faça uma mini entrevista com você mesmo','Narre um desastre cotidiano como uma partida de futebol','Invente uma história de detetive sobre um objeto perdido','Faça um ranking de três comidas defendendo seu primeiro lugar','Crie uma rima de duas linhas sobre um vacilo pessoal','Dê uma aula improvisada sobre um assunto que domina','Faça uma previsão fictícia para o próximo fim de semana','Invente uma desculpa que um personagem de filme usaria','Descreva sua pior habilidade como se fosse um superpoder','Faça uma imitação de um robô com defeito','Crie uma letra de rap de duas linhas sem atacar ninguém','Diga três qualidades suas de forma exageradamente humilde','Faça uma apresentação de um reality show imaginário','Fale com entonação de novela sobre um assunto banal','Invente uma teoria absurda e obviamente fictícia sobre uma meia perdida','Crie uma frase de efeito de um chefe de videogame fictício','Faça a voz de um narrador de documentário descrevendo a si mesmo']
challenge_adult=[
'Invente a cantada mais safada e engraçada que conseguir, dirigida a um personagem imaginário','Descreva seu date perfeito sem revelar nomes','Faça uma interpretação de alguém tentando flertar e falhando miseravelmente','Invente um título de filme sobre seu pior encontro','Crie uma frase de flerte que seja ao mesmo tempo atrevida e ridícula','Fale três coisas que te dão tesão, sem detalhes que não queira compartilhar','Invente um nome cômico para um aplicativo de encontros fictício','Conte qual seria sua maior bandeira vermelha num date','Faça uma mensagem de flerte fictícia usando uma comparação absurda','Narre um beijo fictício desajeitado como uma partida de futebol','Invente uma desculpa engraçada para escapar de um encontro sem química','Dê um conselho romântico sarcástico para uma versão mais nova de você','Imagine que um contatinho fictício voltou: improvise a resposta mais espirituosa','Diga qual elogio ousado gostaria de receber sem direcionar a alguém presente','Faça uma defesa dramática de por que é melhor respeitar o próprio limite num encontro','Invente um perfil de namoro cheio de trocadilhos atrevidos','Crie um slogan fictício para o departamento de recaídas amorosas','Faça um mini discurso de despedida para um ex imaginário','Descreva uma situação romântica constrangedora usando apenas três frases','Invente uma cena de comédia de um flerte que deu completamente errado']
modifiers=['em uma frase','com voz de narrador','sem citar nomes reais','como se fosse uma cena de filme','com um final inesperado','com o máximo de drama','como se fosse uma propaganda','usando um trocadilho','como se fosse uma história de bar','em até 30 segundos']
challenges=[]
for flag,bases in [(False,challenge_normal),(True,challenge_adult)]:
 for i,b in enumerate(bases):
  for k,m in enumerate(modifiers):
   challenges.append(dict(id=f'd{len(challenges)+1:03}',text=b+' — '+m+'.',comment=['O teatro de improviso começou','A resenha lançou um novo episódio','O Oscar está em análise','Caralho, essa vai render','O roteiro é seu'][i%5]+'. Vale passar.',ageRating=18 if flag else 0))
# Trivia: correct answers based on stable facts; multiple choice, 500 distinct questions.
rng=random.Random(237)
trivia=[]
def quiz(q,answer,choices,cat):
 opts=[str(answer)]+[str(x) for x in choices if str(x)!=str(answer)]
 opts=list(dict.fromkeys(opts))[:4]
 assert len(opts)==4,(q,opts)
 rng.shuffle(opts)
 trivia.append(dict(id=f't{len(trivia)+1:03}',text=q,options=opts,answer=str(answer),category=cat))
def pairs(lines,cat,ask,reverse,limit=None):
 p=[line.split('|') for line in lines.strip().splitlines()]
 if limit:p=p[:limit]
 for a,b in p:
  quiz(ask.format(a),b,rng.sample([x[1] for x in p if x[1]!=b],3),cat)
  quiz(reverse.format(b),a,rng.sample([x[0] for x in p if x[0]!=a],3),cat)
pairs('''
Brasil|Brasília
Argentina|Buenos Aires
Chile|Santiago
Uruguai|Montevidéu
Paraguai|Assunção
Peru|Lima
Colômbia|Bogotá
Venezuela|Caracas
Equador|Quito
México|Cidade do México
Canadá|Ottawa
Estados Unidos|Washington, D.C.
Cuba|Havana
Jamaica|Kingston
Panamá|Cidade do Panamá
Costa Rica|San José
Portugal|Lisboa
Espanha|Madri
França|Paris
Itália|Roma
Alemanha|Berlim
Reino Unido|Londres
Irlanda|Dublin
Bélgica|Bruxelas
Países Baixos|Amsterdã
Suíça|Berna
Áustria|Viena
Noruega|Oslo
Suécia|Estocolmo
Finlândia|Helsinque
Dinamarca|Copenhague
Islândia|Reykjavík
Polônia|Varsóvia
Grécia|Atenas
Hungria|Budapeste
Romênia|Bucareste
Croácia|Zagreb
Sérvia|Belgrado
Bulgária|Sófia
Ucrânia|Kyiv
Rússia|Moscou
Turquia|Ancara
Egito|Cairo
Marrocos|Rabat
Argélia|Argel
Tunísia|Túnis
Quênia|Nairóbi
Etiópia|Adis Abeba
Angola|Luanda
Moçambique|Maputo
Nigéria|Abuja
Gana|Acra
Senegal|Dacar
Madagascar|Antananarivo
Índia|Nova Délhi
China|Pequim
Japão|Tóquio
Coreia do Sul|Seul
Coreia do Norte|Pyongyang
Tailândia|Bangkok
Vietnã|Hanói
Camboja|Phnom Penh
Laos|Vientiane
Filipinas|Manila
Malásia|Kuala Lumpur
Singapura|Singapura
Nepal|Catmandu
Paquistão|Islamabad
Bangladesh|Daca
Mongólia|Ulaanbaatar
Irã|Teerã
Iraque|Bagdá
Jordânia|Amã
Arábia Saudita|Riade
Catar|Doha
Omã|Mascate
Emirados Árabes Unidos|Abu Dhabi
Austrália|Camberra
Nova Zelândia|Wellington
Fiji|Suva
''','Geografia','Qual é a capital de(o/a) {}?','{} é a capital de qual país?')
pairs('''
Acre|Rio Branco
Alagoas|Maceió
Amapá|Macapá
Amazonas|Manaus
Bahia|Salvador
Ceará|Fortaleza
Espírito Santo|Vitória
Goiás|Goiânia
Maranhão|São Luís
Mato Grosso|Cuiabá
Mato Grosso do Sul|Campo Grande
Minas Gerais|Belo Horizonte
Pará|Belém
Paraíba|João Pessoa
Paraná|Curitiba
Pernambuco|Recife
Piauí|Teresina
Rio de Janeiro|Rio de Janeiro
Rio Grande do Norte|Natal
Rio Grande do Sul|Porto Alegre
Rondônia|Porto Velho
Roraima|Boa Vista
Santa Catarina|Florianópolis
São Paulo|São Paulo
Sergipe|Aracaju
Tocantins|Palmas
''','Brasil','Qual é a capital do estado de {}?','{} é a capital de qual estado brasileiro?')
pairs('''
Hidrogênio|H
Hélio|He
Lítio|Li
Berílio|Be
Boro|B
Carbono|C
Nitrogênio|N
Oxigênio|O
Flúor|F
Neônio|Ne
Sódio|Na
Magnésio|Mg
Alumínio|Al
Silício|Si
Fósforo|P
Enxofre|S
Cloro|Cl
Argônio|Ar
Potássio|K
Cálcio|Ca
Titânio|Ti
Cromo|Cr
Manganês|Mn
Ferro|Fe
Cobalto|Co
Níquel|Ni
Cobre|Cu
Zinco|Zn
Bromo|Br
Criptônio|Kr
Prata|Ag
Estanho|Sn
Iodo|I
Xenônio|Xe
Ouro|Au
Mercúrio|Hg
Chumbo|Pb
Urânio|U
Platina|Pt
Bário|Ba
''','Ciências','Qual é o símbolo químico do elemento {}?','Qual elemento tem o símbolo {}?')
# stable facts, general culture, sports, science, history
facts='''
Qual planeta é conhecido como planeta vermelho?|Marte|Vênus|Mercúrio|Saturno
Qual planeta é o maior do Sistema Solar?|Júpiter|Terra|Netuno|Urano
Qual planeta está mais próximo do Sol?|Mercúrio|Vênus|Marte|Terra
Qual planeta possui o sistema de anéis mais famoso?|Saturno|Marte|Mercúrio|Vênus
Qual é o satélite natural da Terra?|Lua|Fobos|Titã|Europa
Qual gás é essencial para a respiração humana?|Oxigênio|Hélio|Hidrogênio|Argônio
Qual órgão bombeia sangue pelo corpo?|Coração|Fígado|Pulmão|Rim
Qual órgão produz a insulina?|Pâncreas|Estômago|Baço|Coração
Qual órgão é responsável principalmente pela visão?|Olho|Ouvido|Nariz|Pele
Qual estrutura protege o cérebro?|Crânio|Fêmur|Pelvis|Rótula
Qual é o maior órgão do corpo humano?|Pele|Coração|Pulmão|Pâncreas
Qual é o maior oceano?|Pacífico|Atlântico|Índico|Ártico
Qual continente abriga o deserto do Saara?|África|Ásia|Europa|Oceania
Qual é o maior deserto quente do mundo?|Saara|Gobi|Atacama|Kalahari
Qual continente abriga o Polo Sul?|Antártida|Europa|África|Ásia
Qual país abriga a Torre Eiffel?|França|Itália|Espanha|Portugal
Qual país abriga o Coliseu de Roma?|Itália|Grécia|França|Egito
Qual país abriga Machu Picchu?|Peru|Chile|México|Bolívia
Qual país abriga a Grande Muralha?|China|Japão|Índia|Mongólia
Qual país abriga o Taj Mahal?|Índia|Paquistão|Nepal|Irã
Qual é a língua oficial do Brasil?|Português|Espanhol|Inglês|Francês
Qual instrumento possui teclas e pedais?|Piano|Violão|Flauta|Trompete
Quantas cordas tem um violão tradicional?|6|4|5|8
Quantas casas tem um tabuleiro de xadrez?|64|81|100|49
Qual peça do xadrez move em L?|Cavalo|Bispo|Rei|Torre
Quantos jogadores de futebol de campo estão em cada equipe no início normal?|11|9|7|6
Qual esporte usa cesta e bola?|Basquete|Vôlei|Handebol|Tênis
Qual esporte utiliza raquete e peteca?|Badminton|Tênis|Squash|Beisebol
Qual esporte tem termos como strike e home run?|Beisebol|Vôlei|Futebol|Rúgbi
Quantos sets uma equipe precisa ganhar para vencer uma partida padrão de vôlei de quadra?|3|2|4|5
Qual é o autor de Dom Casmurro?|Machado de Assis|José de Alencar|Jorge Amado|Carlos Drummond de Andrade
Qual escritor criou Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Jules Verne|Charles Dickens
Qual é o autor de O Pequeno Príncipe?|Antoine de Saint-Exupéry|Victor Hugo|Albert Camus|Jules Verne
Qual pintor fez a Mona Lisa?|Leonardo da Vinci|Michelangelo|Van Gogh|Picasso
Qual pintor fez A Noite Estrelada?|Vincent van Gogh|Claude Monet|Salvador Dalí|Rembrandt
Qual pintor fez Guernica?|Pablo Picasso|Frida Kahlo|Goya|Monet
Em que ano o Brasil declarou sua independência?|1822|1889|1500|1960
Em que ano foi proclamada a República no Brasil?|1889|1822|1888|1922
Qual foi o primeiro presidente do Brasil?|Deodoro da Fonseca|Getúlio Vargas|Juscelino Kubitschek|Dom Pedro II
Qual evento brasileiro ocorreu em 1922 e marcou as artes modernas?|Semana de Arte Moderna|Proclamação da República|Independência|Inconfidência Mineira
Qual cidade foi inaugurada como capital do Brasil em 1960?|Brasília|Salvador|Rio de Janeiro|Belo Horizonte
Qual é o nome do processo pelo qual plantas produzem alimento usando luz?|Fotossíntese|Fermentação|Combustão|Destilação
Qual estado físico tem forma e volume definidos?|Sólido|Líquido|Gasoso|Plasma
Qual é o nome da passagem de sólido para líquido?|Fusão|Condensação|Sublimação|Solidificação
Qual é o nome da passagem de líquido para sólido?|Solidificação|Fusão|Evaporação|Condensação
Qual grandeza indica quão quente ou frio está um corpo?|Temperatura|Massa|Volume|Comprimento
Qual unidade do SI mede a força?|Newton|Joule|Watt|Pascal
Qual unidade do SI mede energia?|Joule|Newton|Ampere|Kelvin
Qual unidade do SI mede potência?|Watt|Volt|Joule|Metro
Qual unidade mede resistência elétrica?|Ohm|Ampere|Watt|Newton
Qual é a fórmula da água?|H₂O|CO₂|O₂|NaCl
Qual é a fórmula do gás carbônico?|CO₂|H₂O|NaCl|O₂
Qual é a fórmula do sal de cozinha?|NaCl|H₂O|CO₂|O₂
Quantos lados tem um triângulo?|3|4|5|6
Quantos lados tem um hexágono?|6|5|7|8
Quantos lados tem um octógono?|8|6|7|9
Quantos graus tem um ângulo reto?|90|45|180|360
Quantos graus tem uma volta completa?|360|180|90|270
Qual número romano representa 10?|X|V|L|C
Qual número romano representa 50?|L|X|C|D
Qual número romano representa 100?|C|L|D|M
Qual é o dobro de 12?|24|18|36|22
Qual é a metade de 50?|25|30|20|15
Qual é a raiz quadrada de 81?|9|8|7|10
Qual é a raiz quadrada de 144?|12|11|13|14
Qual é o plural de pão?|Pães|Pãos|Pões|Pãoses
Qual é o plural de cidadão?|Cidadãos|Cidadões|Cidadães|Cidadans
Qual palavra é antônimo de quente?|Frio|Morno|Ebuliente|Térmico
Qual palavra é sinônimo de rápido?|Veloz|Lento|Fraco|Longo
Qual classe gramatical normalmente nomeia seres e coisas?|Substantivo|Verbo|Advérbio|Preposição
Qual classe gramatical costuma indicar ação ou estado?|Verbo|Artigo|Conjunção|Interjeição
Qual sistema operacional é associado ao pinguim Tux?|Linux|Windows|macOS|Android
Qual linguagem é usada para estruturar páginas web?|HTML|CSS|SQL|JPEG
Qual linguagem é usada para estilizar páginas web?|CSS|HTML|SQL|PNG
Qual protocolo criptografa a navegação web usando TLS?|HTTPS|HTTP|FTP|SMTP
Qual é a menor unidade binária de informação?|Bit|Byte|Kilobyte|Pixel
Quantos bits formam um byte?|8|2|4|16
Qual dispositivo é usado para entrada de texto?|Teclado|Monitor|Impressora|Alto-falante
Qual extensão é típica de arquivos PDF?|.pdf|.png|.mp3|.exe
Qual é a capital federal do Brasil?|Brasília|Rio de Janeiro|São Paulo|Salvador
Qual é o nome do bioma brasileiro de vegetação savânica predominante?|Cerrado|Pampa|Pantanal|Caatinga
Qual é o bioma brasileiro famoso por suas planícies alagáveis?|Pantanal|Cerrado|Pampa|Mata Atlântica
Qual é o bioma predominante no semiárido nordestino?|Caatinga|Pampa|Pantanal|Amazônia
Qual animal é conhecido por mudar sua coloração para comunicação e camuflagem?|Camaleão|Elefante|Girafa|Canguru
Qual mamífero voa ativamente?|Morcego|Ornitorrinco|Pinguim|Esquilo
Qual animal é um marsupial?|Canguru|Leão|Cavalo|Golfinho
Qual destas aves não voa?|Avestruz|Águia|Pardal|Coruja
Qual desses animais respira por pulmões?|Golfinho|Sardinha|Atum|Tilápia
Qual ingrediente é essencial para a fabricação tradicional de pão fermentado?|Farinha|Gelatina|Vinagre|Queijo
Qual fruta é usada para fazer guacamole?|Abacate|Banana|Maçã|Uva
Qual legume é a base tradicional do homus?|Grão-de-bico|Milho|Batata|Cenoura
Qual país é associado ao sushi tradicional?|Japão|México|Itália|Grécia
Qual país é associado à pizza napolitana?|Itália|Brasil|Índia|Canadá
Qual continente é associado à origem da humanidade moderna?|África|Europa|Oceania|América
Qual navegante chegou ao Brasil em 1500 na expedição portuguesa?|Pedro Álvares Cabral|Vasco da Gama|Cristóvão Colombo|Fernão de Magalhães
Qual civilização construiu as pirâmides de Gizé?|Egípcia|Inca|Romana|Maia
Qual civilização construiu Machu Picchu?|Inca|Romana|Grega|Egípcia
Qual guerra terminou em 1945?|Segunda Guerra Mundial|Primeira Guerra Mundial|Guerra dos Cem Anos|Guerra do Peloponeso
Qual é o nome da camada de gases ao redor da Terra?|Atmosfera|Litosfera|Hidrosfera|Núcleo
Qual processo transforma vapor de água em líquido?|Condensação|Fusão|Evaporação|Sublimação
'''
for line in facts.strip().splitlines():
 a=line.split('|');quiz(a[0],a[1],a[2:],'Cultura e ciências')
# Time and measure questions, exact conversions.
for i in range(1,16):
 quiz(f'Quantos minutos existem em {i} hora(s)?',60*i,[60*i+15,60*i-15,60*i+30],'Medidas')
for i in range(2,12):
 quiz(f'Quantos centímetros há em {i} metros?',100*i,[10*i,1000*i,100*i+20],'Medidas')
for i in range(2,12):
 quiz(f'Quantos gramas há em {i} quilogramas?',1000*i,[100*i,10*i,1000*i+100],'Medidas')
# fill remaining through arithmetic across alternative operations
for i in range(1,1000):
 if len(trivia)>=500:break
 a=7+i; b=3+i%8; correct=a*b
 quiz(f'Quanto é {a} × {b}?',correct,[correct+b,correct-b,correct+a],'Raciocínio')
assert len(trivia)==500, len(trivia)
assert len(Q)==2500 and len({q['text'] for q in Q})==2500
assert len(conf)==500 and sum(x['ageRating']==18 for x in conf)==300
assert len(challenges)==500 and sum(x['ageRating']==18 for x in challenges)==200
assert len({x['text'] for x in challenges})==500 and len({x['text'] for x in conf})==500
assert len({x['text'] for x in trivia})==500
assert all(x['answer'] in x['options'] and len(x['options'])==4 for x in trivia)
pathlib.Path('dist/data.js').write_text('\n'.join('const '+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';' for k,v in [('QUESTIONS',Q),('CONFESSIONS',conf),('CHALLENGES',challenges),('TRIVIA',trivia)]),encoding='utf-8')
print('Content:',len(Q),len(conf),len(challenges),len(trivia))
