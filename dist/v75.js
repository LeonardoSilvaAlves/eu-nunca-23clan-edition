'use strict';
const v75PanelOld=v74Panel;
v74Panel=function(){
 const row=V74_BANKS.find(b=>b[0]===v74Bank)||V74_BANKS[0],stats=V75_AUDIT.stats[row[0]],old=V74_AUDIT.stats[row[0]];
 return v75PanelOld().replace('Banco de cartas · V7.4','Curadoria de cartas · V7.5')
 .replace(V74_AUDIT.reviewed.toLocaleString('pt-BR')+' itens processados · '+V74_AUDIT.textChanged.toLocaleString('pt-BR')+' textos substituídos. Os quizzes mantêm suas respostas.',V75_AUDIT.processed.toLocaleString('pt-BR')+' itens auditados por estrutura · '+V75_AUDIT.approved.toLocaleString('pt-BR')+' cartas ativas, '+V75_AUDIT.adult+' adultas. Cada carta ativa tem comentário exclusivo. O baralho anterior foi retirado dos sorteios.')
 .replace(old.reviewed+' processadas no banco · '+old.textChanged+' textos reformulados',stats.before.toLocaleString('pt-BR')+' no banco anterior · '+stats.approved+' selecionadas para a versão atual');
};
render();
