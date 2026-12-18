# Preferências de edição

Duas marcas: Rede Escoliose RN (seções abaixo) e Centro de Amputados (seção
"Centro de Amputados" no fim). O feeling de uma não vale automaticamente para a outra.

## Rede Escoliose RN

**Isto não é um manual de regras.** É um registro do que a equipe escolheu em
cada edição, para entender o *feeling* do perfil: o que costuma agradar, o que
costuma sair, que ritmo e que estética combinam com a Rede. Use como ponto de
partida e com bom senso: cada vídeo pode pedir algo diferente, e vale propor
ideias novas (dizendo quando foge do que a equipe vem escolhendo).

A única exceção é o processo de aprovação abaixo, que a equipe pediu "sempre".

Depois de cada edição, anote aqui o que a equipe escolheu (o que mudou, em qual
vídeo e o motivo, quando houver) e ajuste o resumo do estilo se algo mudou.

## O feeling, em poucas linhas

Profissional e acolhedor, com cara de tecnologia, mas sem exagero. A equipe
gosta de movimento que **explica** (etapas, gráficos, 3D, tela dividida) e de
imagens reais da clínica; tende a cortar o que é enfeite ou texto demais na tela
(título de gancho, resumo final, legendas na última versão). Prefere vídeos mais
curtos e diretos, abrindo com a fala mais curiosa, e não se incomoda com o
ambiente real ao fundo.

Tom, público e o que nunca dizer: `instagram/voice.md`.

## Processo (fixo)

- **Sempre mandar prévia para aprovação** antes da versão final: vídeo em meia
  resolução (`--scale=0.5`) mais uma folha de imagens dos momentos principais.
  Só gerar a versão final 1080×1920 depois do "aprovado".
- Antes de propor a edição, mostrar o roteiro de cortes e o que sai.
- Conferir o vídeo final transcrevendo o áudio (nenhuma palavra cortada no meio).

## O que vem funcionando

### Abertura e ritmo

- Na v3 saiu o título de gancho na tela: preferiram que o gancho fosse a fala. Abrir
  com 2–3 s da frase mais curiosa do vídeo (ex.: "1 mais 1 não é 2, é 11") e
  depois voltar ao início normal.
- Reels de **~75–85 s**: cortar repetições, frases de transição e explicações
  longas. Fala acelerada **1,1x**. Respiros entre frases curtos.
- Cortes secos dentro do assunto; nas viradas de assunto, clarão branco curto
  com "soco" de zoom e um whoosh discreto.

### Visual

- Fundo original: o desfoque foi testado e descartado (a equipe não vê problema
  no mural de fotos).
- Identidade azul e branca, fonte Montserrat.
- Agradaram: cartões numerados das etapas (1, 2, 3), **tela dividida**
  quando há explicação visual (gráfico em cima, fala embaixo), coluna 3D girando
  no escaneamento, ilustração do ângulo de Cobb, escala das diretrizes com
  números em 3D, aproximação lenta da câmera e close nos momentos de ênfase,
  barra de progresso azul no topo.
- Ilustrações próprias levam a marca "Ilustração"; nunca alterar radiografias
  ou medidas reais.
- Legendas: desligadas na v3 do vídeo da avaliação. Antes eram karaokê com
  palavras-chave em faixa azul. Vale perguntar a cada vídeo.

### Imagens de apoio

- Fonte: Drive `MARKETING / GESTÃO DE CANAIS / MÍDIAS REDE ESCOLIOSE` (subpastas
  `COLETES 3D`, `DESTAQUES RESULTADOS`, `AGOSTO/26 midias`). Gerar imagem com IA
  só se não houver material real.
- Preferidos: escaneamento com tablet (`20260415_115948.mp4`), modelagem 3D do
  colete no software (`20260622_091611.mp4`), explicação do raio-X ao paciente,
  medição na radiografia, colocação e ajuste do colete.
- A impressora 3D (Bambu Lab) foi tirada da v3: não convenceu como apoio para a
  fala sobre colete. Pode caber num vídeo sobre fabricação.
