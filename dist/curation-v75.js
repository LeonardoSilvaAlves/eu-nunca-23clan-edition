'use strict';
/* V7.5: individually authored, finite editorial selection. Old banks remain in source
   for history compatibility; only approved entries enter new draws. */
const V75_SELECTION = {
'Aquecimento:0': `
Eu nunca inventei que tava chegando sem nem ter saído da cama.|O GPS da mentira tá atualizado.
Eu nunca fiz o Pix de um centavo só pra confirmar se o caloteiro ainda existia.|Cobrança com notificação.
Eu nunca fingi não ouvir quando chegou a hora de dividir a conta.|Surdez seletiva tem preço.
Eu nunca fui embora de um rolê sem avisar ninguém.|A fuga do presídio.
Eu nunca pedi conselho já sabendo que ia fazer merda.|Consultoria inútil.
Eu nunca usei uma desculpa tão ruim que comecei a rir no meio.|O álibi morreu na largada.
Eu nunca disse que não tinha dinheiro e apareci com uma compra cara no dia seguinte.|O orçamento era emocional.
Eu nunca fiz fofoca e pedi pra pessoa não contar que fui eu.|Fonte: sigilo absoluto, confia.
Eu nunca fui a uma festa só pela comida.|O aniversariante era figurante.
Eu nunca defendi uma música ruim só porque gostava de quem colocou.|Amizade acima do bom gosto.
Eu nunca fiz um amigo esperar enquanto eu terminava de me arrumar.|O relógio pediu demissão.
Eu nunca mandei um áudio enorme e recebi só um joinha.|Podcast sem patrocinador.
`,
'Resenha:0': `
Eu nunca critiquei um rolê que eu mesmo organizei.|O produtor odiou o próprio evento.
Eu nunca abandonei o bonde pra tentar pegar alguém.|A lealdade perdeu de lavada.
Eu nunca fui chamado pra apagar o incêndio de um amigo que fez merda.|Bombeiro sem salário.
Eu nunca fiz uma piada que deixou a mesa inteira em silêncio.|O humor pediu silêncio por um minuto.
Eu nunca fiz amizade com alguém que eu odiava cinco minutos antes.|Diplomacia de boteco.
Eu nunca fui o motivo de um grupo ter que mudar os planos.|O roteiro mudou por tua causa.
Eu nunca prometi carona e esqueci a pessoa.|Uber com memória de peixe.
Eu nunca fiquei puto porque um amigo ganhou de mim num jogo besta.|Campeonato mundial de ego.
Eu nunca fiz um discurso dramático só pra escolher onde comer.|O Oscar vai pro restaurante.
Eu nunca falei mal de um amigo e precisei pedir favor pra ele.|O Karma cobra no débito.
Eu nunca inventei uma fofoca pra testar se alguém era fofoqueiro.|Operação contrainteligência.
Eu nunca fui parar num rolê sem saber de quem era a casa.|Participação especial não creditada.
`,
'Vergonha Alheia:0': `
Eu nunca mandei um print pra pessoa que eu tava criticando.|A engenharia reversa da fofoca.
Eu nunca acenei pra alguém que tava cumprimentando outra pessoa.|A mão saiu no automático.
Eu nunca fui dar uma de esperto e errei na frente de todo mundo.|A aula virou demonstração prática.
Eu nunca ri de uma piada e descobri que a piada era eu.|Ingresso VIP pro próprio roast.
Eu nunca chamei alguém pelo nome errado e insisti que tava certo.|O RG que lute.
Eu nunca entrei no carro errado achando que era de um amigo.|Carona surpresa.
Eu nunca tentei pagar de DJ e cortei a melhor música da noite.|Banido da cabine.
Eu nunca contei a mesma fofoca pra pessoa que era assunto dela.|A protagonista recebeu o roteiro.
Eu nunca paguei de rico e tive o cartão recusado.|Economia em tempo real.
Eu nunca fui flagrado treinando uma conversa sozinho.|O ensaio vazou.
Eu nunca mandei uma mensagem elogiando alguém pro grupo errado.|O departamento de comunicação falhou.
Eu nunca fingi que um tombo foi de propósito.|Coreografia contemporânea.
`,
'Relacionamentos:0': `
Eu nunca dei conselho pra um amigo superar alguém e voltei correndo pro meu ex.|O coach não segue o próprio curso.
Eu nunca stalkeei um crush até achar uma coisa que eu não queria saber.|O investigador saiu ferido.
Eu nunca deixei alguém no vácuo esperando outra pessoa responder.|Fila de atendimento sentimental.
Eu nunca disse que era só amizade com segunda intenção.|Contrato cheio de letra miúda.
Eu nunca fiquei com alguém só pra fazer outra pessoa sentir ciúme.|Gol contra emocional.
Eu nunca inventei um defeito num crush depois de levar um fora.|O crítico apareceu depois da rejeição.
Eu nunca postei indireta e fiquei atualizando a lista de visualizações.|Monitoramento de audiência.
Eu nunca falei que superei alguém só pra parar de ouvir conselho.|Alta médica falsificada.
Eu nunca confundi educação com interesse romântico.|O atendimento era padrão, porra.
Eu nunca pedi opinião pros amigos e escolhi exatamente o pior caminho.|Votação consultiva.
Eu nunca me apaixonei por uma pessoa que só aparecia quando tava entediada.|Horário comercial do afeto.
Eu nunca fui atrás de quem me dava menos atenção.|O ego adora um serviço difícil.
`,
'Confissões:0': `
Eu nunca fiquei feliz quando alguém que eu invejava se deu mal.|O lado feio da sinceridade.
Eu nunca me fiz de vítima sabendo que eu era o vacilão.|O réu dirigiu o documentário.
Eu nunca contei uma versão da história escondendo minha pior parte.|Edição tendenciosa.
Eu nunca quis terminar uma amizade e não tive coragem.|O grupo virou reunião obrigatória.
Eu nunca fiquei com raiva de alguém por falar uma verdade sobre mim.|O espelho tomou bronca.
Eu nunca usei um segredo meu pra ganhar simpatia de alguém.|Marketing de vulnerabilidade.
Eu nunca fingi gostar de alguém por interesse.|Networking duvidoso.
Eu nunca pedi desculpa só porque precisava de um favor.|A retratação veio com boleto.
Eu nunca ri de alguém pelas costas e me senti um babaca depois.|A consciência chegou atrasada.
Eu nunca tive vergonha da pessoa que eu era num antigo grupo.|Arquivo morto.
`,
'Caos:0': `
Eu nunca mandei uma mensagem enorme no calor do momento e me arrependi.|O botão enviar virou arma contra o próprio ego.
Eu nunca armei surpresa que deu tão errado que precisei confessar tudo.|O plot vazou antes da estreia.
Eu nunca fiz uma aposta idiota e perdi de um jeito humilhante.|O cassino do orgulho fechou.
Eu nunca improvisei uma mentira que acabou envolvendo os amigos.|A equipe não assinou esse roteiro.
Eu nunca fui o único a defender uma decisão que deu uma merda monumental.|O voto dissidente envelheceu mal.
Eu nunca discuti por uma bobagem e esqueci por que tava discutindo.|Reunião sem pauta.
Eu nunca fiz uma compra absurda só pra impressionar alguém.|O cartão financiou a autoestima.
Eu nunca fui expulso de um grupo por uma piada ruim.|Banimento por falta de comédia.
Eu nunca contei uma história tão exagerada que precisei inventar outra pra sustentar.|A sequência foi pior que o filme.
Eu nunca dei um conselho de merda de propósito só pela zoeira.|O consultor perdeu o registro.
`,
'Proibidão +18:18': `
Eu nunca fingi orgasmo pra não ferir o ego de alguém.|Indicação ao Oscar de atuação.
Eu nunca transei com alguém e me arrependi antes de ir embora.|O tesão pediu reembolso.
Eu nunca perdi o tesão por uma frase idiota na hora H.|O áudio destruiu a conexão.
Eu nunca menti sobre quantas pessoas já peguei.|Estatística sem fonte.
Eu nunca mandei nude meu e me arrependi na hora.|O botão desfazer fez falta.
Eu nunca quis pegar alguém desta roda e guardei segredo.|O elenco tá todo aqui, não precisa citar nomes.
Eu nunca tive um sonho erótico com alguém completamente inesperado.|O subconsciente fez merda.
Eu nunca tive vontade de voltar pro ex só por causa do sexo.|Saudade com endereço específico.
Eu nunca fiquei com alguém comprometido sabendo disso.|O álibi não melhora a cagada.
Eu nunca inventei uma desculpa pra sair de um date porque tinha perdido o tesão.|A química não passou no teste.
Eu nunca broxei e fiquei tentando disfarçar o climão.|Falha de conexão, segue o baile.
Eu nunca fiz papel de trouxa por tesão.|A dignidade perdeu no desempate.
Eu nunca beijei alguém e pensei em outra pessoa.|O pensamento tava em outra aba.
Eu nunca me gabei de uma transa que na real foi uma bosta.|O trailer vendeu mais que o filme.
Eu nunca tive ciúme de um contatinho sem ter nada sério.|O ciúme veio sem contrato.
Eu nunca confundi uma transa boa com estar apaixonado.|A química falsificou o cupido.
Eu nunca recebi uma mensagem safada numa hora completamente errada.|Notificação sem noção.
Eu nunca tive vergonha de admitir uma fantasia.|O segredo não precisa virar tutorial.
Eu nunca procurei um antigo ficante no dia seguinte a um fora.|O plano B recebeu a ligação.
Eu nunca fiquei com alguém e depois tentei esconder dos meus amigos.|A coletiva de imprensa foi cancelada.
Eu nunca comparei dois ficantes na minha cabeça.|Campeonato sem os atletas saberem.
Eu nunca voltei a transar com alguém que me fez passar raiva pra caralho.|A razão perdeu pro desejo.
Eu nunca fiquei sem saber o que falar depois de uma transa.|O expediente encerrou sem reunião.
Eu nunca fui de um date tranquilo pra uma noite que não esperava.|O roteiro mudou de gênero.
Eu nunca achei alguém bonito até a pessoa abrir a boca.|A beleza não veio com legenda.
Eu nunca fiz sexting e depois fiquei morrendo de vergonha de encontrar a pessoa.|O teclado tinha mais coragem.
Eu nunca fiquei nervoso demais pra tomar a iniciativa.|O coração apertou o botão de pausa.
Eu nunca escondi que não curti um beijo.|A avaliação ficou em rascunho.
Eu nunca saí com alguém só porque tava carente e com tesão.|Dois péssimos gerentes de projeto.
Eu nunca tive um crush secreto em alguém que todo mundo achava improvável.|O algoritmo do coração bugou.
Eu nunca pensei em desistir de um rolo por falta de química na cama.|O pacote completo não veio.
Eu nunca levei um fora depois de achar que a noite tinha sido perfeita.|A crítica especializada discordou.
Eu nunca dei uma cantada tão safada que me arrependi de ter mandado.|A coragem chegou antes do filtro.
Eu nunca mandei mensagem pra um ex de madrugada por pura saudade da cama.|O expediente dos ex nunca acaba.
Eu nunca falei que não queria nada sério e fiquei emocionado depois do sexo.|O contrato foi rasgado pelo coração.
Eu nunca tive vergonha do meu próprio histórico amoroso.|O retrospecto precisa de senha.
`,
'conf:0': `
Qual foi a maior cagada que tu fez e deixou outra pessoa levar a culpa?|A defesa começa agora.
Qual amigo já te deu um conselho que tu ignorou e deu merda? Sem nomes.|A consultoria tinha razão.
Qual foi a coisa mais patética que tu fez pra parecer legal?|O marketing pessoal teve prejuízo.
Qual fofoca tu acreditou e depois descobriu que era mentira?|Fake news de boteco.
Qual desculpa mais ridícula tu usou pra escapar de um rolê?|O álibi do século.
Qual foi teu pior momento de inveja?|O coração também faz cagada.
Qual foi a pior coisa que tu fez por orgulho?|O ego aceita recurso?
Qual foi a vez que tu mereceu um fora e só percebeu depois?|A ficha caiu em câmera lenta.
Qual é um defeito teu que os amigos já tiveram que engolir?|Manual de convivência.
Qual foi a pior mentira que tu contou pra si mesmo?|O mentiroso e a vítima eram a mesma pessoa.
`,
'conf:18': `
Qual foi a maior merda que tu fez por tesão?|O juízo não tava escalado.
Qual foi teu maior mico na hora H? Sem nomes.|A comédia não tava no roteiro.
Qual foi a pior desculpa que tu deu depois de transar com alguém?|O departamento jurídico inventou essa?
Qual foi a coisa mais besta que te fez perder o tesão de vez?|Um detalhe derrubou o castelo.
Qual experiência íntima parecia incrível na tua imaginação e foi uma decepção?|Expectativa premium, entrega econômica.
Qual foi tua pior recaída amorosa motivada por desejo?|O ex ganhou mais uma temporada.
Qual foi a mentira mais ridícula que tu contou pra parecer bom de cama?|Publicidade enganosa.
Qual é a maior vergonha que tu já passou tentando ser sexy?|A sedução tropeçou.
Qual situação íntima te fez perceber que precisava conversar melhor sobre o que gosta?|Comunicação antes do espetáculo.
Qual foi a cantada safada mais constrangedora que já te mandaram?|Pode descrever sem reproduzir.
Qual foi o maior climão depois de uma ficada?|O silêncio tinha trilha de suspense.
Qual é a coisa que mais te deixa sem graça numa conversa sobre sexo?|O assunto veio sem manual.
Qual foi o pior date que tu aceitou porque a pessoa era bonita pra caralho?|A estética não salvou o roteiro.
Qual foi a maior mentira que tu contou sobre um ficante?|O release oficial tá em análise.
Qual foi teu pior caso de confundir carência com tesão?|O coração contratou o gerente errado.
`,
'challenge:0': `
60~Faça uma campanha eleitoral pra convencer a mesa de que tu é a pessoa mais enrolada do grupo. Apresente três propostas e responda uma pergunta.|A corrupção de horário é tua plataforma.
45~A mesa escolhe três palavras. Faça um rap de seis versos usando as três, sem ler.|O freestyle não aceita PowerPoint.
45~Faça uma entrevista de emprego pra vaga de amigo que sempre chega atrasado. Convença a mesa com três qualificações.|Recursos humanos perdeu a esperança.
30~Faça uma imitação tua chegando num rolê onde não conhece ninguém. A mesa tem que entender sem explicação.|O modo social foi ativado.
60~Invente uma notícia urgente sobre o sumiço de uma coxinha. Dê manchete, suspeito fictício e desfecho.|A imprensa não poupa salgado.
45~Venda um curso fictício de como sobreviver a um vácuo. Dê três módulos e um slogan.|Coach do abandono.
30~Converse com uma cadeira como se ela tivesse te dado um fora, sem rir.|O mobiliário não te merece.
45~Faça uma música de campanha pra um pombo que quer ser prefeito; invente refrão e promessa.|O eleitorado tem asas.
60~A mesa escolhe um objeto. Venda esse objeto por um milhão de reais com quatro argumentos.|O Shark Tank tá bêbado de criatividade.
30~Faça uma narração esportiva da tua própria chegada atrasada a um encontro.|O replay confirma o atraso.
45~Invente cinco desculpas diferentes pra ter perdido um ônibus sem dizer ônibus, atraso ou trânsito.|A criatividade vai no ponto.
60~Defenda que o abacaxi merece dominar o mundo. Dê três argumentos e responda a duas objeções.|A ONU da frutaria tá reunida.
`,
'challenge:18': `
45~Faça uma propaganda improvisada de um motel imaginário com nome, slogan e três serviços absurdos, sem descrição explícita.|O marketing vai ter que ser muito bom.
30~Imite teu jeito de tentar parecer sexy e falhar. Não pode explicar a cena.|O charme saiu do trilho.
60~Faça uma coletiva de imprensa fictícia explicando um date desastroso. A mesa faz três perguntas.|A assessoria não vai salvar essa.
45~Invente três cantadas safadas de duplo sentido sem direcionar a ninguém da roda.|O cantador de vaga-lume entrou em cena.
60~Venda um curso de como não fazer merda por tesão. Três aulas e um slogan.|O diploma vem depois da terapia.
45~Faça uma narração de futebol sobre um beijo fictício que deu errado. Inclua dois comentários de replay.|O VAR anulou a ficada.
30~Invente uma bio de aplicativo de namoro que só tenha red flags engraçadas. Leia com orgulho.|O algoritmo vai pedir férias.
45~Faça um pedido de desculpa dramático ao teu próprio ego depois de um fora imaginário.|A reconciliação é com o espelho.
60~Crie uma música brega sobre um contatinho que só aparece de madrugada. Cante um refrão e duas estrofes curtas.|O hit do plantão noturno.
45~Encene duas pessoas fictícias discutindo se uma conexão boa na cama salva um date ruim. Faça as duas vozes.|A química prestou depoimento.
30~Imagine que teu crush é uma almofada. Faça a pior cantada possível e reaja ao fora dela.|A rejeição foi fofinha.
60~Apresente uma premiação de maior mico de sedução fictício. Invente três concorrentes e um discurso do vencedor.|O troféu é de vergonha alheia.
45~Faça uma propaganda de perfume que supostamente cura o desespero por contatinho. Termine com um jingle.|O aroma é de autoestima.
45~Invente um diálogo entre teu lado carente e teu lado safado tentando decidir se manda mensagem pro ex.|Dois neurônios em assembleia.
45~Faça um tutorial humorístico de como criar um climão num primeiro date, sem envolver ninguém real.|O manual ensina a fazer tudo errado.
`,
'nofilter:18': `
Qual é a maior red flag que tu ignora quando a pessoa é gostosa?|O radar desligou por motivos estéticos.
Já fingiu que a transa foi do caralho quando foi uma bosta? Por quê?|O crítico ficou calado no cinema.
Se teu último crush te mandasse mensagem agora, tu ia dar moral ou mandar à merda?|O celular virou teste de caráter.
Qual é a coisa mais ridícula que tu já pesquisou por curiosidade sobre sexo?|A aba anônima tem histórias.
Tu prefere uma química absurda sem compromisso ou um namoro perfeito com sexo ruim? Explica.|O coração e o tesão entraram em greve.
Qual é a pior frase que alguém pode falar na hora H?|Uma fala consegue fechar o cinema.
Qual é tua maior insegurança quando tá ficando com alguém?|A autoestima não precisa de plateia.
Qual é a diferença entre uma ficada boa e uma ficada inesquecível pra ti?|A nota não precisa de nomes.
Tem alguma fantasia que tu achava absurda e mudou de opinião?|A curiosidade editou o regulamento.
Qual foi o maior fora que teu ego tomou depois de uma ficada?|A autoestima pediu licença.
Já confundiu conversa safada por mensagem com química pessoalmente? Como foi?|A internet prometeu 5G e entregou nada.
Qual limite num relacionamento tu nunca abriria mão, mesmo com tesão pra caralho?|O desejo não revoga o contrato.
Qual é o maior migué que tu já ouviu de alguém depois de uma transa?|O advogado do contatinho tá criativo.
Qual foi a maior vergonha que tu passou tentando impressionar alguém na intimidade?|O charme virou meme.
O que é pior: alguém que se acha bom de cama demais ou alguém que não escuta feedback?|A arrogância não é habilidade.
Qual é a coisa mais broxante que descobriu sobre um crush?|O pedestal desmontou.
Já quis ficar com alguém que não suportava? O que te atraía?|Rivalidade sem lógica.
Qual foi a maior diferença entre teu papo de pegador e a realidade?|A auditoria de desempenho chegou.
Qual é o tipo de mensagem safada que na tua opinião dá vergonha alheia?|Não precisa reproduzir o crime.
Tu já ficou com saudade de uma pessoa só por causa do sexo? O que fez?|Saudade seletiva é foda.
`,
'likely:0': `
Quem aqui faria uma cagada e ainda daria uma palestra explicando por que tava certo?|O TED Talk do vacilão.
Quem aqui seria capaz de organizar um rolê e esquecer de ir?|O produtor faltou ao próprio espetáculo.
Quem aqui venderia os próprios amigos por um ingresso de show?|A lealdade tem meia-entrada?
Quem aqui seria o primeiro a cair num golpe ridículo?|O estelionato ganhou público-alvo.
Quem aqui faz mais fofoca e depois paga de santo?|A fonte se apresenta como inocente.
Quem aqui seria capaz de pedir desculpa e discutir de novo cinco minutos depois?|O acordo de paz durou pouco.
Quem aqui faria amizade com um desconhecido e esqueceria o próprio bonde?|O networking não perdoa.
Quem aqui inventaria um apelido que ia perseguir alguém por dez anos?|A agência de branding trabalha de graça.
`,
'likely:18': `
Quem aqui mais faria papel de trouxa pra pegar um crush?|A dignidade tem candidato.
Quem aqui mais tem cara de flertar bem por mensagem e travar ao vivo?|O teclado é o cupido.
Quem aqui ia ficar emocionado depois de uma ficada casual?|A trilha romântica já começou.
Quem aqui mais ignoraria uma red flag por achar a pessoa gostosa?|O radar tá no modo avião.
Quem aqui tem mais chance de mandar mensagem pro ex de madrugada?|O plantão sentimental vai abrir.
Quem aqui inventaria uma desculpa horrorosa depois de levar um fora?|O álibi tá pronto.
Quem aqui tem mais cara de aumentar as próprias histórias de pegador?|Estatística de assessoria.
Quem aqui toparia um date ruim só pra descobrir se tem química?|Pesquisa de campo duvidosa.
`,
'flag:0': `
É red flag só procurar os amigos quando precisa de favor?|Amizade por assinatura.
É red flag nunca reconhecer que fez merda numa discussão?|A razão virou propriedade privada.
É red flag reclamar que ninguém chama pro rolê e nunca aceitar convite?|O paradoxo do sumido.
É red flag contar os segredos de um amigo pra ganhar moral com outro?|A fofoca cobra juros.
É red flag tratar mal quem trabalha atendendo o público?|O caráter aparece na fila.
É red flag fazer piada pesada com os outros e não aguentar zoação?|O escudo do engraçadão.
`,
'flag:18': `
É red flag se gabar da intimidade de antigos ficantes?|Currículo não é fofoca autorizada.
É red flag só aparecer quando tá com tesão e sumir depois?|Atendimento por demanda.
É red flag achar que ciúme é prova de amor mesmo sem compromisso?|Contrato unilateral.
É red flag comparar o desempenho na cama com o de um ex?|Relatório que ninguém pediu.
É red flag não respeitar quando alguém muda de ideia sobre ficar?|Consentimento não é assinatura vitalícia.
É red flag só falar de sexo num encontro e não querer conversar de outro assunto?|O repertório veio com uma faixa.
É red flag mentir sobre querer compromisso pra conseguir pegar alguém?|O anúncio escondeu o preço.
É red flag dizer que todas as experiências íntimas ruins foram culpa da outra pessoa?|A autocrítica saiu do grupo.
`,
'tribunal:0': `
Tu é acusado de mandar um áudio de oito minutos pra contar uma fofoca de duas frases. Se defende em 30 segundos.|O júri exige a versão resumida.
Tu é acusado de falar "tô chegando" ainda de pijama. Se defende em 30 segundos.|O relógio é testemunha.
Tu é acusado de comer a última fatia e deixar a caixa vazia na geladeira. Se defende em 30 segundos.|A prova material sumiu.
Tu é acusado de dar um conselho ruim e dizer depois que sempre soube que ia dar merda. Se defende em 30 segundos.|O histórico do consultor vai ser aberto.
Tu é acusado de inventar compromisso pra escapar de um amigo e aparecer no story de outro rolê. Se defende em 30 segundos.|O story é evidência.
`,
'tribunal:18': `
Acusação fictícia: tu jurou que superou o ex, mas foi atrás dele por tesão. Se defende em 30 segundos.|O histórico emocional depõe.
Acusação fictícia: tu disse que era pegador e travou na primeira cantada. Se defende em 30 segundos.|A defesa pode alegar propaganda enganosa.
Acusação fictícia: tu aceitou um date só pela beleza e ignorou todas as red flags. Se defende em 30 segundos.|O júri quer saber do teu critério.
Acusação fictícia: tu mandou mensagem safada e fingiu que era piada quando levou fora. Se defende em 30 segundos.|A perícia encontrou o migué.
Acusação fictícia: tu prometeu que não ia se emocionar e ficou com ciúme no dia seguinte. Se defende em 30 segundos.|O coração não assinou o acordo.
`,
'lie:0': `
Conta uma história real ou inventada sobre um rolê em que tu foi parar por engano.|O mapa pode estar mentindo.
Conta um caso real ou inventado em que tu enganou alguém sem querer.|O detetive vai sofrer.
Conta uma história real ou inventada sobre uma compra idiota que deu muito errado.|A nota fiscal vai depor?
Conta um mico real ou inventado que envolva confundir duas pessoas.|Identidade trocada.
Conta um caso real ou inventado em que uma fofoca se espalhou mais rápido que tu esperava.|A fonte tá sob sigilo.
`,
'lie:18': `
Conta uma história real ou inventada sobre um date com um final inacreditável.|A plateia vai investigar a química.
Conta um mico íntimo real ou inventado, sem nomes ou detalhes gráficos.|O roteiro pode ser ficção.
Conta uma história real ou inventada sobre uma cantada que saiu muito errada.|O crime foi contra a sedução.
Conta um caso real ou inventado de uma mensagem safada enviada na pior hora.|O celular tem álibi?
Conta uma história real ou inventada de uma recaída que virou uma merda.|O passado quer novo episódio.
`,
'three:0': `
Conta duas verdades e uma mentira sobre coisas idiotas que tu fez pra economizar dinheiro.|O contador vai desconfiar.
Conta duas verdades e uma mentira sobre mentiras pra escapar de rolês.|O GPS não confirma.
Conta duas verdades e uma mentira sobre teus piores micos de escola ou faculdade.|O histórico escolar não mostra isso.
Conta duas verdades e uma mentira sobre confusões que tu causou sem querer.|A bagunça tem versões.
Conta duas verdades e uma mentira sobre compras que tu se arrependeu de fazer.|O extrato pode desmentir.
`,
'three:18': `
Conta duas verdades e uma mentira sobre dates que terminaram de um jeito inesperado.|O cupido precisa de detetive.
Conta duas verdades e uma mentira sobre teus maiores micos de flerte.|A vergonha tem três suspeitos.
Conta duas verdades e uma mentira sobre coisas que te fizeram perder o tesão.|Uma das broxadas é fake.
Conta duas verdades e uma mentira sobre recaídas amorosas.|Qual ex nunca recebeu a mensagem?
Conta duas verdades e uma mentira sobre situações íntimas engraçadas que topar contar.|O enredo pode surpreender.
`,
'duel:0': `
45~Cada rival vende uma caneta imaginária por dez mil reais: três argumentos e um slogan. A mesa escolhe a melhor venda.|Wall Street de papelaria.
30~Cada rival inventa a pior desculpa pra chegar três horas atrasado. A mesa escolhe a mais criativa.|Campeonato de álibi.
45~Cada rival faz um rap de quatro versos sobre uma batata apaixonada. A mesa escolhe o melhor.|Batalha de tubérculos.
45~Cada rival faz uma narração de futebol sobre alguém lavando louça. Quem divertir mais vence.|O campeonato da pia.
30~Cada rival cria três nomes de bandas horríveis e um refrão. A mesa escolhe o melhor.|O festival do mau gosto.
`,
'duel:18': `
45~Cada rival cria uma propaganda de motel fictício, com slogan e uma promoção absurda. A mesa escolhe a melhor.|O prêmio é de publicidade duvidosa.
30~Cada rival improvisa três cantadas de duplo sentido para um objeto. A mesa escolhe a mais engraçada.|A cadeira tem dois pretendentes.
45~Cada rival inventa uma desculpa fictícia pra um date ter sido um desastre. A melhor ganha.|O tribunal dos contatinhos.
45~Cada rival cria e apresenta uma bio de namoro tão ruim que dá vontade de rir. A mesa escolhe a pior.|O algoritmo vai bloquear os dois.
60~Cada rival faz uma música de saudade de um ficante fictício que só aparece de madrugada. A mesa escolhe o melhor refrão.|Duelo de sofrência.
`,
'prefer:0': `
Ter que pedir desculpa sabendo que tu tá certo~descobrir que tava errado depois de discutir por uma hora|O orgulho vai sangrar de qualquer jeito.
Ser lembrado pelo pior mico da tua vida~nunca mais poder contar a tua melhor história|Reputação contra audiência.
Ter um amigo sincero demais~um amigo que passa pano pra absolutamente tudo|A amizade tem dois modos ruins.
Ser sempre a pessoa que organiza os rolês~nunca poder escolher onde o grupo vai|O poder tem uma fatura.
Saber tudo que já falaram mal de ti~nunca descobrir quem é falso contigo|Conhecimento também dá trabalho.
`,
'prefer:18': `
Ter química absurda na cama e zero papo~ter papo perfeito e nenhuma química sexual|O pacote veio dividido.
Levar um fora sincero~ficar sendo enrolado por três meses|A dor tem plano de pagamento.
Descobrir que teu crush te achava péssimo de beijo~descobrir que nunca teve interesse em ti|O ego quer fechar os olhos.
Namorar alguém que sempre fala de sexo~alguém que nunca conversa sobre intimidade|O volume ideal não veio de fábrica.
Assumir que ficou emocionado depois de uma transa~fingir desapego e perder a chance de falar a real|O coração quer prestar depoimento.
Receber uma mensagem safada na pior hora~mandar uma mensagem safada e levar um vácuo eterno|O celular ganhou dois jeitos de ferrar contigo.
Saber qual foi a opinião sincera do teu último ficante~nunca mais descobrir por que o rolo acabou|O feedback pode doer.
Ter o beijo perfeito com um date chato pra caralho~um date maravilhoso com um beijo péssimo|O cupido montou combos errados.
`,
'kiss:0': `
Quem manda áudio de dez minutos~Quem sempre atrasa~Quem nunca racha a conta|O trio do rolê problemático.
Quem faz piada ruim~Quem fala demais~Quem ri em hora errada|O stand-up tá lotado.
Quem é leal mas sincero demais~Quem é divertido mas irresponsável~Quem é certinho mas chato|A embalagem não é perfeita.
Quem esquece aniversários~Quem dá presente ruim~Quem aparece só pela comida|A festa foi sabotada.
Quem vive de fofoca~Quem guarda rancor~Quem nunca admite o erro|A reunião de condomínio amoroso.
`,
'kiss:18': `
Quem beija bem mas conversa mal~Quem conversa bem mas beija mal~Quem flerta com todo mundo|O beijo virou critério técnico.
Quem só aparece quando tá com tesão~Quem se emociona no primeiro date~Quem fala do ex sem parar|O trio da confusão sentimental.
Quem tem vergonha de flertar~Quem canta todo mundo~Quem só tem coragem por mensagem|A sedução veio em três versões.
Quem tem química contigo mas não quer compromisso~Quem quer namorar mas não tem química~Quem nem sabe o que quer|A definição de relacionamento tá em reunião.
Quem é atraente mas arrogante~Quem é divertido mas ciumento~Quem é carinhoso mas enrolado|A escolha não veio fácil.
`,
'cancel:0': `
Defenda por 30 segundos que pizza fria deveria ser servida em restaurante caro.|Gourmetizar o desastre é arte.
Defenda por 30 segundos que mandar áudio de dez minutos deveria ser considerado podcast.|O Spotify recebe a proposta.
Defenda por 30 segundos que chegar atrasado é uma habilidade social.|O relógio vai processar.
Defenda por 30 segundos que todo grupo deveria ter um amigo que conta fofoca com péssima memória.|A imprensa da resenha é confusa.
Defenda por 30 segundos que dormir no meio do filme é a melhor forma de assistir.|A crítica cinematográfica cochilou.
`,
'cancel:18': `
Defenda por 30 segundos a opinião fictícia de que flertar mal deveria ser um esporte olímpico.|Medalha de ouro no mico.
Defenda por 30 segundos que todo date ruim deveria render um cupom de desconto pro próximo.|O cupido abriu SAC.
Defenda por 30 segundos que um beijo ruim merece avaliação de uma estrela, sem citar ninguém.|O Google Maps da ficada voltou.
Defenda por 30 segundos que cantadas de duplo sentido deveriam ser matéria de faculdade.|A banca não tá preparada.
Defenda por 30 segundos que contatinhos de madrugada deveriam ter horário comercial.|O plantão do tesão perdeu o adicional.
`,
'cheat:0': `
Num namoro exclusivo, esconder conversa romântica com um ex é traição ou não?|O histórico de mensagens entrou na audiência.
Combinar exclusividade e continuar usando aplicativo de namoro em segredo é traição ou não?|O perfil ficou solteiro no sistema.
Dar esperança pra outra pessoa enquanto namora é traição ou não?|O cupido tá trabalhando em dois turnos.
Fingir estar solteiro numa viagem pra receber atenção é traição ou não?|O status perdeu o passaporte.
Apagar um flerte porque sabe que quebraria o combinado é traição ou não?|O botão apagar não limpa a intenção.
`,
'cheat:18': `
Num namoro exclusivo, trocar mensagem safada com outra pessoa sem combinar é traição ou não?|A conversa cruzou qual limite?
Beijar alguém numa festa depois de prometer exclusividade é traição ou não?|A festa não assina contrato novo.
Manter um contatinho em segredo só pra ter opção de sexo é traição ou não?|O banco de reservas tá em julgamento.
Ter uma fantasia privada com outra pessoa, sem agir nem flertar, é traição ou não?|A discussão entrou no pensamento.
Trocar fotos íntimas próprias com outro adulto sem contar ao parceiro, num relacionamento exclusivo, é traição ou não?|O combinado precisa ser levado a sério.
Voltar a conversar com um ex com intenção de transar, sem chegar a encontrar, é traição ou não?|O desejo virou planejamento.
`,
'price:0': `
Quanto tu cobraria pra fazer um stand-up de dois minutos sobre teus maiores micos?|O cachê inclui terapia?
Quanto tu cobraria pra fazer uma apresentação de cinco minutos defendendo que tu é o pior cozinheiro do mundo?|A crítica gastronômica paga?
Quanto tu cobraria pra improvisar uma música sobre o teu maior defeito na frente dos amigos?|Direitos autorais da vergonha.
Quanto tu cobraria pra passar um rolê inteiro falando como narrador de futebol?|O salário de comentarista vem por fora.
Quanto tu cobraria pra vender um objeto inútil numa feira fictícia?|O patrimônio tá em avaliação.
`,
'price:18': `
Quanto tu cobraria pra encenar teu pior mico de sedução sem citar ninguém?|A bilheteria talvez compense.
Quanto tu cobraria pra apresentar um anúncio fictício de motel na frente dos amigos?|O orçamento de marketing tá aberto.
Quanto tu cobraria pra fazer um roast de si mesmo sobre tua vida amorosa?|O cachê do próprio cancelamento.
Quanto tu cobraria pra cantar uma música brega sobre um contatinho inventado?|Sofrência tem tabela de show.
Quanto tu cobraria pra dar uma palestra fictícia sobre como não ser trouxa por tesão?|O palestrante conhece o assunto?
`,
'twist:0': `
Conta o maior vacilo que tu já cometeu com um amigo.~Agora conta o que ele diria se pudesse completar a história.|A versão do diretor vai sair.
Conta a maior mentira que já rolou num grupo teu.~Qual detalhe fez a mentira desmoronar?|A prova tava escondida.
Conta a pior decisão que tu tomou num rolê.~Quem te avisou que ia dar merda?|O oráculo tinha razão.
Conta uma vez que tu levou fama de algo injustamente.~Agora conta se teve alguma parte que foi tua culpa.|A perícia não acabou.
Conta o maior mico que tu já tentou disfarçar.~O que faria diferente se a cena se repetisse?|A segunda temporada merece roteiro melhor.
`,
'twist:18': `
Conta uma vez que um crush te fez de trouxa.~Agora conta qual red flag tu ignorou de propósito.|O flashback mostrou o aviso.
Conta como foi um date que começou perfeito.~Agora conta em que momento tu perdeu o tesão.|O plot romântico mudou de gênero.
Conta a maior cagada que fez tentando impressionar alguém que queria pegar.~A pessoa chegou a perceber ou tu inventou uma versão?|A campanha publicitária teve buracos.
Conta uma recaída amorosa que te surpreendeu.~O que tu queria de verdade: carinho, atenção ou sexo?|A audiência pede sinceridade.
Conta uma situação íntima engraçada que topar compartilhar.~Qual detalhe deixou tudo ainda mais vergonhoso, sem expor ninguém?|O making-of pode ser mais engraçado.
`,
'rules:0': `
Não pode falar "mano".|O vocabulário vai sentir falta.
Não pode começar frase com "tipo".|A introdução padrão foi banida.
Não pode dizer "não" duas vezes seguidas.|Sem metralhadora de negação.
Não pode apontar com o dedo pras outras pessoas.|O dedo perdeu a carteira de habilitação.
Não pode falar o nome de outro jogador.|Apelidos improvisados entraram no chat.
Não pode usar a palavra "literalmente".|O exagero perdeu o uniforme.
Não pode repetir a última palavra que alguém falou.|A mesa não é karaokê.
Não pode responder uma pergunta com outra pergunta.|O filósofo ficou sem saída.
`,
'rules:18': `
Não pode falar "ex".|O passado entrou no modo silencioso.
Não pode falar "tesão".|O desejo ficou sem substantivo.
Não pode dizer "contatinho".|A agenda sentimental tá em sigilo.
Não pode falar "crush".|O cupido precisa de novo nome.
Não pode usar a palavra "sexo".|O assunto precisa de criatividade.
Não pode dizer "beijo".|O dicionário vai ter que improvisar.
`
};

