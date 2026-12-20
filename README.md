# Eu Nunca: 23Clan Edition

![Identidade visual do jogo](dist/game-logo.png)

Um party game web para jogar presencialmente entre amigos, em uma tela compartilhada. A V5 reúne cartas, desafios, quizzes, eventos aleatórios e encontros com bosses em uma interface inspirada em jogos arcade.

**[Jogar online](https://eu-nunca-23clan-edition.comelytetra2048.chatgpt.site)**

## Funcionalidades

- Lobby de jogadores e sete modos personalizáveis.
- Banco local com 8.400 cartas cadastradas: 2.500 Eu Nunca, 500 confissões, 500 desafios, 500 quizzes e 4.400 cartas adicionais, incluindo 500 do Sem Filtro.
- 15 bosses com raridades, fases de combate e coleção local.
- Sistema de XP, conquistas, cartas especiais, rivalidades e regras temporárias.
- Sorteios com controle de repetição, histórico e resultados exportáveis como imagem.
- Layout responsivo e áudio procedimental via Web Audio API.
- Modo sem álcool e conteúdo adulto opcional; penalidades de bebida são apenas registros simbólicos, e beber é sempre opcional.

## Tecnologias

HTML5, CSS3, JavaScript (Vanilla), Canvas API, Web Audio API, Local Storage e Service Worker. Python é utilizado para preparar o banco de cartas. Não há backend, API externa nem IA em tempo de execução.

## Executar localmente

```bash
git clone https://github.com/LeonardoSilvaAlves/eu-nunca-23clan-edition.git
cd eu-nunca-23clan-edition
python -m http.server 5173 --directory dist
```

Abra http://localhost:5173. A pasta `dist/` contém a aplicação pronta para hospedagem em servidor estático.

## Estrutura

```
dist/
  index.html      # Entrada da aplicação
  style.css       # Interface e responsividade
  app.js          # Motor principal, jogadores e eventos base
  v5.js           # Modos, eventos especiais, bosses e premiação
  data.js         # Banco original
  data-v5.js      # Banco de expansão
  sw.js           # Cache offline
  manifest.json   # Configuração PWA
  *.png, *.webp   # Identidade visual e artes
content*.py       # Geração dos bancos
simplify_v5.py    # Revisão da linguagem
nofilter_v5.py    # Revisão do Sem Filtro
test.cjs          # Testes da base
test-v5.cjs       # Testes da expansão
```

## Testes

Com Node.js instalado, execute na raiz:

```bash
node test.cjs
node test-v5.cjs
```

Os testes verificam contagens, modalidades, classificação etária, fluxo de eventos, progressão e bosses. São testes simulados de lógica e DOM, não uma cobertura completa de dispositivos. As cartas incluem variações de contextos e perguntas de opinião; não são 8.400 ideias independentes revisadas individualmente.

## Privacidade e conteúdo

O jogo é presencial, não multiplayer remoto sincronizado. Nomes e progresso ficam no navegador; confissões faladas não são gravadas. Há conteúdo adulto opcional, linguagem informal e palavrões. Cada jogador pode passar uma rodada.

## Projeto

Leonardo da Silva Alves — concepção e direção do projeto, desenvolvido iterativamente com assistência de IA.

## Atualização dos bosses

Todos os 15 bosses têm 100 HP e até 8 fases. Cada acerto ou prova concluída causa 20 HP de dano. São necessários 5 sucessos para vencer, com margem para 3 erros ou pulos. A luta termina assim que o HP chega a zero ou após a oitava fase.
