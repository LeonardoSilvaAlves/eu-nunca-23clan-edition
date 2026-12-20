import json, pathlib, collections
out=pathlib.Path('dist')
groups=[]
def add(cat, sub, actions, situations):
    a=[line.strip().split('|',1) for line in actions.strip().splitlines() if line.strip()]
    s=[line.strip().split('|',1) for line in situations.strip().splitlines() if line.strip()]
    assert len(s)==10,(sub,len(s))
    groups.append((cat,sub,a,s))
add('Aquecimento','Cotidiano', '''
esqueci completamente o que ia dizer|O cérebro pediu intervalo
perdi alguma coisa que estava na minha mão|Investigação de objeto desaparecido
fingi entender uma explicação|O diploma de atuação chegou
confundi o nome de alguém|Cadastro atualizado sem autorização
cantei uma letra completamente errada|Versão exclusiva do artista
falei sozinho sem perceber|Reunião com a própria consciência
troquei uma palavra por outra sem querer|O corretor automático era humano
dei risada sem entender o motivo|A risada veio antes da legenda
me distraí no meio de uma conversa|A mente abriu outra aba
inventei uma resposta porque não sabia a verdadeira|A criatividade assumiu o controle
''','''
no trabalho|horário comercial
na faculdade|atividade complementar
num almoço de família|a família foi testemunha
com alguém que tinha acabado de conhecer|primeira impressão em manutenção
numa chamada de vídeo|o microfone não perdoa
no transporte público|com plateia involuntária
durante uma compra|o recibo não explica
com alguém que eu admirava|carisma em teste
num grupo de amigos|material para o grupo
quando estava com muita pressa|a velocidade não ajudou
''')
add('Aquecimento','Rotina', '''
coloquei um despertador e ignorei|O alarme foi promovido a decoração
comi algo só porque estava entediado|A geladeira virou entretenimento
assisti a um vídeo e perdi a noção do tempo|O algoritmo ganhou a batalha
deixei uma tarefa simples para depois|Procrastinação em alta definição
esqueci um compromisso importante|A agenda tirou férias
saí sem algo que precisava levar|A logística abandonou o projeto
passei tempo demais escolhendo o que vestir|O desfile atrasou a saída
fui dormir prometendo mudar minha rotina|A promessa venceu à meia-noite
me arrumei antes de confirmar o horário|Produção pronta, agenda vazia
fingi estar ocupado para ficar sozinho|A reunião era comigo mesmo
''','''
numa segunda-feira|começo de semana promissor
durante as férias|descanso com complicações
na véspera de uma prova|prioridades questionáveis
antes de uma viagem|o embarque não espera
num dia de chuva|clima perfeito para desculpas
num aniversário|parabéns pela organização
quando alguém estava me esperando|pontualidade em crise
depois de uma noite mal dormida|modo economia de energia
num fim de semana|produtividade opcional
quando tinha prometido ser mais organizado|meta do mês cancelada
''')
add('Resenha','Rolês', '''
fui para um rolê sem saber o endereço direito|O destino era uma sugestão
saí de uma festa sem me despedir|Desaparecimento cinematográfico
fiz amizade com um desconhecido|Networking espontâneo
dancei uma música sem conhecer a letra|Coreografia por intuição
contei a mesma história mais de uma vez|Sessão de reprise
me perdi do meu grupo|Expedição sem mapa
fiquei responsável pela playlist|DJ sem contrato
cheguei quando todo mundo já estava indo embora|Pontualidade alternativa
fui embora mais cedo do que planejava|Participação especial
mudei todos os planos do grupo de última hora|Reunião de emergência
''','''
num aniversário|o bolo assistiu a tudo
num churrasco|entre uma conversa e outra
numa festa de faculdade|conteúdo extracurricular
num encontro de amigos que não via fazia tempo|reencontro memorável
numa casa alugada para o fim de semana|o endereço ficou marcado
num casamento|álbum de recordações
num karaokê|trilha sonora garantida
num festival de música|a multidão era cenário
numa confraternização de trabalho|reputação corporativa em jogo
numa viagem com amigos|história para a volta
''')
add('Resenha','Amizades', '''
criei um apelido que acabou pegando|A marca foi registrada pelo grupo
inventei uma piada interna|O repertório ganhou um clássico
defendi meu amigo sem saber o que aconteceu|Advocacia por amizade
guardei um meme para mandar para alguém específico|Curadoria personalizada
imitei o jeito de falar de alguém|O elenco tinha um dublê
fingi que não conhecia meu amigo|Relações públicas em crise
organizei uma surpresa difícil de esconder|Operação sigilo falhou
perdi a paciência combinando um horário|A agenda virou debate
combinei uma coisa e fizemos outra completamente diferente|O planejamento era conceitual
tentei juntar duas pessoas do grupo|O departamento de matchmaking atuou
''','''
no grupo de mensagens|o histórico guarda provas
durante um jogo|competitividade incluída
num almoço|assunto servido à mesa
numa viagem|convivência intensiva
numa chamada de voz|a gravação seria valiosa
numa fila|entretenimento improvisado
num aniversário|homenagem inesperada
na casa de um amigo|testemunhas no sofá
numa reunião pelo computador|presença digital confirmada
num encontro com amigos novos|o grupo cresceu perigosamente
''')
add('Resenha','Internet', '''
mandei um meme para a pessoa errada|A entrega saiu da rota
apaguei uma postagem logo depois de publicar|O arquivo histórico durou pouco
fiz uma captura de tela para mostrar a um amigo|Departamento de documentação ativo
entrei numa discussão por causa de uma opinião boba|Diplomacia em manutenção
fiquei vendo vídeos de algo que nem gostava|O algoritmo fez sua aposta
enviei um áudio muito maior do que pretendia|Podcast não solicitado
respondi a algo sem ler até o fim|A interpretação foi freestyle
fiz um comentário achando que estava em outra conversa|A janela errada venceu
criei um nome de usuário que hoje me dá vergonha|A fase experimental deixou registros
fingi não ter visto uma notificação|Modo avião emocional
''','''
de madrugada|a supervisão estava dormindo
enquanto esperava alguém responder|a paciência virou esporte
numa conversa com amigos|print autorizado pela resenha
durante uma aula|a atenção foi compartilhada
no intervalo do trabalho|pausa produtiva, supostamente
quando estava entediado|o tédio assinou embaixo
depois de receber uma mensagem inesperada|o contexto mudou tudo
antes de sair de casa|um pequeno atraso digital
quando meu celular estava quase sem bateria|últimos suspiros do aparelho
enquanto via uma transmissão ao vivo|a internet testemunhou
''')
add('Vergonha Alheia','Gafes', '''
cumprimentei alguém achando que era outra pessoa|Reconhecimento facial reprovado
tropecei e tentei disfarçar|A gravidade venceu
chamei uma pessoa pelo nome errado|O banco de dados estava desatualizado
ri em um momento em que todo mundo estava sério|O botão de silêncio falhou
respondi a uma pergunta que não era para mim|Participação voluntária
fingi que sabia o caminho e me perdi|GPS de confiança duvidosa
entrei pela porta errada|Entrada triunfal, setor errado
falei algo alto demais sem perceber|O volume estava em modo anúncio
esqueci o que ia falar assim que todos olharam para mim|A memória fez blackout
tive que explicar uma piada porque ninguém entendeu|A comédia pediu suporte técnico
''','''
numa sala cheia|auditório completo
num encontro|carisma em análise
na frente de um professor|avaliação extra
no meio de uma reunião|pauta inesperada
na frente de alguém que eu queria impressionar|o marketing não colaborou
numa loja|experiência de cliente memorável
num evento formal|o protocolo foi embora
num cinema|plateia fora da sessão
no elevador|sem rota de fuga
num restaurante|o garçom foi testemunha
''')
add('Vergonha Alheia','Imprevistos', '''
percebi que minha roupa estava do avesso|A moda era experimental
tentei abrir uma porta que dizia empurre|A física tentou avisar
esbarrei em alguém e pedi desculpas duas vezes|Atendimento premium
fiquei preso numa conversa porque não sabia como sair|O diálogo virou labirinto
fiz uma pose e percebi que ninguém estava tirando foto|Ensaio fotográfico imaginário
acertei uma resposta por puro chute e fingi que sabia|O conhecimento era terceirizado
tive uma crise de riso por tentar não rir|Efeito rebote do silêncio
derrubei alguma coisa e atraí todos os olhares|Efeito sonoro personalizado
fiquei acenando sem receber resposta|Sinal de comunicação perdido
comecei a falar junto com outra pessoa repetidamente|Sincronização não autorizada
''','''
na frente da família|material para o próximo Natal
no primeiro dia num lugar novo|estreia inesquecível
durante um passeio|turismo com entretenimento
numa apresentação|performance bônus
numa festa lotada|testemunhas suficientes
numa fila silenciosa|o silêncio fez pior
numa entrevista|currículo emocional em revisão
num encontro com alguém novo|impressão de estreia
durante uma compra|o caixa não comentou
num ambiente muito quieto|som em primeiro plano
''')
add('Vergonha Alheia','Mensagens', '''
usei um emoji com significado errado|Tradução simultânea indisponível
esqueci que o microfone estava aberto|A transmissão foi exclusiva
respondi um story achando que era mensagem privada|A interface pregou uma peça
enviei uma mensagem com um erro de digitação absurdo|O teclado improvisou
falei no telefone achando que tinha desligado|Episódio extra não planejado
''','''
com alguém do trabalho|profissionalismo em suspense
num grupo de família|os parentes lembram
com uma pessoa que eu gostava|romance em modo emergência
numa conversa de faculdade|materiais complementares
com um amigo distante|reencontro virtual peculiar
num grupo de desconhecidos|apresentação de alto impacto
com alguém que eu tinha acabado de conhecer|a primeira impressão agradece
enquanto estava distraído|atenção em segundo plano
quando estava com vergonha|o nervosismo colaborou
num horário em que todos estavam online|a audiência estava disponível
''')
add('Relacionamentos','Crush', '''
ensaiava mentalmente o que ia dizer a alguém|Roteiro pronto, elenco nervoso
fingi não estar interessado em alguém de quem gostava|Inimigo da própria felicidade
interpretei simpatia como flerte|Tradução romântica não oficial
fiquei esperando uma pessoa mandar mensagem|Plantão do WhatsApp
pensei demais em uma resposta simples|Tese sobre duas palavras
inventei um motivo para conversar com meu crush|Networking sentimental
tive ciúmes sem estar namorando|Contrato imaginário, cláusulas reais
mudei meu caminho para encontrar alguém|GPS apaixonado
ouvi uma música pensando em alguém|Trilha sonora personalizada
quase me declarei e desisti|Trailer lançado, filme adiado
''','''
durante a faculdade|estudo de caso sentimental
num rolê com amigos|a resenha ganhou romance
por uma pessoa que morava longe|logística afetiva
depois de uma conversa de madrugada|o sono perdeu a votação
por alguém do meu círculo de amizade|amizade em modo suspense
numa viagem|romance fora do expediente
antes de um encontro|ensaio geral
durante uma fase em que eu dizia estar desapegado|o discurso não acompanha os fatos
depois de receber um elogio|elogio com efeito colateral
por alguém que conheci pela internet|conexão além do Wi-Fi
''')
add('Relacionamentos','Ex e ficantes', '''
voltei a conversar com alguém que tinha prometido esquecer|O passado recebeu nova temporada
revisei uma conversa antiga|Departamento de arqueologia digital
tentei parecer indiferente|O ator merecia um prêmio
deletei uma foto por causa de um relacionamento|Curadoria afetiva
pedi opinião aos amigos sobre uma mensagem|Conselho de administração sentimental
fiquei esperando um pedido de desculpas|Protocolo ainda em análise
quis mandar uma mensagem e desisti no último segundo|Missão abortada
me arrependi de ter me afastado de alguém|A retrospectiva chegou depois
fiz planos demais para algo que ainda nem era sério|O planejamento ultrapassou a realidade
senti saudade de alguém e escondi|O sentimento entrou em modo silencioso
''','''
depois de uma briga|pós-crédito dramático
quando encontrei uma foto antiga|o arquivo reabriu
num fim de semana sozinho|horário nobre da nostalgia
depois de ouvir uma música específica|a trilha fez estrago
quando vi a pessoa por acaso|reencontro não agendado
durante as férias|saudade com agenda livre
depois de uma conversa com um amigo|o conselho mexeu nas estruturas
quando eu achava que tinha superado|atualização do sistema pendente
perto de uma data importante|o calendário não perdoa
depois de sonhar com a pessoa|roteiro patrocinado pelo subconsciente
''')
add('Relacionamentos','Encontros', '''
fiquei nervoso antes de sair com alguém|O coração marcou presença
tentei prolongar um encontro|A despedida ficou para depois
inventei desculpa para ir embora cedo|Emergência convenientemente agendada
não soube como encerrar uma conversa romântica|O roteiro ficou sem final
fingi gostar de algo para impressionar|Diploma improvisado de especialista
falei mais do que planejava sobre mim|A entrevista ficou longa
percebi uma bandeira vermelha e ignorei|O sinal estava decorativo
tive uma química instantânea com alguém|Teste de compatibilidade espontâneo
mudei de ideia sobre alguém depois de conversar|O julgamento ganhou recurso
tive vontade de marcar outro encontro imediatamente|A agenda abriu uma vaga
''','''
no primeiro encontro|episódio piloto
num encontro marcado por amigos|produção terceirizada
num encontro que começou por aplicativo|match fora da tela
num café|a cafeína acompanhou
num passeio ao ar livre|cenário romântico sem roteiro
num encontro de última hora|planejamento relâmpago
num encontro que eu quase cancelei|participação por um triz
num jantar|o cardápio não era o único assunto
numa festa|a resenha serviu de encontro
num encontro com alguém que já conhecia|temporada com personagem familiar
''')
add('Confissões','Sentimentos', '''
escondi que estava triste|O modo discreto estava ativo
fingi estar bem|Atuação emocional premiada
tive medo de pedir ajuda|O orgulho bloqueou o formulário
senti inveja de alguém que eu admirava|Comparação sem autorização
me arrependi de não pedir desculpas|Mensagem pendente na consciência
guardei algo que precisava falar|Arquivo confidencial
tive vontade de recomeçar tudo|O botão de reset apareceu
me senti deslocado sem contar a ninguém|A conexão social oscilou
dei um conselho que eu mesmo não seguia|Consultoria sem uso interno
mudei minha opinião sem admitir|Versão atualizada em silêncio
''','''
numa fase de mudança|o roteiro estava em revisão
durante uma viagem|bagagem emocional incluída
numa semana difícil|a agenda pesou
quando um amigo precisou de mim|apoio de bastidor
numa data especial|memórias em destaque
no começo de uma amizade|conexão em construção
quando esperava uma notícia importante|suspense sem intervalo
depois de uma conquista|a comemoração tinha outro lado
quando estava longe de casa|saudade trabalhando
depois de uma conversa inesperada|um diálogo mudou o clima
''')
add('Confissões','Pequenos segredos', '''
inventei uma desculpa boba|A criatividade entrou em serviço
guardei uma surpresa de alguém|Operação sigilo
fingi esquecer algo de propósito|Memória seletiva profissional
disse que não me importava quando me importava|O discurso era independente dos fatos
escondi que tinha errado|O relatório saiu incompleto
deixei de dar minha opinião por vergonha|Microfone emocional desligado
me arrependi de uma escolha e não contei|Manual de decisões em revisão
aceitei algo só para evitar conflito|Diplomacia de sofá
disse que estava a caminho sem estar|GPS imaginário
me emocionei com algo que ninguém esperava|O coração fez participação especial
''','''
com meus amigos|testemunhas de confiança
em família|o segredo mora em casa
num grupo de trabalho|sigilo de escritório
na faculdade|pesquisa não publicada
com uma pessoa que estava conhecendo|a edição foi seletiva
numa viagem com alguém|bagagem extra
quando tinha medo de decepcionar alguém|expectativa em questão
durante uma discussão|negociação silenciosa
numa festa|o assunto ficou nos bastidores
depois de um mal-entendido|a versão dos fatos mudou
''')
add('Caos','Planos', '''
aceitei um convite sem saber o que era|Assinatura sem leitura
mudei todos os planos em cima da hora|Cronograma freestyle
fui parar num lugar completamente diferente do previsto|Destino surpresa
comprei algo por impulso e me arrependi|O carrinho ganhou
tentei improvisar uma solução que piorou tudo|Engenharia experimental
organizei um plano impossível de cumprir|Planejamento otimista profissional
perdi algo importante e só percebi tarde|Auditoria atrasada
comecei um projeto sem ler instruções|Manual era opcional
assumi uma responsabilidade que não sabia cumprir|Promoção inesperada
tentei economizar tempo e demorei mais|Produtividade reversa
''','''
durante uma viagem|aventura não planejada
num fim de semana|agenda paralela
antes de um evento importante|o prazo não colaborou
durante uma mudança|caixas e decisões
com um grupo de amigos|a equipe testemunhou
durante um dia de trabalho|incidente com ata
na faculdade|projeto experimental
numa festa|o roteiro ganhou reviravolta
quando estava sem internet|modo sobrevivência analógica
numa semana corrida|caos em horário comercial
''')
add('Caos','Decisões', '''
aceitei um desafio bobo só por orgulho|O ego assinou o contrato
tomei uma decisão com cara de boa ideia e me arrependi|A retrospectiva chegou rápido
fiz um acordo sem combinar os detalhes|Contrato verbal em manutenção
fiquei responsável por resolver um problema que eu causei|Suporte técnico de si mesmo
fui na onda de alguém e descobri que ninguém sabia o plano|Liderança coletiva ausente
insisti em algo que obviamente não funcionava|Persistência em modo teimosia
consegui resolver um erro por acidente|O acaso foi contratado
dei uma sugestão que virou um plano maior que o esperado|A ideia cresceu sem autorização
tentei fazer duas coisas ao mesmo tempo e errei as duas|Multitarefa reprovada
fui confiante demais sem ter certeza|Autoconfiança sem documentação
''','''
num jogo com amigos|competitividade no comando
num passeio|roteiro em edição
numa atividade em grupo|responsabilidade compartilhada
durante um churrasco|o plano foi assado
numa compra coletiva|orçamento em suspense
durante uma festa|conselho improvisado
num trabalho da faculdade|metodologia questionável
num dia de viagem|as malas não opinaram
numa competição amigável|troféu de improviso
quando estava todo mundo esperando|pressão de plateia
''')
add('Caos','Imprevistos', '''
fiquei sem saber como voltar para casa|O mapa virou enigma
esqueci um item básico e tive que improvisar|A lista era decorativa
combinei algo com a pessoa errada|Agenda em universo paralelo
perdi a noção de quanto tempo tinha passado|O relógio não foi consultado
inventei uma solução usando uma coisa totalmente diferente|MacGyver sem orçamento
''','''
numa viagem curta|a aventura se estendeu
num evento ao ar livre|o clima fez participação especial
num almoço|o plano tinha acompanhamento
durante um compromisso|a agenda precisou de remendo
num passeio em outra cidade|turismo de emergência
perto da hora de ir embora|final alternativo
quando estava com pouca bateria|energia em modo crítico
quando chovia|efeitos especiais naturais
num dia de calor|o suor assinou o relatório
durante uma noite com amigos|resenha com reviravolta
''')
# 10 adult thematic groups: distinct authored action/context combinations, non-graphic.
add('Proibidão +18','Flertes e ficantes', '''
beijei alguém que eu tinha acabado de conhecer|O prólogo foi direto ao ponto
flertava sem perceber|O cupido trabalhou no automático
tive vontade de beijar alguém e não falei|A coragem ficou no rascunho
recebi uma cantada que surpreendentemente funcionou|Marketing de baixa verba, alto retorno
dei uma cantada que ficou pela metade|O discurso perdeu sinal
fiquei com alguém que achava fora do meu alcance|O impossível pediu licença
combinei um beijo e fiquei tímido na hora|Planejamento aprovado, execução nervosa
percebi que alguém estava dando em cima de mim tarde demais|Notificação romântica atrasada
fiquei com alguém sem contar aos amigos|O sigilo ganhou vida própria
tive química com alguém que não era meu tipo|O algoritmo do coração mudou
''','''
durante uma festa|pista de dança como cenário
num encontro marcado por amigos|cupido terceirizado
numa viagem|romance de passagem
num show|trilha sonora ao vivo
num bar|a conversa ganhou temperatura
numa reunião de amigos|o grupo não estava preparado
num encontro inesperado|agenda romântica surpresa
depois de meses conversando|a estreia demorou
numa despedida|cena de créditos
quando eu tinha jurado não ficar com ninguém|promessa sob revisão
''')
add('Proibidão +18','Intimidade consensual', '''
fiquei tímido ao falar sobre meus limites com alguém|Reunião íntima com nervosismo
conversei sobre o que me deixava confortável|Comunicação em boa forma
tive uma crise de riso numa situação íntima|O romance ganhou comédia
perguntei se podia beijar alguém e fiquei muito nervoso|O consentimento chegou com frio na barriga
percebi que preferia um carinho a um clima mais intenso|A prioridade era o conforto
fiquei abraçado por muito mais tempo do que esperava|O abraço ganhou prorrogação
mudei de ideia sobre algo íntimo e falei abertamente|A escolha tinha botão de revisão
fiquei sem jeito de receber um elogio íntimo|O elogio acertou em cheio
combinei limites antes de um encontro|Contrato de respeito aprovado
tive que interromper um clima romântico por um imprevisto|Intervalo não programado
''','''
com alguém que eu estava conhecendo|primeiros capítulos
num relacionamento à distância|logística do carinho
num encontro em casa|privacidade em cena
depois de uma conversa sincera|diálogo fez diferença
com alguém por quem eu já tinha carinho|conexão prévia
numa noite tranquila|sem pressa no roteiro
depois de reencontrar alguém|reencontro com surpresa
num namoro recente|manual em construção
num momento de nervosismo|a ansiedade quis participar
quando eu esperava algo completamente diferente|roteiro alternativo
''')
add('Proibidão +18','Relacionamentos casuais', '''
tentei manter algo casual e acabei criando expectativas|Cláusula emocional inesperada
deixei claro que não queria compromisso|Transparência no contrato
quis repetir um encontro que seria único|Episódio renovado
tive uma amizade colorida|Amizade com conteúdo extra
fiquei com alguém e decidi manter só a amizade|Projeto voltou ao escopo
me apaixonei por um ficante|O casual abriu uma filial romântica
fingi que estava desapegado|Teatro sentimental de primeira
estabeleci regras para uma relação sem compromisso|Manual de convivência
precisei conversar sobre exclusividade|A pauta ficou séria
senti saudade de uma pessoa com quem tinha algo casual|O casual entrou no coração
''','''
depois de um encontro inesperado|o roteiro não previa isso
durante as férias|contrato por temporada
com alguém que morava longe|logística sentimental
quando tinha acabado de sair de um relacionamento|fase de transição
depois de reencontrar uma antiga amizade|a amizade recebeu atualização
por alguém que conheci pela internet|match com história
numa fase em que queria ficar sozinho|plano original revisado
depois de conversar sobre sentimentos|pauta afetiva aberta
por alguém que parecia querer outra coisa|expectativas em análise
quando meus amigos já desconfiavam|o conselho estava de plantão
''')
add('Proibidão +18','Experiências amorosas', '''
tive um beijo que ficou na memória|Arquivo romântico permanente
fiquei com alguém por quem tinha um crush antigo|Dívida do coração quitada
me senti nervoso na hora de tomar iniciativa|Treinamento sem certificado
surpreendi alguém com um gesto romântico|Produção independente
me senti atraído pela voz de alguém|O áudio era o diferencial
mudei completamente meu tipo de pessoa|Preferências atualizadas
percebi que gostava de alguém depois de um beijo|Descoberta pós-créditos
tive saudade de um beijo específico|A memória abriu o álbum
fiquei sem palavras depois de um elogio|Sistema de resposta sobrecarregado
me arrependi de não ter dado uma chance a alguém|O arrependimento pediu replay
''','''
num reencontro|temporada antiga renovada
numa noite de conversa|o diálogo ganhou romance
depois de um tempo sem sair com ninguém|retorno ao elenco
numa viagem curta|romance com data de volta
com alguém que conhecia havia anos|a história mudou de gênero
depois de uma discussão resolvida|paz com trilha sonora
num encontro improvisado|sem roteiro prévio
perto de uma despedida|fim de episódio
quando não procurava relacionamento|surpresa de agenda
num momento em que eu estava feliz sozinho|participação inesperada
''')
add('Proibidão +18','Encontros adultos', '''
fiquei com vergonha de tomar a iniciativa|A coragem pediu mais cinco minutos
combinei de sair e mudei o lugar em cima da hora|A produção alterou o cenário
fiquei até muito mais tarde do que planejava|O relógio perdeu a autoridade
tive um encontro que parecia cena de filme|Cinematografia sem orçamento
me apaixonei pelo senso de humor de alguém|Comédia romântica confirmada
fingi saber escolher um lugar romântico|Consultoria de ambiente improvisada
dei um beijo de despedida inesperado|Cena extra na saída
tive vontade de cancelar e acabei adorando|O trailer não fazia jus ao filme
percebi que não estava no clima e falei com sinceridade|Respeito ganhou a cena
me perguntei se a outra pessoa também tinha gostado|Pesquisa de satisfação emocional
''','''
num jantar reservado|o garçom foi testemunha discreta
num encontro agendado por aplicativo|do chat para a realidade
numa viagem de fim de semana|cenário fora da rotina
num encontro com alguém mais tímido|dois roteiros em construção
num café de última hora|cafeína com romance
num passeio à noite|iluminação natural de cinema
num encontro em que os planos deram errado|roteiro improvisado
num encontro de aniversário|presente inesperado
numa ocasião em que fazia muito calor|o clima literalmente esquentou
num encontro que começou como amizade|mudança de gênero
''')
add('Proibidão +18','Preferências e fantasias', '''
descobri que um gesto simples me conquistava|O detalhe ganhou o protagonismo
tive vergonha de admitir meu tipo de flerte favorito|A pesquisa era confidencial
imaginei um encontro perfeito com alguém|Produção mental cinematográfica
fiquei atraído por uma característica que antes nem notava|O radar mudou de frequência
conversei sobre uma preferência romântica com alguém|A pauta ficou interessante
percebi que gostava mais de iniciativa do que de aparência|O carisma ganhou pontos
me surpreendi com um elogio que me deixou sem reação|A resposta ficou sem legenda
quis experimentar um encontro diferente com alguém|Roteiro experimental
mudei de ideia sobre o que considerava romântico|Manual atualizado
tive vontade de dançar juntinho com alguém|Coreografia emocional
''','''
depois de assistir a um filme|referência audiovisual
numa conversa de madrugada|horário nobre da imaginação
com alguém muito diferente de mim|contraste interessante
numa fase de autoconhecimento|pesquisa pessoal
por causa de uma música|trilha sonora inspiradora
depois de um encontro que me surpreendeu|o teste mudou a hipótese
numa viagem|cenário novo
quando meus amigos falaram sobre relacionamentos|mesa redonda afetiva
depois de um elogio inesperado|efeito colateral do carinho
num namoro recente|atualização de preferências
''')
add('Proibidão +18','Situações íntimas engraçadas', '''
ri quando deveria estar tentando ser romântico|O romance perdeu para a comédia
derrubei alguma coisa durante um momento de carinho|Efeito sonoro involuntário
fiquei com vergonha de uma frase que soltei|O roteiro fugiu do ensaio
me distraí por causa de um bocejo|A bateria humana piscou
bati a cabeça tentando dar um abraço|A gravidade quis carinho
falei algo engraçado sem querer num clima romântico|Participação surpresa do humor
tentei ajeitar o cabelo e piorei tudo|Produção de imagem em crise
fiquei procurando um jeito de ficar confortável|Ergonomia afetiva
confundi o momento certo de um gesto de carinho|Sincronização indisponível
fiquei nervoso e comecei a falar de um assunto nada a ver|O assunto fugiu de cena
''','''
num encontro em casa|o sofá assistiu ao episódio
durante uma despedida|créditos com cena extra
no primeiro encontro|episódio piloto de comédia
num passeio tranquilo|o roteiro saiu da curva
depois de um elogio|elogio com efeito dominó
com alguém que eu gostava muito|o nervosismo era real
num reencontro|a intimidade voltou com humor
depois de tentar ser charmoso|marketing em manutenção
num momento de silêncio|o silêncio foi interrompido
quando eu queria impressionar alguém|apresentação ao vivo
''')
add('Proibidão +18','Mensagens picantes', '''
mandei uma cantada por mensagem e fiquei olhando a tela|Plantão da coragem
reescrevi um flerte várias vezes antes de enviar|Edição especial do roteiro
recebi uma mensagem romântica que me deixou sorrindo sozinho|O celular virou presente
apaguei uma mensagem de flerte antes que alguém lesse|Operação retirada estratégica
fiquei esperando uma resposta depois de elogiar alguém|O protocolo estava em análise
mandei um meme como desculpa para flertar|Marketing indireto
perguntei aos amigos como responder a um flerte|Consultoria terceirizada
usei um emoji tentando parecer provocante|Manual de comunicação visual
recebi um elogio e não soube o que responder|Tela azul sentimental
comecei uma conversa com segundas intenções e acabei falando de outra coisa|Mudança de pauta
''','''
de madrugada|a dignidade estava dormindo
durante uma conversa com um crush|a audiência era especial
depois de um primeiro encontro|pós-crédito do encontro
com alguém que morava longe|romance por Wi-Fi
enquanto estava com amigos|o conselho estava ao lado
num dia de tédio|o assunto ficou interessante
depois de reencontrar alguém|a conversa reabriu
com alguém que conheci num aplicativo|match em negociação
numa data especial|calendário romântico
antes de marcar um encontro|pré-produção digital
''')
add('Proibidão +18','Segredos amorosos', '''
guardei um crush em segredo|Classificação confidencial
fingi que não tinha química com alguém|Relatório afetivo adulterado
evitei falar sobre um beijo com meus amigos|Ata da reunião suprimida
tive vontade de contar que gostava de alguém e desisti|A declaração ficou no rascunho
fiquei com vergonha de admitir quem eu achava atraente|Voto secreto
me surpreendi com uma atração que não esperava|O radar estava sem calibração
escondi um reencontro para evitar perguntas|Comunicado não publicado
quis mandar uma mensagem romântica mas preferi esperar|Resposta em fila
tive ciúmes de alguém que eu não tinha compromisso|O contrato imaginário ganhou cláusula
fiquei na dúvida se alguém tinha percebido meu interesse|Investigação sem conclusão
''','''
dentro do meu círculo de amigos|conselho fiscal da resenha
depois de uma conversa particular|sigilo de bastidor
por alguém que conheci recentemente|arquivo criado
durante uma viagem|segredo na bagagem
numa fase de desapego|discurso em revisão
depois de encontrar a pessoa por acaso|cenário não agendado
num encontro de amigos antigos|trama com personagens conhecidos
quando eu estava solteiro|agenda livre, coração ocupado
perto de uma despedida|segredo de última cena
quando alguém começou a fazer perguntas|interrogatório improvisado
''')
add('Proibidão +18','Constrangimentos adultos', '''
dei uma cantada que não foi entendida|A legenda falhou
confundi um convite amigável com um encontro|Classificação de evento errada
fiquei vermelho ao receber um elogio|O rosto entregou o roteiro
comecei a falar de um ex sem querer|Personagem da temporada anterior
esqueci o nome de alguém que achei atraente|O coração lembra, o cadastro não
tentei parecer confiante e tropecei nas palavras|A oratória pediu manutenção
me atrapalhei tentando dar um beijo de despedida|Coreografia em treinamento
ri de nervoso quando alguém me chamou para sair|Reação fora do roteiro
usei uma frase romântica que soou muito estranha|O poeta estava em teste
fingi entender uma referência romântica que desconhecia|Especialista por improviso
''','''
na frente de amigos|o grupo ganhou material
num encontro à noite|luzes de cinema não salvaram
na faculdade|atividade extracurricular
numa festa cheia|a plateia não faltou
numa viagem|vergonha internacional
com alguém que eu admirava|marketing em situação delicada
durante um primeiro encontro|estreia de alto risco
num reencontro depois de muito tempo|a memória ganhou atualização
num lugar silencioso|cada palavra teve eco
quando queria causar uma ótima impressão|o departamento de imagem lamenta
''')
questions=[]
for cat,sub,actions,situations in groups:
  for action, joke in actions:
    for situation,punch in situations:
      questions.append(dict(id=f'q{len(questions)+1:04}',text=f'Eu nunca {action} {situation}.',comment=f'{joke}; {punch}.',category=cat,subcategory=sub,intensity=5 if cat=='Proibidão +18' else {'Aquecimento':1,'Resenha':2,'Vergonha Alheia':2,'Relacionamentos':3,'Confissões':3,'Caos':4}[cat],ageRating=18 if cat=='Proibidão +18' else 0))
