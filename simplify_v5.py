"""Revisão de linguagem V5: preserva os IDs e classificações para partidas salvas."""
import json, re, random, itertools
from pathlib import Path
rng=random.Random(23)
root=Path('dist')
def read(name):
    return [(k,json.loads(v.rstrip().rstrip(';'))) for k,v in (line.split('=',1) for line in (root/name).read_text().splitlines())]
def write(name, banks):
    (root/name).write_text('\n'.join(k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';' for k,v in banks)+'\n')
def plain(t):
    subs={'uma ocasião em que':'uma vez que','uma situação em que':'uma vez que','uma ocasião':'uma vez','interesse amoroso':'crush','romance não correspondido':'amor não correspondido','envolvendo um crush':'com um crush','percebeu que tinha sido passado pra trás':'percebeu que te fizeram de trouxa','um momento íntimo':'uma hora íntima','flerte digital':'flerte por mensagem','gesto romântico':'atitude romântica','bandeira vermelha':'red flag','sexting consensual':'conversa safada','química sexual':'sexo','completamente':'totalmente','aparentemente':'','especificamente':'','com o máximo de drama':'bem dramático','uma versão mais nova de você':'você mais novo','teu próprio jeito':'teu jeito','para si mesmo':'pra você mesmo','uma pessoa fictícia':'um personagem inventado','pessoa fictícia':'personagem inventado','um personagem fictício':'um personagem inventado','aplicativo de encontros':'app de namoro','imaginário':'inventado','imaginária':'inventada','Dê ':'Dá ','Conte ':'Conta ','Faça ':'Faz ','Invente ':'Inventa ','Descreva ':'Descreve ','Fale ':'Fala ','Crie ':'Cria ','Diga ':'Diz ','Imite ':'Imita ','Finja ':'Finge ','Qual foi a sua ':'Qual foi tua ','Qual foi a ocasião em que ':'Quando foi que ','consigo mesmo':'com você mesmo','te fez repensar a vida':'te deixou mal','recaída amorosa':'recaída com ex','inventou um desculpa':'inventou uma desculpa','uma mentira pra escapar':'uma mentira pra se livrar','uma conversa pessoal':'uma conversa a sós','de(o/a) ':'de ','do estado de ':'de ','por um motivo ridículo':'por besteira','depois de reencontrar alguém':'depois de rever alguém','num encontro a dois':'num date','numa fase em que eu estava solteiro':'quando eu tava solteiro','com alguém que conheci pela internet':'com alguém da internet','com alguém que eu queria impressionar':'perto do meu crush','num momento de pressa':'na pressa','durante uma viagem':'numa viagem','numa conversa de família':'com a família','depois de um dia péssimo':'num dia ruim','quando eu achava que tinha superado':'quando achava que tinha superado'}
    for a,b in subs.items():t=t.replace(a,b)
    return re.sub(r' +',' ',t).strip()
def comment(q):
    if 'comment' not in q:return
    t=plain(q['comment'])
    q['comment']=t.replace('A banca não perdoa.','A galera vai julgar.').replace('O departamento de','O time de').replace('A tese já nasceu errada.','KKKK boa sorte!').replace('A inflação pegou pesado.','Vai pedir quanto?')
def unique(rows, candidates):
    seen=set()
    for q in rows:
        choices=list(dict.fromkeys(plain(x) for x in candidates(q) if x.strip()))
        for t in choices:
            if t not in seen:
                q['text']=t;q['shortText']=choices[0];q['simple']=t==choices[0];break
        else: raise ValueError((q['id'],choices))
        seen.add(q['text']);comment(q)