- Pacientes só de costas ou de lado, sem rosto, nome ou dado legível; confirmar
  autorização de imagem.

### Final

- Tela final: o resumo das etapas saiu na v3; ficou só "Agende sua avaliação gratuita",
  botão "pelo WhatsApp" e @rede_escoliose_rn.
- Remover frases que soem como promessa (ex.: "evite a cirurgia"), mesmo que
  ditas no vídeo.

### Som

- Áudio da fala limpo e nivelado (-14 LUFS). Efeitos sonoros sintetizados e
  discretos (whoosh, pop). Sem música até a equipe mandar um arquivo de uso livre.

## Referências

Reels aprovados, com linha do tempo e estilo detalhados (cópia em Google Doc no
Drive, pasta `MÍDIAS REDE ESCOLIOSE / REELS EDITADOS`):

- `referencias/2026-10-09_avaliacao_v3.md`: "Como funciona a avaliação" (v3).

## Centro de Amputados (@centroamputadosrn)

Briefing: `instagram/centroamputados_briefing.md` (verde #00843D, grafite, Montserrat).
Também publica órteses: chamar sempre de **órtese** quando for o caso.

- **Reel da órtese para 20 cm de diferença** (out/2026, clipes de `MIDIAS ORTESES
  GERAIS / Orteses out`, projeto `projetos/ortese20cm`): pediram Reel "super
  dinâmico" para engajamento. v1 tinha tela dividida com ilustração das pernas e
  sem legendas → v2: **tiraram a tela dividida**, pediram **legendas** e **áudio
  melhor**. Indica que aqui preferem a fala e as imagens reais em tela cheia, com
  legenda (o briefing também pede legendas legíveis).
- Funcionou na v1 e ficou: gancho com o número forte da fala ("20 cm") girando em
  3D, cortes rápidos com zoom de entrada, fabricação acelerada, pílulas de texto
  curtas sincronizadas com a palavra dita, transições alternando clarão e zoom
  com desfoque, tela final verde com pergunta para compartilhamento.
- Áudio: na v2 testei limpeza forte (`scripts/limpar_audio.py`: noisereduce + EQ
  + gate + compressão) e **a equipe preferiu o áudio do jeito antigo** (só filtro
  leve e nivelamento). Ou seja: soar natural vale mais que soar "limpo". O script
  fica para casos de ruído realmente forte, e só se a equipe pedir.
- v3 (pedidas a partir das minhas sugestões): câmera lenta no primeiro passo
  e depois aceleração, cortes alternando ângulos, pílula "Primeiros passos 👣";
  gancho "antes e depois instantâneo" (meio segundo da órtese, corte seco para o
  paciente andando, impacto no "20 cm"); imagem congelada com setas apontando
  encaixe, prolongamento e base (sem legenda nesse trecho); Reel encurtado para
  ~41 s de conteúdo. Ficaram de fora por ora: música e final em loop.
- v4: **tiraram a legenda** (tinham pedido na v2). Ficaram só as pílulas curtas
  e as setas. Nas duas marcas, a última escolha tem sido sem legenda contínua:
  vale perguntar a cada vídeo em vez de assumir.
- **Aprovado na v4** (14/10/2026): 45 s, sem legenda, áudio original, capa com
  o paciente nas barras e "20 cm" em destaque, legenda do post com pedido de
  compartilhamento. Entrega: arquivo direto no chat (não no Drive).
- Conversas paralelas de fundo que soem negativas ou confusas ("não mudou muito")
  ficam sem som, mesmo com o áudio original.
- **Reel "Amputou. E agora?"** (out/2026, `amputeieagora.mp4` de `MÍDIAS CLUBE DO
  AMPUTADO / Videos Insta / para editar`, projeto `projetos/amputei`): fisioterapeuta
  falando para quem acabou de amputar. A ideia veio da equipe (sequência
  cicatrização → coto → condicionamento → avaliação → protetização → treino →
  autonomia), com liberdade para criar. Escolhas:
  - **Cortaram a promessa** "com certeza você vai voltar a andar, mas depende de
    você" (soa como "basta querer"); também saiu frase confusa sem conteúdo.
  - **Sem legenda** de novo (terceira vez seguida nas duas marcas).
  - Pediram para usar imagens reais das pastas dos pacientes do Clube do Amputado
    (Ozenilda, Berg, Paula, Joseane: autorizados; **Miguel não**; **Joseana, a de
    blusa azul, não** — retirada em 16/10).
    Passos sem imagem real (cicatrização, coto, condicionamento) ficam **só na
    animação**, sem gerar imagem.
  - Proposta de animação: gancho "AMPUTOU. / E agora?" batendo na tela, mapa do
    caminho em tela cheia com as 7 etapas, trilha de 7 pontos com pegada 👣 no topo
    no lugar da barra de progresso, selo grande a cada etapa, cartões com ícones
    para rampa/escada no tempo da fala.
  - A avaliação gratuita existe e pode ser citada no CTA.
  - Prévia 1 só com fala + animações (Drive bloqueado); a equipe preferiu esperar
    o Drive a cortar os clipes no celular. Prévia 2 (15/10) com as cenas reais:
    colocação da prótese na pergunta, análise de marcha na avaliação, closes da
    prótese na protetização, barras/esteira/cama elástica/fisio no treino, rua no
    fim; o rosto do fisioterapeuta fica no gancho, na empatia, em "a fase que eu
    mais gosto" e no CTA.
  - Prévia 3: a equipe mandou material próprio para **avaliação e protetização**:
    fotos do coto (cicatriz visível, vista lateral), escaneamento do coto com
    scanner 3D e tablet, encaixe saindo da impressora 3D e encaixe laminado. Ou
    seja: gostam de mostrar o **processo técnico real** (escaneamento, impressão,
    laminação), não só o paciente andando. Vídeos vieram deitados (4K 16:9) e
    foram recortados no centro para 9:16.
  - **Não gostaram da prévia 3**: voltar ao jeito da prévia 2, mantendo só as
    **duas fotos dos cotos** na avaliação. Saíram scanner, tablet, impressão 3D e
    laminação. Leitura: no Reel para quem acabou de amputar, preferem o caminho do
    paciente (coto → avaliação → prótese → treino → rua) ao processo de
    fabricação; fabricação fica melhor num Reel próprio.
  - **Aprovado na prévia 4** (15/10/2026): 62 s, sem legenda, áudio original,
    trilha de 7 etapas, capa com a paciente atravessando a rua e "Amputou." em
    destaque. Entrega direto no chat.
  - **Depois da aprovação (16/10):** a paciente de short jeans e blusa azul (pasta
    "Paciente Joseana"; a equipe chamou de Joseane) **não pode aparecer**. Trocadas
    5 cenas e a capa: análise de marcha → Ozenilda na esteira com o fisio; esteira
    → Berg andando; rua → Paula andando (pasta "Paciente Paula") e Ozenilda na
    clínica. Antes de usar, conferir com a equipe a lista de quem autorizou: a
    autorização pode mudar depois da aprovação.
  - Joseane e Joseana são **a mesma pessoa**: cenas dela **sem rosto** (colocação
    da prótese, close do pé) podem ficar; as outras não.
  - **Não repetir cenas**: na prévia 5 a mesma paciente aparecia 7 vezes e a
    equipe reclamou. Regra prática: cada clipe uma vez só, no máximo 2–3 cenas por
    paciente, e variar as pessoas ao longo do Reel. Usar também vídeos novos que a
    equipe mandar (Paula andando na rua, paciente nas barras com o fisio).
  - **Versão final aprovada na prévia 6** (16/10/2026), capa com a Paula de costas
    na calçada.

## Notas técnicas

- `ffmpeg`/`ffprobe` em URLs precisam de `http_proxy=$HTTPS_PROXY`.
- Miniaturas sem baixar: `ffmpeg -ss` direto na URL (range request) tira 3 quadros
  por vídeo. Mas isso também conta para a cota: depois de ~45 vídeos assim, todos
  os downloads inteiros desses arquivos deram "Quota exceeded". Na próxima, fazer
  miniatura só de 1 quadro e só das pastas mais prováveis. O bloqueio saiu
  ~24 h depois (14/10 ~14h UTC → 15/10 14h UTC).
- O Drive bloqueia downloads anônimos repetidos ("Quota exceeded") por até 24 h;
  baixar só os vídeos escolhidos, uma vez, e evitar varreduras completas.
  Copiar o arquivo no Drive não contorna o bloqueio.

## Histórico

- **2026-10-09 — `video_avaliacao_reels.MOV` (avaliação):** v1 com legendas e
  sem animações → pediram animações; v2 com 3D, tela dividida e imagens de
  apoio; v3 sem título de gancho, sem Bambu Lab, sem resumo final e sem
  legendas; desfoque do fundo testado e descartado.

### "Por trás de cada passo" (out/2026, projeto `projetos/bastidores`)
- Storytelling sem depoimento: nenhum vídeo tinha paciente contando a história, então
  o narrador é a **voz real do fisioterapeuta nas sessões** (comandos e explicações),
  sobre imagens de vários pacientes. Música: a equipe escolheu **pôr a música no
  próprio Instagram** na hora de postar (o vídeo sai só com voz e som ambiente).
- Pediram **pacientes novos** em vez dos já usados: imagens da pasta `Destaques
  treinamentos` (Clube do Amputado), um paciente por cena. Todos autorizados; Miguel
  não aparece. Para escolher, 1 quadro por vídeo (sem estourar a cota do Drive).
- Equipe pediu prévia "que não gaste muito": prévia direta, sem rodada extra de folhas.

### React "Prótese nova, corpo antigo" (nov/2026, projeto `projetos/react`, `src/React.tsx`)
- Formato pedido: **react com "cabeça flutuante"** (fisio recortado do fundo, sem tela
  dividida), com **transições e ganchos**, **sem legenda**. Paciente adolescente:
  autorizada pelos responsáveis, mas **não mostrar o rosto**.
- Recorte: mediapipe `selfie_multiclass` (modelo baixado de storage.googleapis.com) →
  webm VP9 com alfa (`transparent` no OffthreadVideo). Precisa de `libegl1`.
- Cabeça no canto inferior direito (60%) e cenas subidas ~260 px para a perna com a
  prótese não ficar escondida atrás dela.

## Amo Meu Pé (@amo_meupe)

Identidade (manual enviado pela equipe): azul-marinho #0D1B3D, azul #1E64F0, verde
#39B54A, verde-limão #A6CE39, laranja #FF8A00, fundo #F5F7FA; fontes Poppins (títulos)
e Montserrat. Slogan "Soluções para os pés" · Avaliação · Tecnologia · Solução · Cuidado.
Mídias: Drive `MÍDIAS PISANDO CERTO` e `MÍDIAS PÉ DIABÉTICO` (centenas de arquivos:
olhar 1 quadro por vídeo, só dos mais recentes).

- **Reel "Pisada, joanete e palmilha 3D"** (nov/2026, `projetos/pisada`): roteiro veio
  pronto da equipe, sem vídeo falado → só textos na tela + cenas de avaliação
  (laser no calcâneo, baropodômetro, escaneamento com tablet, palmilha). Música pelo
  Instagram. Trocado "Palmilha pronta não resolve" por "Palmilha pronta? Não foi feita
  para o seu pé" (evitar afirmação absoluta) — a equipe aprovou.
- Prévia 3: a equipe pediu **o roteiro exatamente como mandou** (falas e textos na
  tela na íntegra, incluindo "Palmilha pronta não resolve isso" e "eu te explico") e
  **narrativo**. Sem vídeo gravado, escolheram **voz de IA (ElevenLabs)**: voz
  "Jhony Tygas" (pt-BR, explicativa), modelo eleven_v4, ~620 créditos por take.
  O plano gratuito às vezes recusa ("Free generations are busy"): tentar de novo depois.
- Não gostaram da palmilha sobre o notebook para "palmilha pronta": usar palmilha
  comum dentro do tênis.

### React: capa e versão só imagens
- Pediram versão do react sem a cabeça flutuante e sem a fala (props `semCabeca`/`semFala`) e sem o título "Prótese nova, corpo antigo".
- Rejeitaram as primeiras sugestões de título; escolheram "A ANTIGA vs. A NOVA" e depois preferiram "REAPRENDENDO A ANDAR" (título de jornada, não de comparação).
- Capa em diagonal: foto da prótese antiga (❌) x frame da nova em uso (✅), sem rosto. Fonte: `public/capa_react.html` (screenshot via Playwright).

### Órtese 3D para bebê (fêmur curto congênito)
- Vídeo principal: protesista explicando a peça (é PRÓTESE mesmo; a equipe chegou a pedir "órtese" e depois confirmou prótese).
- Imagens da prova, ajustes, oficina e primeiros passos da bebê. Rosto da bebê: NÃO desfocar automaticamente (o desfoque por detecção ficou ruim); a equipe ajusta depois se precisar.
- Pílulas curtas no tempo da fala, selo 👶 no gancho, CTA de avaliação.
- Pediram tirar o som "whoosh" das trocas de cena (opção `semWhoosh` no roteiro); manter pop/brilho/impacto.
- Aprovado na prévia 2; final entregue (reel_protese3d_bebe.mp4 + legenda_protese3d.txt).

### Amo Meu Pé: Órtese Dennis Brown elástica
- Roteiro da equipe virou texto na tela, sem narração (ElevenLabs estava ocupado e pediram fazer sem voz). Sem whoosh. Música pelo Instagram.
- Evitar emoji 📅 (renderiza como calendário com data).

### Autoridade + solução funcional (prótese, paciente idoso nas barras)
- Vídeo sem fala e sem música (pedido): texto na tela problema -> avaliação -> ajuste da prótese -> treino -> resultado -> "mesma equipe". Sem whoosh.
- Confirmar se é prótese ou órtese antes de escrever: aqui era prótese.
- Pediram textos "mais diferentes, mais profissionais": criado estilo `estiloTexto: "pro"` (tarja escura com barra verde, rótulo de etapa 01·AVALIAÇÃO / 02·AJUSTE / 03·TREINO, títulos centrais entre linhas, sem emoji).
- Acharam escuro: clarear o vídeo (eq brilho/gama), tarjas brancas com texto escuro e rótulo verde; sem numeração nas etapas.
- Aprovado na prévia 3; final entregue (reel_autoridade.mp4 + legenda_autoridade.txt).

## @rede_escoliose_rn
### Escoliose no adulto (colete 3D), tela dividida
- Modelo pedido: metade de cima mídias, metade de baixo o especialista falando; legenda palavra a palavra na linha do meio (aqui PEDIRAM legenda). Componente `src/Dividido.tsx`.
- Mídias de pessoas DIFERENTES e SEM ROSTO: enquadrar no tronco (campo `pos` por cena). Evitar clipes com acompanhantes/rostos ao fundo.
- Transições básicas (cortina alternada), selos: título, pergunta, "SIM", chips com ✓, barra de progresso, CTA em círculo.

### Amo Meu Pé: "Seu pé na tela" (scanner + baropodômetro)
- As "gravações de tela" eram a câmera traseira de marcha (pernas na esteira), não o mapa de pressão: usada como janela "REC · câmera de marcha".
- Cores do exame explicadas com mapa de pressão animado (SVG) marcado "exemplo ilustrativo". Textos grandes em tarjas, sem narração. Componente `src/PisadaTela.tsx`.
- Reclamaram que os textos cobriam o vídeo: tarjas menores, no rodapé ou no topo conforme onde está o pé/paciente (`textoNoTopo`); cadeia de consequências no topo.
- Refeito: mantida só a tela dividida; SEM legenda; fala cortada para ~51 s; estilo limpo (fundido suave, divisória branca fina, sem barra de progresso); só 4–5 títulos curtos; só adultos nas mídias.
- Depois pediram: SEM tela dividida, só o áudio do especialista com mídias em tela cheia (`telaCheia`). Enquadrar com `zoom`/`origem` para o colete aparecer e o rosto do paciente ficar fora; evitar trechos com o paciente longe (colete pequeno).
- Aprovado na prévia 4; final entregue (reel_escoliose_adulto.mp4 + legenda).

### Criativo "Prova de Autonomia" (anúncio, @centroamputadosrn)
- Roteiro da equipe (30 s): gancho no topo "O medo de cair...", processo 4 cortes de 3 s com rótulo (PROVA/AJUSTE/EQUILÍBRIO/TREINO ASSISTIDO), resultado com frases de empatia, CTA "Saiba Mais" (anúncio, não "link na bio").
- Sem narração; a fala com fundo removido a equipe sobrepõe depois. Priorizar vídeos da pasta da Analice; NÃO repetir os clipes 022 (laser no encaixe) e 233.
- Pediram frases no topo (todas as cenas), mais tempo no clipe do Berg e na rua final.
- Aprovado na prévia 2; final entregue (reel_autonomia.mp4).

### Lote: 10 Stories + 3 Reels sem narração (@centroamputadosrn)
- Pedido: material das pastas dos pacientes + pasta raiz; NÃO repetir clipes entre os vídeos nem com os anteriores (evitar 022/039 laser, 233).
- Stories misturados: 4 com espaço para figurinha (pergunta, 2 enquetes, link) e 6 prontos. Reels: Etapas até andar, Treinos que devolvem autonomia, Antes x depois.
- Lote aprovado; finais entregues em out/lote_final.
- Story 9: pediram desfocar o rosto do paciente e trocar a frase (estava pouco clara) para "Aprender a vestir a prótese sozinho faz parte do tratamento."
- Desfoque: só no rosto (elipse suave), não um quadrado grande. Script em scratchpad borra3.py (detector + preenchimento + suavização).
- Story 9 aprovado (v3) e final regerado.

### Rede Escoliose: Stories do novo site (Claude Design)
- Feito no Claude Design (canvas https://claude.ai/artifact/UE8WcUwyX8fqRZ2ZKLHPjJ), 5 stories 1080×1920.
- Visual pedido: o da página da escoliose do site do Instituto (azul-marinho #061638, ciano #5fd0dc, cinza-claro #edf3f7, fonte Urbanist, cartões brancos arredondados), com fotos do próprio site.

### Centro: "Sexta-feira, dia oficial do movimento" (fala do Léo + dia a dia)
- Pedido: começar com ele falando, depois só a voz com imagens do dia a dia do centro (pasta raiz + Jefferson + NOV26), sem repetir clipes; volta à câmera no convite final. Sem legenda, só frases curtas (estilo pro). Sem whoosh.
- Evitar clipes já editados com texto queimado (ex.: tour com legendas) e locais fora do centro.
- Ajustes: card só quando ele fala "dia oficial do movimento"; no lugar de objeto (encaixe na mão) preferir PESSOAS.
- Aprovado na prévia 3; final entregue (reel_dia_movimento.mp4).

## Ecossistema — convite para fisioterapeutas (@rede_escoliose_rn, dez/2026)
- Pedido: "só a voz e vídeos passando, só apareço no final, no CTA". Léo na câmera apenas no convite final (comenta ECOSSISTEMA).
- Público é profissional (fisioterapeutas/pilates): abre com o caso real 40°→5° (raio-X da Manoela + vídeo dela com o colete).
- Tirados: pausas longas, tropeço na frase "integrar esse perfil" e as tomadas repetidas do CTA (ficou a última, mais limpa).
- Mesmo estilo do "dia do movimento": tarjas brancas "RÓTULO|frase", sem legenda, sem whoosh.
- Prévia 2: não gostou da entrada com o raio-X ocupando a abertura; preferiu começar pelo vídeo da paciente e o raio-X só como flash no "5 graus" (sem fundo desfocado, fundo da marca). Pediu para não mostrar sensor de pressão/notebook do monitor de pressão.
- Aprovado na prévia 2; final gerado (reel_ecossistema.mp4).

## Fim de ano 2026 (@rede_escoliose_rn, dez/2026)
- Mesmo esquema: só voz + imagens; Léo aparece na câmera a partir de "Obrigado a cada pai…" (escolha dele, ~25 s finais).
- Poucas tarjas (2026 / compromisso / ângulos de Cobb / 2027), sem trilha, sem legenda. Tirado o "dá pra eu ler? posso?" do começo.
- Evitar clipes do Drive que já têm texto queimado (ex.: "Luta contra a escoliose", "Caso de hipercifose").
- Prévia 2: pediu folha numerada dos clipes para escolher trocas (bom recurso para próximos). Trocou 6 de 15; saiu raio-X em print de celular (preferir raio-X limpo).
- Prévia 3: eu deixei passar frase repetida ('posturas se transformarem' dita 2x) — checar repetições na transcrição antes de mandar prévia. No fim, preferiu cenas do Léo COM os pacientes (pode reaproveitar clipes de outros reels).

## 2 encaixes — provisório e definitivo (@centroamputadosrn, dez/2026)
- Léo mandou o vídeo já pré-editado (fala contínua, 44 s). Pediu tela dividida: em cima cotos, encaixes, provas de encaixe; embaixo ele falando.
- Dividido.tsx agora aceita `marca` (antes era fixo Rede Escoliose). Estilo limpo, 3 selos curtos, sem legenda.
- Evitados: clipes com texto queimado, o 022 (laser no encaixe) e clipes já usados no "dia do movimento".
- Fim de ano (rede escoliose) ficou em stand-by na prévia 3.
- Prévia 2: reclamou do corte (corpo e imagens muito cortados na tela dividida). Solução: vídeo reduzido dentro de cada metade (altura 1300) com fundo desfocado nas laterais; painel da fala pré-montado no ffmpeg (fala_painel.mp4).
- Aprovado na prévia 2; final gerado (reel_encaixes.mp4).

## Não espere meses na cadeira de rodas (@centroamputadosrn, dez/2026)
- Pedido: alternar — Léo na câmera, depois só a voz com imagens, e volta, e assim por diante.
- Feito: câmera (gancho) → voz (cadeira de rodas) → câmera ("muita gente acha…") → voz (coto) → câmera ("a preparação começa…") → voz (treino) → câmera no CTA.
- Já mando a folha numerada das imagens junto com a prévia (ele gosta de apontar trocas pelo número).
- Prévia 2: trocou as imagens 2 e 3 (prótese sendo montada e muletas de perto) por paciente andando de muletas e paciente de pé com a prótese.
- Aprovado na prévia 2; final gerado (reel_esperar.mp4).
- Fim de ano: aprovado na prévia 3; final gerado (reel_fimdeano.mp4).

## Rosicleia na academia (@centroamputadosrn, dez/2026)
- Material: 4 vídeos de WhatsApp (480p, música do celular no áudio). Paciente Rosicleia, autorizada a mostrar o rosto.
- Escolheu a ideia 1 entre três propostas: reel curto sem fala, gancho "Amputação acima do joelho" + exercícios com tarjas + "A reabilitação não termina quando a prótese chega".
- Sem trilha (música entra no Instagram), sem o áudio original.
- Mudou o plano: usar um vídeo dele falando como base (voz sobre os vídeos dela), abrir com a foto dela com o Léo e o marido e fechar a parte dela com a foto dela com o Léo; Léo na câmera só no CTA.
- Atenção: a Rosicleia é amputada ABAIXO do joelho (eu tinha escrito "acima" no gancho da 1ª versão). Conferir o nível da amputação nas imagens antes de escrever.
- Prévia 2: tirar os cards (sem tarjas neste); entrou vídeo dela amarrando o tênis na prótese logo após a foto de abertura (horizontal recortado para vertical). Frase 'se movimentar' estava duplicada: agora confiro o áudio final transcrevendo a prévia antes de mandar.
- Rosicleia: aprovado na prévia 2; final gerado (reel_rosicleia.mp4).
- Capas Rosicleia: 3 opções (A foto com o Léo 'Ela não para', B leg press 'Rotina nada leve', C tênis 'Perdeu a perna, não o ritmo'); verde da marca, texto na faixa central para o recorte 3:4 do feed.
