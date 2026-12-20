"""Baralho Sem Filtro: perguntas diretas, sem contexto aleatório."""
import json, random
from pathlib import Path
p=Path("dist/data-v5.js")
bank=json.loads(p.read_text().split("=",1)[1].rstrip().rstrip(";"))
original=bank["nofilter"]
raw=r"""
Já transou com alguém e se arrependeu antes mesmo de ir embora?|A vontade passa, a cagada fica.
Já ficou com alguém só porque tava com tesão e mais nada?|O coração nem foi convidado.
Qual foi a maior merda que você fez por uma transa?|Quero ver defender essa.
Já fingiu que gostou do sexo pra não deixar a pessoa mal?|Oscar de melhor atuação.
Já deu um fora em alguém porque o beijo era uma merda?|A boca tava de greve.
Já se pegou pensando no ex depois de ficar com outra pessoa?|Presente com saudade do passado.
Já teve tesão por alguém que você não suporta?|O corpo e a cabeça brigando.
Já voltou pro ex sabendo que ia se foder de novo?|O erro vinha com manual de instruções.
Já teve uma paquera secreta por alguém do seu grupo de amigos?|O grupo ficou pequeno demais.
Já ficou com duas pessoas na mesma noite e escondeu uma da outra?|Agenda lotada, caráter em falta.
Já foi embora de um date porque a pessoa te broxou?|Nem a sobremesa salvou.
Qual foi a desculpa mais descarada que você deu pra não transar?|Dor de cabeça é patrimônio nacional.
Já se apaixonou por alguém que só queria te comer?|O contrato era outro.
Já ficou com alguém só pra esquecer o ex?|Tapa-buraco emocional.
Já fingiu que era desapegado e virou um emocionado?|O personagem não durou uma semana.
Já teve vontade de pegar alguém comprometido, mesmo sabendo que não ia rolar?|O proibido fez propaganda.
Já deu esperança pra alguém só pra ter contatinho garantido?|Banco de reserva é no futebol, porra.
Qual foi a maior mentira que você contou pra pegar alguém?|O currículo veio adulterado.
Já escondeu um ficante porque tinha vergonha de assumir?|Relacionamento em modo anônimo.
Já confundiu tesão com amor e quebrou a cara?|O cupido vendeu gato por lebre.
Já se arrependeu de não ter ficado com alguém quando teve chance?|A oportunidade não manda segundo aviso.
Já recebeu uma mensagem safada e mostrou pros amigos sem mostrar quem mandou?|O grupo virou consultoria.
Qual foi a maior vergonha que você passou tentando seduzir alguém?|O charme tirou folga.
Já perdeu o tesão quando viu como a pessoa tratava os outros?|Bonito por fora, insuportável por dentro.
Já ficou com alguém que beijava mal só porque era gostoso?|A beleza fazendo hora extra.
Já achou que ia ter uma noite incrível e foi uma merda?|O trailer enganou.
Já foi a segunda opção de alguém e aceitou mesmo assim?|A autoestima saiu sem avisar.
Já prometeu que nunca mais ia voltar e voltou na mesma semana?|A promessa tinha prazo de validade.
Já quis pegar alguém que seu amigo já pegou?|O histórico do grupo pesa.
Qual a pior coisa que alguém poderia falar durante uma transa?|Uma frase e acabou o clima.
Já ficou com uma pessoa e torceu pra ela não contar pra ninguém?|Arquivo confidencial.
Já tomou um fora depois de achar que tava com tudo garantido?|A confiança tava no talo.
Já fez charme dizendo que não queria e depois correu atrás?|O jogo virou contra você.
Já se meteu num rolo com alguém só por carência?|A carência fez o contrato.
Já mandou mensagem pro ex só porque tava com saudade de beijar?|Saudade seletiva.
Já teve uma amizade colorida que virou uma puta confusão?|O combinado não sobreviveu.
Já percebeu que era só um contatinho de madrugada?|Plantão afetivo.
Já ficou com alguém que dizia estar solteiro e depois descobriu que era mentira?|O relacionamento tava no modo invisível.
Já ficou com alguém e percebeu que a pessoa tava pensando no ex?|Dois corpos e três pessoas na história.
Já fez uma declaração de amor e depois se arrependeu pra caralho?|O textão não aceita devolução.
Qual foi o pior beijo que você já deu ou recebeu?|O beijo merecia reembolso.
Já saiu com alguém que parecia muito melhor nas fotos?|Filtro trabalhando CLT.
Já fingiu estar dormindo pra fugir de uma conversa com ficante?|Atuação horizontal.
Já acordou pensando que tinha feito uma cagada na noite anterior?|A memória veio cobrar.
Já ficou com alguém por pena?|Caridade tem seus limites.
Já saiu com alguém sem querer nada sério e deixou a pessoa acreditar no contrário?|A transparência faltou na reunião.
Já teve ciúme de alguém que nem era seu namorado?|Fiscal de relacionamento inexistente.
Já trocou uma pessoa incrível por uma que só te dava problema?|O gosto pela desgraça.
Já ficou com alguém pra fazer ciúme no ex?|O terceiro nem sabia do roteiro.
Já tentou provocar ciúme e acabou com ciúme você mesmo?|O feitiço voltou.
Já pegou alguém e logo depois quis mandar mensagem pra outra pessoa?|Fidelidade ao próprio caos.
Já terminou um rolo porque o sexo não encaixava?|Nem todo casal tem química.
Já ficou com alguém que você jurava que era só amigo?|Amizade com atualização surpresa.
Qual foi a coisa mais ridícula que você fez pra chamar atenção de um crush?|A dignidade ficou no bolso.
Já bloqueou alguém pra chamar atenção e ficou esperando ser procurado?|O bloqueio era convite.
Já desbloqueou alguém só pra ver se tinha mandado mensagem?|A curiosidade venceu.
Já inventou que tava ficando com outra pessoa pra parecer disputado?|Marketing enganoso.
Já ficou com alguém que era muito mais legal por mensagem do que pessoalmente?|O WhatsApp carregava o encontro.
Já desistiu de um date por causa do bafo da pessoa?|O hálito derrubou o romance.
Já se achou bom de beijo e recebeu uma avaliação ruim?|O ego levou um soco.
Você já usou um relacionamento como desculpa pra fugir de alguém?|Namoro imaginário, problema real.
Já gostou mais da ideia de pegar alguém do que da pessoa de verdade?|A fantasia era melhor que o date.
Já ficou com alguém achando que ninguém ia descobrir e todo mundo descobriu?|O sigilo durou quinze minutos.
Qual é a red flag mais absurda que você ignoraria se a pessoa fosse muito gostosa?|O julgamento entra em pane.
Já perdeu uma amizade por causa de uma ficada?|O beijo saiu caro.
Já deixou de pegar alguém porque um amigo falou mal da pessoa?|O conselho foi mais forte que o tesão.
Já ignorou um amigo que avisou que seu ficante era cilada?|O aviso veio de graça.
Já sentiu ciúme de um ex mesmo estando com outra pessoa?|A conta não fecha.
Já stalkeou um ex e estragou seu próprio dia?|Parabéns pela autossabotagem.
Já sentiu alívio quando alguém terminou com você?|O livramento veio por terceiros.
Já terminou por mensagem porque não teve coragem de falar na cara?|A coragem ficou sem internet.
Já inventou uma briga só pra ter motivo de terminar?|O roteiro foi encomendado.
Já ficou enrolando alguém porque não queria perder a atenção?|Validação em assinatura mensal.
Já teve vontade de voltar pro ex só porque viu que ele tava com outra pessoa?|A saudade apareceu na concorrência.
Já guardou uma conversa comprometida por medo de alguém descobrir?|O arquivo secreto pesa.
Já se sentiu usado depois de ficar com alguém?|O combinado precisava de sinceridade.
Já usou a frase 'não tô pronto pra namorar' e apareceu namorando outra pessoa?|Pronto em tempo recorde.
Já pensou 'é só uma ficada' e em três dias tava fazendo planos de casal?|Casamento em pré-venda.
Já ficou com alguém e saiu com mais vontade de dormir do que de repetir?|O sono ganhou de lavada.
Já marcou dois dates no mesmo dia e quase misturou os horários?|O calendário pediu socorro.
Já confundiu o nome de um ficante com o do ex?|A memória traiu.
Já chamou alguém pelo apelido de outra pessoa sem querer?|O cérebro abriu a aba errada.
Já ficou com alguém que falava tanto do ex que parecia uma entrevista?|O convidado principal tava ausente.
Já inventou que precisava ir embora porque não aguentava mais o date?|A emergência nasceu ali.
Já transou com alguém e não quis nem conversar depois?|O pós-venda fechou.
Já ficou com alguém só pra provar que conseguia pegar?|O desafio acabou e o interesse também.
Já tratou um ficante como namorado sem nunca ter combinado nada?|O relacionamento era unilateral.
Já fingiu que não conhecia alguém que você tinha pegado?|Amnésia seletiva.
Já pediu perdão sabendo que faria a mesma merda de novo?|A desculpa era reciclável.
Já deixou uma pessoa incrível no vácuo pra correr atrás de quem não te queria?|Campeão de decisões ruins.
O que te broxa mais: beijo ruim ou gente sem noção?|A luta entre dois desastres.
Você ficaria com alguém que já traiu todos os namorados?|O histórico não ajuda.
Você perdoaria um beijo escondido se ninguém mais soubesse?|A DR começou.
Você já se arrependeu de ter confiado num contatinho?|Confiança sem garantia.
Já beijou alguém e pensou 'nunca mais essa porra'?|O coração nem precisou votar.
Qual foi a maior vergonha que você passou numa noite a dois?|O quarto virou palco de comédia.
Qual é o pior migué que você já ouviu de alguém que queria te pegar?|Criatividade não faltou.
Já prometeu exclusividade só pra pessoa não ir embora?|O combinado nasceu torto.
Já teve uma recaída que escondeu até do melhor amigo?|Nem a consultoria soube.
Já chorou por alguém que hoje você nem pegaria de novo?|O tempo tem senso de humor.
Já ficou com alguém que seus amigos tinham avisado que era problema?|O grupo sabia.
Já fingiu não sentir ciúme e passou a noite puto?|A cara deve ter entregado.
Já jeitou um date de propósito pra não encontrar seu ex?|O planejamento era de guerra.
Já mandou um 'saudades' e se arrependeu assim que recebeu resposta?|O botão de desfazer faria sucesso.
Já inventou que não viu o celular pra não responder alguém?|O celular tava na tua mão.
Já recebeu uma cantada tão sem noção que perdeu qualquer vontade de ficar?|A cantada virou repelente.
Já teve uma fantasia que você jamais contaria nem pro seu melhor amigo?|O arquivo tá criptografado.
Qual coisa totalmente inesperada já te deu tesão?|O cérebro inventa cada uma.
Já sentiu atração por alguém só pela voz?|O áudio fez estrago.
Já beijou alguém que você jurava não achar bonito?|O gosto mudou de turno.
Já ficou com alguém e depois descobriu que vocês tinham o mesmo ex?|O universo não tem elenco novo.
Já percebeu que era ficante de alguém que tinha outros três?|A agenda afetiva tava cheia.
Já fingiu não gostar de uma pessoa por medo de zoação dos amigos?|A plateia ganhou poder demais.
Já quis esconder um date porque sabia que o grupo ia te julgar?|A defesa já tá pronta.
Já ficou com alguém que te dava vergonha alheia em público?|O romance veio com mico.
Já teve um date tão ruim que agradeceu por nunca mais ver a pessoa?|O livramento chegou.
Já pensou em voltar com ex depois de comparar os novos ficantes?|O passado passou na avaliação.
Já teve uma conversa safada com alguém e pessoalmente não rolou nada?|O Wi-Fi tinha mais química.
Já ficou com alguém e percebeu que vocês só tinham química na cama?|O resto do pacote veio vazio.
Já fingiu ser mais experiente na cama do que realmente era?|O currículo tava inflado.
Já ficou nervoso a ponto de perder o clima na hora?|O coração fez hora extra.
Já passou por uma situação íntima tão engraçada que não conseguiu parar de rir?|A comédia venceu o romance.
Qual foi o elogio mais estranho que já te deixou com tesão?|O gosto é teu, porra.
Já teve vontade de pegar a pessoa errada só porque ela parecia difícil?|A conquista virou competição.
Já achou alguém gostoso até ouvir a primeira opinião da pessoa?|A opinião fez milagre.
Já quis muito pegar alguém e, quando finalmente pegou, achou sem graça?|A espera era melhor.
Já teve uma paixão que virou ranço depois de uma única conversa?|O encanto durou um áudio.
Já ficou com alguém que te deixou sem vontade de beijar de novo?|A primeira amostra foi suficiente.
Já teve vergonha de admitir que gostava de uma pessoa que todo mundo achava feia?|A galera não escolhe por você.
Já ficou com alguém que você nem gostava só pra não passar o fim de semana sozinho?|A carência saiu de casa.
Já fingiu estar ocupado pra fazer a pessoa sentir sua falta?|A manipulação foi preguiçosa.
Já respondeu 'eu também' pra um eu te amo sem sentir a mesma coisa?|A boca falou antes do coração.
Já mentiu sobre o motivo de ter terminado?|A versão oficial era outra.
Já começou a ficar com uma pessoa e desejou estar com outra?|O date errado na hora errada.
Já teve um crush que você não apresentaria pros seus pais nem fodendo?|A família ficou em paz.
Já ficou com alguém sabendo que seus amigos iam te zoar por meses?|O meme veio de brinde.
Já se arrependeu de ter contado detalhes da sua vida sexual pros amigos?|Depois que fala, já era.
Já deu um conselho de namoro que você mesmo nunca seguiria?|Conselheiro sem diploma.
Já achou que tinha superado alguém até encontrar a pessoa novamente?|O passado fez respawn.
Já desejou que um ex voltasse só pra você poder dar um fora nele?|Vingança em formato de date.
Já fez de tudo pra manter um rolo que claramente não valia a pena?|O esforço não compensou.
Já teve vontade de perguntar pra alguém por que a transa foi tão ruim?|A avaliação seria tensa.
Já ficou com alguém que te chamou pelo nome errado?|A concorrência apareceu sem convite.
Já sentiu tesão numa pessoa que era um completo desastre emocional?|A química ignorou os avisos.
Qual é a coisa mais idiota que te faz perder o interesse na hora?|O crush pode cair por besteira.
Já recebeu uma proposta de sexo que te deixou sem saber o que responder?|O cérebro travou.
Já fingiu que tinha superado um ex só pra não ouvir sermão dos amigos?|O grupo já sabia.
Já ficou com alguém e fez uma promessa de nunca mais contar essa história?|Segredo até a próxima resenha.
Já levou um fora de alguém e depois ficou com um amigo dessa pessoa?|A árvore genealógica do rolê.
Já teve vergonha de contar quantas vezes voltou pro mesmo ex?|A matemática virou humilhação.
Já se arrependeu mais do contatinho do que do término?|O substituto não ajudou.
Já achou alguém muito gostoso, mas totalmente impossível de namorar?|O coração nem tentou.
Já fez papel de trouxa por alguém que nem te beijava direito?|A dedicação era injustificável.
Já levou a sério alguém que só aparecia quando queria te pegar?|O famoso atendimento por demanda.
Já ficou com alguém que era muito safado por mensagem e tímido pessoalmente?|O personagem ficou em casa.
Já perdeu a vontade de transar por causa de uma frase completamente idiota?|Uma palavra, zero clima.
Já teve uma noite ótima com alguém e depois vocês nunca mais se falaram?|Fim sem segunda temporada.
Já se arrependeu de ter apresentado seu ficante pra sua rodinha de amigos?|O grupo abriu a investigação.
Já descobriu que uma pessoa te usava pra fazer ciúme em outra?|Figurante sem cachê.

Já quis ir embora no meio de uma transa porque perdeu a vontade?|O clima não tinha obrigação de continuar.
Já ficou sem saber se queria transar ou só queria carinho?|O cérebro abriu dois menus.
Já se arrependeu de ter aceitado uma amizade colorida?|A cor desbotou.
Já teve uma transa que começou bem e terminou numa risada do caralho?|O improviso ganhou.
Já confundiu química na cama com compatibilidade de casal?|O resto da relação não recebeu o aviso.
Já terminou um namoro e sentiu falta só do sexo?|Saudade de uma parte específica do pacote.
Já deu outra chance pra uma pessoa só por saber que o sexo era bom?|O currículo íntimo foi decisivo.
Já ficou com alguém mesmo sabendo que tinha sentimentos por outra pessoa?|O coração tava em outro endereço.
Já dormiu na casa de alguém e ficou contando as horas pra ir embora?|O check-out emocional foi cedo.
Já teve um encontro que virou uma história de terror pros seus amigos?|O filme dispensou roteiro.
Qual lugar mais estranho em que você já ficou com alguém?|A geografia vai ficar interessante.
Qual foi a maior mentira que você já ouviu na cama?|O papo não passou no detector.
Já cancelou uma ficada porque tava com preguiça de encontrar a pessoa?|O sofá foi mais sedutor.
Já terminou uma amizade colorida porque alguém começou a se apaixonar?|O combinado ficou apertado.
Já teve vergonha de pedir algo na intimidade?|A timidez chegou antes da conversa.
Qual é a coisa que você nunca aceitaria fazer numa relação, mesmo gostando muito da pessoa?|Tesão não apaga limite.
Já teve uma insegurança que atrapalhou uma noite que tinha tudo pra ser boa?|A mente sabotou o date.
Já ficou com alguém e tomou um banho de vergonha depois?|A memória veio no chuveiro.
Já dormiu com um ficante e acordou com vontade de voltar pra sua casa na hora?|A cama era boa, a companhia nem tanto.
Já se apaixonou por alguém que tinha zero chance de dar certo?|A placa de aviso tava gigante.
Já percebeu que você era o problema numa relação e demorou pra admitir?|Plot twist: era você.
Já teve uma recaída com alguém e depois os dois fingiram que não aconteceu?|O episódio foi censurado.
Já ouviu uma frase na hora do sexo que nunca mais esqueceu por ser muito engraçada?|A comédia foi involuntária.
Já quis terminar um rolo depois de descobrir uma mentira boba que a pessoa inventou?|A confiança não aceitou a piada.
Já quis transar com alguém que você não pegaria publicamente por receio da zoação?|A opinião da galera pesou.
Já achou alguém gostoso até descobrir uma atitude nojenta da pessoa?|A beleza não salvou o caráter.
Qual foi a situação mais fodida em que você teve que esconder uma recaída?|A mentira pedia equipe de produção.
Qual foi a coisa mais vergonhosa que você fez pra esconder um rolo?|A operação secreta foi cara.
Você já quis dizer durante o sexo que não tava curtindo e ficou com vergonha?|Sinceridade vale mais que atuação.
Já teve que interromper uma ficada pra resolver uma situação completamente ridícula?|O universo adora atrapalhar.
Qual é a coisa que mais te faria arrepender de ter transado com alguém?|O arrependimento chega sem aviso.
Já se arrependeu de ter mandado foto íntima sua pra alguém, sem mostrar ou dizer nomes?|O botão de desfazer faria falta.
Já teve uma experiência íntima da qual só consegue rir hoje?|O trauma virou comédia.
Já ficou com vontade de pegar alguém e depois descobriu que era parente de um amigo?|A árvore do rolê cresceu.
Já mentiu que tava de boa com uma relação casual e sofreu calado por meses?|A casualidade virou emprego.
Já quis transar, mas desistiu porque a pessoa tava falando demais?|O papo tomou toda a energia.
Já achou que ia casar com alguém e hoje não suportaria dividir um Uber com a pessoa?|A projeção foi cancelada.
Já gostou de uma pessoa até descobrir que ela não te respeitava na intimidade?|Respeito não é bônus.
Já manteve um rolo que não tinha futuro só porque tinha medo de ficar sem sexo?|O futuro ficou no banco.
Já fingiu que não queria repetir uma transa e depois mandou mensagem tentando marcar outra?|O discurso perdeu a validade.
Qual é o maior tabu sobre sexo que você acha uma puta besteira?|A conversa vai render.
Você ficaria com alguém que tem um passado amoroso muito parecido com o seu?|A simetria assusta.
Qual foi a maior insegurança boba que já te fez perder uma chance de ficar com alguém?|O medo fez gol contra.
Já descobriu que o ficante tava só testando se ainda conseguia te pegar?|O ego virou cliente.
Já ficou com vontade de pedir desculpa pra alguém que você fez de trouxa?|O boletim de cagadas abriu.
Qual foi o lugar mais aleatório em que você encontrou alguém que já tinha pegado?|O universo gosta de constranger.
Já fingiu que uma transa foi casual mesmo sabendo que você tava apaixonado?|O contrato interno era diferente.
Qual é o pior motivo pelo qual você já aceitou um date?|A motivação foi questionável.
Já ficou com alguém que era amigo de um ex só pra sentir que tinha superado?|A superação foi por caminho torto.
Já se envolveu com alguém que queria transar, mas você queria só conversar?|O plano era diferente.
Já faltou coragem pra contar que uma coisa na intimidade te incomodava?|Ninguém lê a cabeça de ninguém.
Você trocaria um sexo incrível por um relacionamento em que se sente respeitado?|O pacote completo entrou no debate.
Já desistiu de um encontro porque percebeu que o outro não respeitava teu limite?|Livramento antes do prejuízo.
Qual foi a maior cagada que você cometeu tentando provar que não tava apaixonado?|A estratégia foi uma bosta.
Já ficou com uma pessoa sem ter superado alguém e depois se sentiu culpado?|A recuperação ainda tava em andamento.
Já quis voltar com ex depois de uma ficada ruim só porque sentiu saudade da intimidade?|A comparação foi perigosa.
Você conseguiria namorar alguém que vive comparando o sexo de vocês com o de ex?|A competição é patética.
Já aceitou ficar com alguém e mudou de ideia na última hora?|Mudar de ideia faz parte, porra.
Já achou que o seu ficante tinha muita atitude mas na real só era sem noção?|Confiança não é passe livre.
Já ouviu alguém falando tanta merda sobre sexo que deu vontade de ir embora?|O palestrante perdeu a plateia.
Já teve um crush proibido que era melhor deixar só na imaginação?|Nem toda vontade merece virar história.
Já percebeu que gosta mais de uma fase de conquista do que de namorar?|A caça terminou, a graça também.
Já se arrependeu de ter dado uma segunda chance na cama?|O teste dois não corrigiu o primeiro.
Já ficou com vergonha de ver a pessoa no dia seguinte a uma ficada?|O bom dia virou missão.
Já viveu uma DR tão absurda que acabou achando engraçado no meio da briga?|O roteiro saiu do sério.
Já quis deixar alguém no sigilo porque sabia que tinha uma história complicada com aquela pessoa?|O passado não tava tranquilo.
Já teve uma paixão que se desfez depois de descobrir como a pessoa fala de ex?|A boca fez a denúncia.
Já se achou muito bom em flertar e a pessoa nem percebeu que você tava dando em cima?|O sinal não chegou no destino.
Você ficaria com alguém que beija muito bem, mas tem zero assunto?|A química precisaria fazer hora extra.
Qual é o maior migué que você já inventou pra sair da casa de um ficante?|A rota de fuga foi planejada.
Você aceitaria um relacionamento aberto se respeitassem todos os combinados?|A conversa precisa ser sincera.
Qual seria o seu maior medo de ter uma amizade colorida com alguém importante?|O risco não é só perder um beijo.
Qual é a coisa mais louca que você já fez por ciúme e hoje acha ridícula?|O ciúme escreveu fanfic.
Já fez uma cagada num namoro e inventou que era culpa da outra pessoa?|O advogado da própria merda.
Já sentiu saudade de alguém logo depois de dar block?|Bloquear é fácil, esquecer não.
Qual é a pergunta sobre sexo que mais te deixaria sem graça de responder numa resenha?|Essa já vem com armadilha.
Já teve uma ficada tão decepcionante que seus amigos riram mais do que você?|A resenha ganhou conteúdo.
Já ficou com alguém porque achou que a pessoa era muito diferente do ex e descobriu que era igual?|O novo modelo tinha o mesmo defeito.
"""
# Situações específicas e perguntas de opinião diferentes das confissões acima.
# Cada situação tem duas perguntas autorais + duas respostas hipotéticas curtas.
scenarios=r"""
Seu ficante te chama só depois da meia-noite.|Você acha que isso é interesse ou só tesão?|Você continuaria ficando se nunca rolasse um date de verdade?|Atendimento noturno.
Seu ex volta dizendo que mudou, mas não explica o que mudou.|Você acreditaria nessa conversa?|O que precisaria acontecer pra você dar outra chance?|Atualização sem correção de bugs.
A pessoa que você tá pegando pede exclusividade, mas esconde os outros ficantes.|Você terminaria na hora?|Isso é pior do que nunca combinar exclusividade?|O contrato era de um lado só.
O date fica mostrando fotos do ex a noite inteira.|Você iria embora ou ficaria pra ver o desastre?|Qual frase você usaria pra encerrar o date?|O ex pagou a reserva?
A pessoa te pede em namoro uma semana depois de vocês se conhecerem.|Você acharia fofo ou desesperado?|Qual seria seu maior receio de aceitar?|Velocidade de foguete.
Seu amigo quer ficar com seu ex.|Você liberaria de boa?|Que situação faria você ficar puto de verdade?|A amizade entrou em reunião.
Você descobre que seu ficante tem fama de traidor.|Você continua ou cai fora?|Fama ruim já é motivo suficiente pra terminar?|O passado chegou antes do date.
Seu ex manda mensagem dizendo que sente falta da cama, mas não de você.|Você responderia?|Qual seria sua resposta mais sincera?|Saudade de serviço, não de pessoa.
A pessoa te pede senha do celular no primeiro mês de namoro.|Você passaria ou mandaria tomar no cu?|Qual limite de privacidade você não abre mão?|A fiscalização chegou cedo.
Seu crush só fala contigo quando briga com o namorado.|Você daria conversa?|Isso é flerte ou te usar de muleta emocional?|Plantão da carência.
Você descobre que foi o prêmio de consolação de um date.|Você continuaria ou sumiria?|O que seria pior: saber antes ou descobrir depois?|Medalha de segundo lugar.
A pessoa te enrola por meses e começa a namorar outra.|Você ainda aceitaria um oi sumido?|Você acha que foi falta de interesse ou filha da putagem?|O tempo de espera era sacanagem.
Seu namorado quer manter uma amizade com alguém que sempre dá em cima dele.|Você aceitaria?|Qual limite você combinaria pra não dar treta?|A DR começou.
Seu ficante some por uma semana e volta com uma mensagem safada.|Você responderia ou bloquearia?|O que você diria na lata?|Reapareceu o fantasma.
Você descobre que seu crush já te chamou de feio pros amigos.|Você ainda beijaria a pessoa?|O que seria necessário pra superar essa?|O elogio veio com defeito.
O date fala mal de todos os ex e diz que nunca errou.|Você daria outra chance?|Qual é a maior red flag dessa história?|Só santo nessa história.
Seu parceiro mantém foto de casal com o ex no perfil.|Você ligaria pra isso?|Você pediria pra tirar ou deixaria quieto?|O passado fixou a publicação.
A pessoa quer ficar escondido, mas cobra exclusividade.|Você toparia essa porra?|Qual seria o seu limite de paciência?|Exclusivo em modo secreto.
Seu melhor amigo te conta que já teve vontade de te pegar.|Você acharia estranho ou daria uma chance?|Depois disso a amizade mudaria pra você?|Amizade com atualização.
Seu ex aparece namorando a pessoa que dizia ser só amiga.|Você sente ciúme ou alívio?|Qual seria a primeira coisa que você pensaria?|O famoso só amizade.
Seu crush tem um beijo horroroso.|Você tenta mais uma vez ou desiste?|Beijo ruim é motivo pra perder o interesse?|A boca pediu revisão.
A pessoa é linda, transa bem, mas é insuportável fora da cama.|Você continuaria ficando?|Quanto tempo aguentaria esse pacote?|A química não resolve o resto.
Seu ficante é perfeito pessoalmente, mas nunca responde mensagem.|Você levaria numa boa?|Você acha que isso é falta de interesse?|O celular tirou férias.
A pessoa diz que gosta de você, mas não quer que ninguém saiba.|Você acreditaria?|Qual seria o motivo aceitável pra manter segredo?|Relacionamento clandestino.
Uma pessoa que te deu fora reaparece quando você começa a namorar.|Você acha que é arrependimento ou ego?|Você contaria pro seu namorado?|O timing é uma merda.
Seu ex quer voltar depois de ser rejeitado por outra pessoa.|Você aceitaria?|Você seria capaz de confiar de novo?|Banco de reserva.
Seu crush nunca ficou com ninguém e quer ir devagar.|Você conseguiria esperar sem pressionar?|O que você combina antes de começar um rolo?|Cada pessoa tem seu ritmo.
A pessoa ri no meio de uma situação íntima.|Você ri junto ou perde o clima?|Qual seria a melhor maneira de lidar com a vergonha?|A comédia invadiu o quarto.
Seu parceiro te chama pelo nome do ex sem querer.|Você levaria na esportiva?|O que você diria na hora?|A memória te fodeu.
A pessoa só te procura quando tá carente.|Você seguiria com o rolo sabendo disso?|Você acha justo continuar se os dois souberem?|Assinatura de companhia.
Seu ex tenta competir com seu namoro novo.|Você bloquearia ou ignoraria?|O que te faria finalmente cortar contato?|O campeonato acabou, porra.
O date tenta te fazer ciúme falando de outros contatinhos.|Você perderia o interesse?|Qual seria sua resposta sem filtro?|Marketing de escassez.
Seu namorado esquece seu aniversário, mas lembra do ex.|Você ficaria puto?|Isso merece DR ou término?|Calendário seletivo.
Seu crush diz que você não faz o tipo dele, mas vive flertando.|Você cairia nessa?|O que essa pessoa teria que fazer pra te convencer?|Tá decidindo ainda?
Seu ficante quer assumir namoro depois de meses de ghosting.|Você confiaria?|Qual seria a primeira pergunta que faria?|O fantasma quer contrato.
Um amigo te oferece conselho de namoro e faz tudo ao contrário.|Você ouviria mesmo assim?|Qual conselho você jamais aceitaria dele?|Treinador que não entra em campo.
O date te deixa esperando uma hora sem avisar.|Você fica ou vai embora?|Qual desculpa ainda te faria ficar?|A paciência acabou.
Seu ex te pede pra avaliar o desempenho dele no namoro.|Você falaria a verdade?|Qual seria o pior feedback possível sem citar detalhes íntimos?|Pesquisa de satisfação.
A pessoa que você gosta te vê só como amizade.|Você continuaria amigo de boa?|Você prefere ouvir um não direto ou ficar na dúvida?|A zona da amizade tem trânsito.
Seu ficante quer conhecer seus pais, mas ainda não sabe seu sobrenome.|Você deixaria?|Qual sinal de emoção demais te assusta?|A pressa pulou etapas.
Você descobre que o date mandou a mesma cantada pra mais três pessoas.|Você acha engraçado ou broxa?|Você aceitaria a cantada sabendo disso?|Copiar e colar universal.
Seu parceiro responde flerte alheio 'só de brincadeira'.|Você considera traição?|Qual seria a diferença entre brincadeira e flerte real?|O VAR foi chamado.
Seu crush te chama de emocionado por demonstrar interesse.|Você pararia de correr atrás?|O que você responderia na hora?|Sentimento virou infração.
Seu ex mantém contato com sua família mesmo depois de terminar.|Isso te incomodaria?|Qual seria um limite saudável pra essa relação?|O ex fez networking.
A pessoa fica discutindo com você sobre quem era melhor na cama.|Você toleraria essa comparação?|Qual seria sua reação a ser comparado com um ex?|Competição sem prêmio.
Seu ficante só te elogia quando quer transar.|Você perceberia rápido?|Você aceitaria se fosse só um rolo casual combinado?|Elogio patrocinado.
Você começa a gostar de alguém que seu melhor amigo odeia.|Você daria ouvidos ao amigo?|Qual motivo faria você cancelar o rolo?|O conselho entrou no chat.
Seu namorado fica flertando com famosos na internet.|Você liga ou acha de boa?|Qual seria a diferença se fosse alguém conhecido?|Ciúme em alta definição.
Seu crush te chama pra sair e leva o ex junto sem avisar.|Você ficaria no encontro?|Qual seria sua desculpa pra sair dali?|O date virou grupo.
A pessoa não quer namorar, mas faz planos de casal com você.|Você daria um ultimato ou deixaria rolar?|Qual atitude te mostraria que é sério?|O roteiro tá confuso.
Seu ex pede pra vocês continuarem ficando depois do término.|Você toparia?|Em que situação isso daria mais merda?|Contrato com cláusula de recaída.
Seu parceiro quer terminar porque os amigos dele não gostam de você.|Você tentaria resolver ou aceitaria o término?|Quanto poder os amigos deveriam ter numa relação?|O grupo virou diretoria.
O ficante desaparece sempre que vocês combinam de sair.|Você marcaria mais uma vez?|Qual seria a última chance que daria?|O calendário já desistiu.
Seu date faz uma cantada tão ruim que você começa a rir.|Você continuaria o encontro?|Que cantada realmente funcionaria com você?|A vergonha conquistou espaço.
Seu namorado sempre curte foto do ex, mas nunca a sua.|Isso te incomoda?|Você faria uma DR por causa disso?|O algoritmo tem preferências.
Seu contatinho tem ciúme, mas sai com quem quiser.|Você aceita ou manda a real?|Qual seria sua resposta se cobrasse exclusividade?|Dois pesos, duas medidas.
Seu ex manda um textão pedindo perdão no dia do seu aniversário.|Você lê ou ignora?|Você acha que escolheu o dia de propósito?|Presente de grego.
Você descobre que um crush inventou uma história sobre vocês terem ficado.|Você confrontaria a pessoa?|Qual seria a melhor resposta sem expor ninguém?|Fanfic não é vida real.
Seu parceiro nunca te apresenta aos amigos.|Você perguntaria o motivo?|Quanto tempo seria estranho pra você?|Cadastro pendente.
A pessoa fica falando de compromisso, mas foge quando você pergunta se estão namorando.|Você esperaria ou terminaria o rolo?|Qual resposta direta você exigiria?|Migué premium.
Seu date tem um humor perfeito, mas nenhum papo fora das piadas.|Você daria outra chance?|O humor compensa a falta de conexão?|O stand-up acabou.
Seu crush só te chama quando tá entediado.|Você deixaria a conversa morrer?|Qual sinal mostraria que não vale o esforço?|Passatempo não é namoro.
Um ex que te tratou mal vem pedir amizade.|Você aceitaria a amizade?|Qual seria a primeira condição pra conversar?|O passado pediu acesso.
Seu ficante começa a cobrar relatório de onde você tá.|Você acha cuidado ou controle?|O que você faria se começasse a te sufocar?|GPS emocional.
A pessoa diz que nunca sentiu isso por ninguém no primeiro date.|Você acredita ou acha papo furado?|O que te faria suspeitar de love bombing?|O cupido exagerou.
Você descobre que seu ficante te apresentou como amigo pra outra pessoa.|Você acha desrespeito?|Qual seria sua primeira pergunta?|Seu papel mudou sem aviso.
O date para toda hora pra mandar mensagem pra outro contatinho.|Você ficaria até o fim?|Qual seria a sua reação mais sincera?|Flerte em multitarefa.
Seu ex quer saber detalhes da sua vida sexual depois do término.|Você contaria alguma coisa?|Qual limite você deixaria bem claro?|O contrato venceu.
Seu parceiro te compara com alguém famoso que acha gostoso.|Você acha gracinha ou se incomoda?|Você toparia fazer esse tipo de comparação também?|O padrão de beleza fez hora extra.
Seu crush diz que só pega gente difícil.|Você acha atraente ou coisa de ego?|Você faria esforço pra parecer difícil?|A conquista virou jogo.
Seu ficante pede desculpa por sumir e repete a mesma merda.|Você aceita mais uma desculpa?|Qual seria seu ponto final?|Atualização não instalada.
Você conhece alguém incrível, mas a pessoa mora longe demais.|Você tentaria namoro à distância?|Qual seria o maior motivo pra não tentar?|O romance tem pedágio.
Seu ex aparece numa festa e quer conversar a sós.|Você aceitaria ou ficaria com os amigos?|Qual assunto te faria encerrar a conversa?|O passado chegou sem convite.
A pessoa te dá um apelido meloso no primeiro beijo.|Você acha fofo ou broxa?|Qual apelido te faria cair na risada?|O amor correu uma maratona.
Seu ficante diz que não sabe beijar e pede opinião.|Você falaria na lata ou com cuidado?|Como ajudaria sem humilhar?|Feedback com carinho, porra.
Seu date tem uma opinião tão absurda que você não consegue mais olhar igual.|Você tentaria mudar de assunto ou iria embora?|Qual tipo de opinião acaba com qualquer tesão?|A boca entregou o problema.
Seu crush faz uma piada cruel sobre alguém que gosta dele.|Você perderia o interesse?|Que atitude mostraria que a pessoa é babaca?|O senso de humor falhou.
Seu namorado assume que sentiu atração por outra pessoa.|Você prefere sinceridade ou nem saber?|Qual é a diferença entre sentir atração e trair?|O cérebro não tem botão de desligar.
A pessoa quer discutir namoro toda vez que vocês ficam.|Você toparia ou pediria calma?|Qual conversa teria antes de continuar?|Reunião depois de cada date.
Seu contatinho te chama de amor, mas não sabe nada sobre você.|Você acha que é automático?|O que faria esse apelido parecer verdadeiro?|Atendimento padronizado.
Você fica sabendo que um ex fala mal de você, mas tenta voltar em segredo.|Você responderia?|Qual seria a tua resposta mais debochada?|A coerência morreu.
Seu date manda uma mensagem safada antes mesmo de perguntar seu nome.|Você responderia ou bloquearia?|Qual é a pior forma de começar uma conversa?|A ordem dos fatores importa.
Seu parceiro quer saber com quantas pessoas você já ficou.|Você contaria se tivesse vontade?|Por que essa pergunta incomoda tanta gente?|A vida não é cadastro.
Seu ficante te pergunta se você ainda pega o ex.|Você responderia honestamente?|Qual acordo deixaria tudo mais claro?|O combinado evita confusão.
Um ex te procura só pra perguntar se você tá namorando.|Você responderia?|Você acha que é curiosidade ou recaída?|Pesquisa de mercado.
A pessoa tenta te fazer sentir culpado por recusar sexo.|Você encerraria o encontro?|Qual frase deixaria seu limite claro?|Não é não, sem novela.
Seu crush se declara depois de você dizer que perdeu o interesse.|Você repensaria ou manteria a decisão?|O que explicaria essa mudança repentina?|A declaração atrasou.
Seu date pede avaliação de zero a dez depois de um beijo.|Você seria sincero?|Qual seria a melhor resposta pra não humilhar?|Pesquisa pós-beijo.
Seu ex tenta voltar toda vez que você começa a sair com alguém novo.|Você cortaria contato?|Qual é o pior motivo pra voltar pra um ex?|O replay não acaba.
O ficante vive dizendo que não quer nada sério, mas chora quando você sai com outro.|Você mudaria o combinado?|Você acha que ciúme dá direito a cobrar exclusividade?|O sentimento furou o contrato.
"""
# No repeated visible phrases or artificial numbers. Select direct-first while maintaining 500 rows.
direct=[tuple(s.split("|",1)) for s in raw.strip().splitlines() if s]
direct=[(q.replace("Já jeitou","Já desmarcou"),c) for q,c in direct]
variants=[]
for line in scenarios.strip().splitlines():
    scene,q1,q2,comment=line.split("|")
    # Two genuinely different questions per specific hypothetical.
    variants.extend([(scene+" "+q1,comment,scene),(scene+" "+q2,comment,scene)])