// Additional individually reviewed cards, not mechanically recombined.
const V75_EXTRA={
'Proibidão +18:18': `
Eu nunca tive vontade de pedir desculpa por um beijo ruim meu.|A técnica precisa de manutenção.
Eu nunca perdi a coragem depois de marcar um encontro só pra transar.|A valentia não chegou ao local.
Eu nunca me senti usado depois de uma ficada.|O recibo emocional ficou pendente.
Eu nunca me arrependi de revelar uma fantasia pra alguém.|O segredo saiu sem autorização do ego.
Eu nunca inventei que tinha saído com alguém pra causar inveja.|O ficante imaginário teve agenda cheia.
Eu nunca tive vontade de fugir de um date porque a conversa só tinha putaria.|O papo tinha uma única marcha.
Eu nunca quis que um ficante sumisse e depois fiquei procurando a pessoa.|O coração desbloqueou sem permissão.
Eu nunca me senti mal por dar um fora em alguém que eu gostava, mas não desejava.|O carinho não manda no tesão.
Eu nunca comparei um date com uma cena de filme e fiquei decepcionado.|Hollywood prometeu demais.
Eu nunca me senti atraído por alguém só depois que descobri que era inacessível.|O desejo adora uma placa de proibido.
Eu nunca fingi estar dormindo pra não ter uma conversa constrangedora depois de uma ficada.|Modo avião presencial.
Eu nunca fiquei puto com um amigo que pegou alguém que eu queria pegar.|O ciúme tentou virar regra do grupo.
Eu nunca recebi uma cantada tão direta que fiquei sem reação.|O cérebro ficou carregando.
Eu nunca escondi de um ficante que tava gostando demais dele.|O coração trabalhou disfarçado.
Eu nunca achei que uma pessoa tinha interesse sexual e interpretei tudo errado.|O tradutor das indiretas falhou.
Eu nunca tive curiosidade de ficar com alguém de um tipo completamente diferente do meu.|O algoritmo quebrou o padrão.
Eu nunca fiquei frustrado porque a química que eu sentia não era recíproca.|Só um lado da reação funcionou.
Eu nunca tive vergonha de comprar algo íntimo numa loja.|O caixa não tava julgando teu romance.
Eu nunca senti que tava me esforçando demais pra parecer experiente na cama.|O currículo devia ter uma versão honesta.
Eu nunca inventei uma história romântica pra esconder que só queria uma ficada.|O romance entrou como cláusula falsa.
Eu nunca quis repetir uma ficada que a outra pessoa já tinha esquecido.|O replay só tava disponível de um lado.
Eu nunca me peguei pensando num ficante durante um encontro com outra pessoa.|A cabeça tinha outro compromisso.
Eu nunca fiquei tão nervoso com um beijo que esqueci até o que ia falar.|O vocabulário tirou folga.
Eu nunca aceitei ficar com alguém só pra não me sentir rejeitado.|A carência não é negociadora imparcial.
`,
'conf:18': `
Qual foi a pior fofoca sobre tua vida amorosa que já voltou pra ti?|O boomerang da putaria.
Qual foi o momento em que tu percebeu que tava querendo uma pessoa muito mais do que ela te queria?|O desequilíbrio apareceu na planilha.
O que tu achava normal na hora de flertar e hoje considera uma red flag tua?|Atualização do sistema afetivo.
Qual foi a vez em que tu sentiu vergonha de não saber o que dizer depois de um beijo?|O silêncio ganhou microfone.
Qual foi a maior decepção que veio depois de uma conversa safada promissora?|A pré-venda foi cancelada.
Já descobriu que um crush era muito diferente do que tu imaginava na intimidade? O que te surpreendeu?|A realidade não leu teu roteiro.
Qual foi a situação amorosa em que teu ciúme mais passou do ponto?|O sensor de ameaça tava desregulado.
Qual foi a coisa mais brega que tu fez pra tentar ganhar um beijo?|O romantismo saiu do karaokê.
`,
'challenge:0': `
45~A mesa escolhe um animal. Faça um discurso convencendo todo mundo de que ele devia comandar a resenha.|O candidato não tem CPF.
45~Dê uma entrevista como dono de uma empresa que só fabrica desculpas ruins. Responda três perguntas sem rir.|A firma tá cheia de clientes.
60~Invente uma história de suspense sobre uma meia desaparecida em quatro cenas. A mesa escolhe o suspeito.|O mistério do cesto de roupa.
30~Faça uma propaganda de uma pizzaria onde tudo dá errado. Termine com um slogan que faça a mesa rir.|A crítica gastronômica não perdoa.
45~Defenda que todo mundo devia receber um prêmio por sua pior mania. Dê três argumentos.|O prêmio é um choque de realidade.
30~Diga quatro utilidades absurdas de uma colher e demonstre uma sem usar nada.|A engenharia de boteco tá contratando.
45~A mesa escolhe duas palavras sem relação. Invente uma cantiga com ambas e três rimas.|O produtor musical ficou sem orçamento.
45~Faça uma imitação de um comentarista narrando uma discussão fictícia por causa de uma vaga no sofá.|O sofá é o estádio.
`,
'challenge:18': `
45~Invente um trailer de comédia romântica em que o protagonista é péssimo de flerte. Dê título e três cenas engraçadas.|A classificação é vergonha alheia.
45~Faça um comercial de um aplicativo imaginário que detecta carência. Invente três funções e um preço.|O plano premium evita textão.
30~Invente cinco nomes de drinks fictícios inspirados em desculpas de contatinho, sem consumir nada.|O cardápio do migué.
45~Interprete um especialista que tenta explicar por que amar o ex de madrugada dá merda. Use três argumentos absurdos.|O congresso do coração tá atrasado.
30~Crie um horóscopo ridículo que prevê um date desastroso. Use três signos inventados.|Mercúrio perdeu o respeito.
45~Crie uma serenata cômica de quatro versos pedindo a devolução da tua dignidade depois de um fora.|O coração desafinou.
60~Apresente o lançamento de um manual fictício de beijos ruins. Dê três capítulos e um slogan, sem demonstrações íntimas.|O mercado editorial tá desesperado.
45~Improvise uma apresentação estilo reality show de três contatinhos fictícios cheios de migué.|O patrocinador é a carência.
30~Crie cinco frases que seriam péssimas pra uma bio de namoro e leia sem rir.|O algoritmo vai dar desmatch.
60~Faça um documentário narrado sobre um flerte imaginário que fracassou. Inclua introdução, duas reviravoltas e final.|A natureza da sedução é cruel.
`,
'nofilter:18': `
Qual tipo de conversa sexual tu acha que dá mais vergonha do que tesão?|A cantada entrou pela porta errada.
O que tu já fez pra esconder que tava morrendo de vontade de pegar alguém?|A dissimulação fez estágio.
Tu já ficou com vergonha de admitir que tava sem vontade de transar? Por quê?|Desejo não tem obrigação de bater ponto.
Qual coisa te faz perceber que uma pessoa tá mais preocupada com o próprio ego do que com o sexo?|A plateia não é figurante.
Qual é a mentira mais comum que a galera conta pra parecer desapegada depois de uma ficada?|O modo durão é cheio de bugs.
Qual foi a opinião sobre sexo que tu mudou depois de crescer?|O manual antigo perdeu validade.
Qual é pior: ficante que não respeita teu espaço ou ficante que desaparece sem explicar?|O problema tem dois CEPs.
Na tua opinião, o que faz uma cantada safada ser engraçada em vez de escrota?|O contexto faz diferença pra caralho.
Qual foi o tipo de situação que te deixou tão sem graça que nem conseguiu flertar?|O coração apertou mute.
Se pudesse apagar uma vergonha de um date da tua memória, qual seria?|O arquivo pede exclusão definitiva.
`,
'likely:18': `
Quem aqui tem mais chance de criar uma expectativa enorme com um ficante que mal conhece?|O romance começou no trailer.
Quem aqui ia dar um fora e depois ficar stalkeando por arrependimento?|O cupido pediu revisão.
Quem aqui mais parece capaz de contar um mico íntimo rindo da própria desgraça?|O stand-up tem protagonista.
Quem aqui teria mais dificuldade de admitir que não gostou de um beijo?|O crítico perdeu a voz.
`,
'flag:18': `
É red flag usar a quantidade de pessoas que pegou como se fosse troféu?|O campeonato não tem tabela.
É red flag deixar alguém acreditar que existe exclusividade só pra manter o contato?|A letra miúda virou armadilha.
É red flag insistir em papo safado quando a outra pessoa claramente mudou de assunto?|O sinal de pare ficou gigante.
É red flag fazer piada com a insegurança íntima de um parceiro?|O humor perdeu a noção.
`,
'prefer:18': `
Ficar com alguém que flerta bem mas nunca marca encontro~Alguém que marca encontro mas não sabe flertar|O calendário ou a conversa?
Ter que explicar um mico de flerte pros amigos~Ter que admitir que interpretou uma indireta completamente errado|A vergonha escolhe a pauta.
Ter um crush que vive de migué~Ter um crush sincero que diz não sentir química|A verdade pode economizar tempo.
Ser muito bom de papo e péssimo em encontros~Ser meio tímido no papo e ótimo pessoalmente|O trailer não é a obra.
`
};
for(const [k,v] of Object.entries(V75_EXTRA))V75_SELECTION[k]+="\n"+v.trim()+"\n";
const V75_QUIZ = `
t293|A astronomia chegou na resenha.
t294|Agora o tamanho importa, no espaço.
t295|A proximidade do Sol virou questão.
t296|Joalheria interplanetária.
t297|Essa dá pra responder olhando pro céu.
t299|A biologia cardíaca entrou no jogo.
t300|A aula de biologia não foi em vão.
t303|O corpo inteiro é pista.
t304|Geografia com escala mundial.
t305|O mapa-múndi saiu da gaveta.
t307|Frio até no enunciado.
t310|Turismo arqueológico sem passagem.
t311|Essa construção dá uma voltinha enorme.
t312|Um cartão-postal monumental.
t315|O músico da mesa está sob pressão.
t316|O tabuleiro não cabe na calculadora mental?
t317|Xadrez sem mexer as peças.
t318|O comentarista da mesa não pode vacilar.
t321|O narrador gritou em inglês.
t322|Um set de conhecimento esportivo.
t323|A aula de literatura tá cobrando presença.
t324|O detetive ficou famoso demais.
t325|O livro é pequeno, a dúvida é grande.
t326|O museu virou sala de prova.
t327|Noite de arte em vez de rolê.
t328|O quadro tem história.
t329|História nacional sem consulta.
t330|Datas que o caderno deveria ter guardado.
t331|Primeiro lugar na fila presidencial.
t332|A arte brasileira teve uma semana decisiva.
t334|A planta tá fazendo a parte dela.
t336|Química sem laboratório.
t338|Não vale olhar o termômetro.
t339|A física veio com força.
t340|A energia da mesa tá sendo testada.
t341|Potência máxima do cérebro.
t343|O copo d'água tem um segredo químico.
t345|O tempero saiu da cozinha pra prova.
t348|Conta os lados mentalmente.
t349|O esquadro tá escondido.
t350|Gira essa ideia na cabeça.
t352|Os antigos romanos fiscalizam.
t356|A tabuada tá esperando resposta.
t359|A língua portuguesa veio cobrar.
t364|O pessoal de TI não tem desculpa.
t366|A web também precisa de estilo.
t369|A memória do computador virou assunto.
t373|A vegetação brasileira quer atenção.
t374|A pista tá na paisagem.
t375|O mapa do Nordeste apareceu.
t377|Voar não é exclusividade das aves.
t378|Biologia com bolsa de estudo.
t379|Nem toda ave decola.
t380|O oceano guarda mamíferos.
t382|O petisco mexicano entrou na festa.
t383|A cozinha árabe virou quiz.
t384|Geografia gastronômica.
t385|A discussão de pizza ficou séria.
t387|A história do Brasil voltou ao menu.
t389|A história andina tá na roda.
t390|A linha do tempo não mente.
t392|O vapor tá mudando de fase.
quiz-v62-0083|Corrida sem tênis.
quiz-v62-0086|Câmbio internacional sem sair da cadeira.
quiz-v62-0088|A língua do vizinho entrou no jogo.
quiz-v62-0089|A tabela periódica tá valendo ouro.
quiz-v62-0091|A pirâmide não respondeu por você.
quiz-v62-0096|Só a matemática decide.
quiz-v62-0099|A viagem agora é lusófona.
quiz-v62-0100|O metal não tá sólido nessa história.
quiz-v62-0103|A abertura olímpica virou prova.
quiz-v62-0104|O calendário tá na memória?
quiz-v62-0109|A aula de pintura voltou.
quiz-v62-0110|Não vale abrir o navegador pra descobrir.
quiz-v62-0111|Olha pro universo, não pro celular.
quiz-v62-0112|O pódio tem uma história antiga.
quiz-v62-0113|Mais um símbolo pra decifrar.
quiz-v62-0115|Um passo para o quiz, um salto para a resenha.
`;
const V75_AUDIT = (()=>{
 const banks={questions:QUESTIONS,conf:CONFESSIONS,challenge:CHALLENGES,quiz:TRIVIA,...V5_BANKS};
 const old=Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,{count:b.length,comments:new Set(b.map(q=>q.comment)).size,families:new Set(b.map(q=>q.v72Family)).size}]));
 const templates=Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,b.slice()]));
 const next=Object.fromEntries(Object.keys(banks).map(k=>[k,[]]));
 const seenText=new Set(),seenComment=new Set();
 function register(k,q){
   if(seenText.has(q.text)||seenComment.has(q.comment))throw Error('Repeated curated text or comment: '+q.id);
   seenText.add(q.text);seenComment.add(q.comment);next[k].push(q);
 }
 for(const [key,list] of Object.entries(V75_SELECTION)){
   const [label,a]=key.split(':'),age=Number(a),k=Object.hasOwn(banks,label)?label:'questions';
   const base=templates[k].find(q=>q.ageRating===age&&(k!=='questions'||q.category===label));
   if(!base)throw Error('Missing base '+key);
   let j=0;
   for(const line of list.trim().split('\n')){
     if(!line.trim())continue;
     let [prompt,comment]=line.trim().split('|');if(!prompt||!comment)throw Error('Missing commentary '+key);
     const slug=k==='questions'?label.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').toLowerCase():k;
     const id='v75-'+slug+'-'+age+'-'+(++j);
     const q={...base,id,comment,ageRating:age,stem:id,v72Quality:3,v72Family:id,v7Family:id,v74Reviewed:true,v74Strong:true,v73Authored:true,v72Curated:true,v75Approved:true};
     // One authored card, one distinct intent; no template expansion.
     if(k==='challenge'||k==='duel'){const [seconds,text]=prompt.split('~');q.seconds=Number(seconds);prompt=text;q.v72Format=k+'-'+j}
     if(k==='prefer'){q.options=prompt.split('~');prompt='Tu prefere '+q.options[0][0].toLowerCase()+q.options[0].slice(1)+' ou '+q.options[1][0].toLowerCase()+q.options[1].slice(1)+'?'}
     if(k==='kiss'){q.options=prompt.split('~');prompt='Beija, casa ou bloqueia: '+q.options.join(' / ')+'.'}
     if(k==='twist'){const [text,second]=prompt.split('~');prompt=text;q.options=[second]}
     if(k==='questions'){q.category=label;q.intensity=age===18?3:label==='Aquecimento'?1:label==='Caos'?3:2}
     Object.assign(q,{text:prompt,shortText:prompt,v72Text:prompt});
     register(k,q);
   }
 }
 for(const line of V75_QUIZ.trim().split('\n')){
   const [id,comment]=line.split('|');const q=templates.quiz.find(q=>q.id===id);if(!q)throw Error('Quiz missing '+id);
   register('quiz',{...q,comment,v75Approved:true});
 }
 const stats={};for(const [k,bank] of Object.entries(banks)){
   const approved=next[k];if(!approved.length)throw Error('Empty bank '+k);
   // Keep retired IDs in existing lookup maps for saved matches and undo/history.
   bank.splice(0,bank.length,...approved);
   const lookup=k==='questions'?qMap:k==='conf'?cMap:k==='challenge'?dMap:k==='quiz'?tMap:v72SpecialMap;
   for(const q of approved)lookup.set(q.id,q);
   stats[k]={before:old[k].count,formerFamilies:old[k].families,formerComments:old[k].comments,approved:approved.length,adult:approved.filter(q=>q.ageRating===18).length,retired:old[k].count-approved.filter(q=>templates[k].some(x=>x.id===q.id)).length};
 }
 return {processed:Object.values(old).reduce((n,x)=>n+x.count,0),approved:Object.values(next).reduce((n,x)=>n+x.length,0),adult:Object.values(stats).reduce((n,x)=>n+x.adult,0),uniqueComments:seenComment.size,stats};
})();