def shorten_legacy(banks):
    for k,rows in banks:
        if k.endswith('QUESTIONS'):
            # Primeiro, a frase curta do mesmo assunto. Depois, variações que mantêm um contexto real.
            groups={}
            for q in rows:
                if not q.get('fresh'):groups.setdefault(q['stem'],[]).append(q['text'].rstrip('.'))
            import os
            bases={s:os.path.commonprefix(v).rstrip() if os.path.commonprefix(v).endswith(' ') else os.path.commonprefix(v).rsplit(' ',1)[0] for s,v in groups.items() if len(v)>1}
            def choices(q):
                t=plain(q['text'])
                if q.get('fresh'):return [t,q['text']]
                base=plain(bases.get(q['stem'],''))
                # Only simplify a shared phrase when it contains at least a complete action.
                opts=[]
                if base.startswith('Eu nunca ') and len(base.split())>=5 and not base.endswith((' de',' com',' que',' um',' uma',' no',' na',' num',' numa',' por',' pra',' em',' quando',' depois',' e',' a',' o',' do',' da',' durante')):
                    opts.append(base+'.')
                return opts+[t,q['text']]
            unique(rows,choices)
        elif k.endswith('CONFESSIONS'):
            def choices(q):
                t=plain(q['text'])
                short=re.split(r'(?<=[?.!]) (?=Conta do teu jeito|A parte engraçada|Sem falar nomes|Pode contar só|Sem expor|Começa pelo|Conta como|Fala o plot twist|Qual foi a parte|Conta por que|Faz do teu jeito|Pode improvisar)',t)[0]
                if short.startswith('Conta '):short=short.rstrip('?')+'.' if short.endswith('?') else short
                return [short, t.replace('Fala o plot twist.','E o que aconteceu depois?').replace('Conta por que tu lembra até hoje.','Por que tu lembra disso até hoje?'),q['text']]
            unique(rows,choices)
        elif k.endswith('CHALLENGES'):
            def choices(q):
                t=plain(q['text']);a=t.split(' — ')[0].rstrip('.')
                return [a+'.',t.replace(' — ', ', ').replace('como se fosse uma história de bar','como se estivesse contando no bar'),q['text']]
            unique(rows,choices)
        else:
            unique(rows,lambda q:[q['text'].replace('Qual é a capital de(o/a) ','Qual é a capital deste país: ').replace('Qual é a capital do estado de ','Qual é a capital deste estado: '),q['text']])
    return banks
# Extract authored seed pools; text is rebuilt from them without the long random context chains.
banks=read('data-v5.js'); D=banks[0][1]
normal=['no rolê','no churrasco','na escola','no trabalho','no grupo de amigos','numa festa','numa viagem','na casa de um amigo','num aniversário','no karaokê','num show','no bar','no grupo da família','num domingo','numa festa surpresa','no amigo secreto','num jogo','numa call','numa balada','na praia','no shopping','no ônibus','no casamento','no cinema','no elevador','no Twitter','no WhatsApp','no Instagram','numa reunião','no fim de semana']
adult=['num date','com um crush','com um ex','com um ficante','com alguém que acabou de conhecer','no começo do namoro','depois de terminar','no WhatsApp','no Instagram','numa festa','numa viagem','de madrugada','depois de um beijo','numa balada','num app de namoro','com um antigo crush','num namoro à distância','com um amigo colorido','num encontro às cegas','numa conversa a sós','quando tá solteiro','numa festa de solteiros','numa briga de casal','quando bate a saudade','quando tá com ciúme','quando tá carente','quando gosta de alguém','quando toma um fora','quando o ex reaparece','num romance de férias']
def cap(t):return t[:1].upper()+t[1:]
def past(s):return s if s.startswith('já ') else 'já '+s
def frame(k,s,c=None):
    x=cap(s);ctx=(cap(c)+': ') if c else ''
    return {
    'likely':ctx+'Quem aqui tem mais chance de '+s+'?',
    'flag':ctx+x+' é red flag?',
    'tribunal':ctx+'Você foi acusado de '+s+'. Se defende!',
    'lie':ctx+'Você '+past(s)+'? Conta uma história, real ou inventada.',
    'duel':ctx+'Os dois: '+s.replace('liste ','listem ').replace('invente ','inventem ').replace('crie ','criem ').replace('imite ','imitem ').replace('diga ','digam ').replace('faça ','façam ')+'.',
    'three':ctx+'Conta 2 verdades e 1 mentira sobre '+s+'.',
    'cancel':ctx+'Defende essa ideia: '+s+'.',
    'cheat':ctx+x+' é traição?',
    'price':ctx+'Quanto você cobraria pra '+s+'?',
    'twist':ctx+cap(s.replace('contar ','conta ',1).replace('falar ','fala ',1).replace('descrever ','descreve ',1).replace('dizer ','diz ',1).replace('inventar ','inventa ',1))+'.',
    'nofilter':ctx+'Você '+past(s)+'? Conta aí.',
    }[k]