# Additional distinct short scenario directions, only one situation repeated until other stems appear.
for line in scenarios.strip().splitlines():
    scene,q1,q2,comment=line.split("|")
    variants.extend([(scene+" O que você faria se acontecesse contigo?",comment,scene),
                     (scene+" Você acha essa situação de boa ou uma puta red flag? Por quê?",comment,scene)])
assert len(direct)+len(variants)>=500,(len(direct),len(variants))
rng=random.Random(23)
authored=variants[:len(scenarios.strip().splitlines())*2]
secondary=variants[len(authored):]
rng.shuffle(authored)
rng.shuffle(secondary)
variants=authored+secondary
entries=[(q,c,q,True) for q,c in direct]+[(q,c,stem,False) for q,c,stem in variants[:500-len(direct)]]
assert len(entries)==500 and len(set(q for q,_,_,_ in entries))==500
bank["nofilter"]=[dict(id=old["id"],text=q,shortText=q,comment=c,ageRating=18,stem=stem,simple=fresh) for old,(q,c,stem,fresh) in zip(original,entries)]
assert len(bank["nofilter"])==500
p.write_text("const V5_BANKS="+json.dumps(bank,ensure_ascii=False,separators=(",",":"))+";\n")
print("Sem Filtro:",len(direct),"perguntas diretas;",len(entries)-len(direct),"cenários de opinião; total",len(entries))