print(collections.Counter(q['category'] for q in questions))
assert len(questions)==2500 and len({q['text'] for q in questions})==2500 and len({q['comment'] for q in questions})==2500
conf_bases=[
('Relacionamentos','Conte sobre um interesse amoroso que você nunca chegou a levar adiante','O trailer não virou filme'),
('Relacionamentos','Qual foi a situação mais inesperada envolvendo um crush','O cupido improvisou'),
('Relacionamentos','Conte sobre uma vez em que confundiu amizade com romance','O gênero da série mudou'),
('Relacionamentos','Qual foi seu maior aprendizado depois de um encontro','A aula foi prática'),
('Relacionamentos','Conte sobre um gesto romântico que te surpreendeu','A surpresa roubou a cena'),
('Relacionamentos','Qual foi a mensagem romântica mais difícil de enviar','O teclado sentiu a pressão'),
('Amizades','Conte sobre um momento em que um amigo te salvou de um aperto','Suporte técnico emocional'),
('Amizades','Qual foi a história mais improvável que viveu com um amigo','A testemunha pode confirmar'),
('Amizades','Conte sobre uma piada interna que ninguém de fora entende','A tradução é confidencial'),
('Amizades','Qual foi a maior surpresa que fez para alguém','Operação surpresa concluída'),
('Amizades','Conte sobre um conselho de amigo que nunca esqueceu','Consultoria sem cobrança'),
('Vergonha Alheia','Conte uma gafe que ainda lembra até hoje','A memória não perdoa'),
('Vergonha Alheia','Qual foi a situação em que tentou disfarçar uma vergonha','Atuação em tempo real'),
('Vergonha Alheia','Conte sobre uma mensagem que enviou para a pessoa errada','O destinatário ganhou um bônus'),
('Vergonha Alheia','Qual foi seu maior erro ao tentar impressionar alguém','Marketing em recuperação'),
('Vergonha Alheia','Conte sobre uma vez em que começou a rir na hora errada','O silêncio perdeu'),
('Confissões','Conte sobre um sonho que pouca gente conhece','Projeto ainda em sigilo'),
('Confissões','Qual foi a coisa mais inesperada que descobriu sobre si','Relatório pessoal atualizado'),
('Confissões','Conte sobre uma pequena mentira que cresceu demais','O roteiro ganhou orçamento'),
('Confissões','Qual foi uma decisão que você tomou por impulso','O conselho não foi consultado'),
('Confissões','Conte sobre um momento em que sentiu orgulho de si','A comemoração é merecida'),
('Resenha','Conte sobre um rolê que saiu completamente diferente do planejado','Cronograma freestyle'),
('Resenha','Qual foi a amizade mais inesperada que fez numa festa','Networking espontâneo'),
('Resenha','Conte sobre uma situação engraçada em que todo mundo se confundiu','O caos foi coletivo'),
('Resenha','Qual foi o melhor improviso que já fez numa viagem','Engenharia de emergência'),
('Proibidão +18','Conte sobre um flerte que te surpreendeu','O cupido saiu do roteiro'),
('Proibidão +18','Qual gesto de carinho te deixa sem jeito','O coração não ensaiou'),
('Proibidão +18','Conte sobre um beijo que não saiu como o esperado','Cena com final alternativo'),
('Proibidão +18','Qual foi a coisa mais engraçada que aconteceu num encontro íntimo','Romance com comédia'),
('Proibidão +18','Conte sobre uma ocasião em que percebeu que gostava de alguém','A descoberta foi ao vivo')]
details=[(' que aconteceu recentemente','arquivo recente'),(' que aconteceu quando era mais tímido','versão de estreia'),(' que seus amigos provavelmente não conhecem','arquivo confidencial'),(' que hoje você lembra com carinho','reprise nostálgica'),(' que te fez pensar diferente','atualização do sistema')]
confs=[]
for cat,base,joke in conf_bases:
 for detail,punch in details:
  confs.append(dict(id=f'c{len(confs)+1:03}',category=cat,text=base+detail+'.',comment=joke+'; '+punch+'.',ageRating=18 if cat=='Proibidão +18' else 0))
assert len(confs)==150
out.joinpath('data.js').write_text('const QUESTIONS='+json.dumps(questions,ensure_ascii=False,separators=(',',':'))+';\nconst CONFESSIONS='+json.dumps(confs,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print('validated',len(questions),len(confs))