for k,rows in D.items():
    if k in ('prefer','kiss'):
        for age in (0,18):
            target=[q for q in rows if q['ageRating']==age and not q.get('theme')]
            options=list(dict.fromkeys(plain(x) for q in target for x in q['options']))
            combos=list(itertools.combinations(options,2 if k=='prefer' else 3))
            rng.shuffle(combos)
            assert len(combos)>=len(target),(k,age,len(combos))
            for q,combo in zip(target,combos):
                q['options']=list(combo);q['stem']=' / '.join(combo)
                q['simple']=True;q['text']='Você prefere '+combo[0]+' ou '+combo[1]+'?' if k=='prefer' else 'Beija, casa ou bloqueia: '+', '.join(combo)+'.'
                comment(q)
        continue
    if k=='rules':
        for q in rows:q['text']=q['stem']+'.';comment(q)
        continue
    def candidates(q):
        s=plain(q['stem']); age=q['ageRating']
        if q.get('theme'):return [plain(q['text']),q['text']]
        base=frame(k,s)
        ctx=adult if age else normal
        # Short, complete statements are preferred. Context is reserved for later variants.
        if k=='cheat':ctx=['num namoro','sem contar pro parceiro','com o ex','por mensagem','numa festa','depois de uma briga','com alguém que gosta de você','num namoro à distância','no começo do namoro','depois de combinar exclusividade','quando o outro não tá perto','durante uma crise','com um crush antigo','depois de reatar','com alguém do grupo','sem contato físico','quando o outro não gosta disso','quando ninguém sabe','no WhatsApp','no Instagram','mesmo sem querer ficar','quando o casal deu um tempo','depois de prometer sinceridade','quando o parceiro já pediu pra parar','no sigilo','num date','durante uma viagem','no trabalho','com um ficante antigo','quando o namorado tá longe']
        if k in ('cancel','duel','price','twist','three'):
            # These activities don't need a random place. Use simple perspectives instead.
            tags=['Agora','Na sua opinião','Sem enrolar','Pra galera','Nessa rodada','Valendo','Sem pensar muito','Na lata','Na resenha','Só pra zoar','Sincerão','Sem migué','Sem filtro','De primeira','Na moral','Na brincadeira','Sem vergonha','Sem fazer cena','Com sinceridade','De improviso','No susto','Sem preparar','Sem se explicar','Vale criatividade','Sem ficar pensando','Do seu jeito','Sem medo','Bora','Conta pra gente','Sem cerimônia']
            return [base]+[tag+': '+base[:1].lower()+base[1:] for tag in tags]
        return [base]+[frame(k,s,c) for c in ctx]
    unique(rows,candidates)
    if k not in ('likely','flag','cheat'):
        for q in rows:q['shortText']=frame(k,plain(q['stem'])) if not q.get('theme') else q['text']
# Short twist follow-up and comments
for rows in D.values():
    for q in rows:
        if 'options' in q:q['options']=[plain(x) for x in q['options']]
        comment(q)
write('data-v5.js',banks)
write('data.js',shorten_legacy(read('data.js')))
print('Revisão concluída.')
