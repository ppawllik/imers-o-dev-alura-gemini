const dados = [
  {
    titulo: "Pelé",
    descricao: "Edson Arantes do Nascimento, o Rei do Futebol. Venceu 3 Copas do Mundo (1958, 1962, 1970) e marcou mais de 1000 gols.",
    tags: "rei santos brasil 10 camisa masculino"
  },
  {
    titulo: "Zinedine Zidane",
    descricao: "Maestro francês, campeão da Copa do Mundo de 1998 e ídolo do Real Madrid. Considerado um dos meio-campistas mais elegantes e decisivos da história.",
    tags: "frança real madrid juventus copa 1998 tecnico maestro"
  },
  {
    titulo: "Marta",
    descricao: "A Rainha do Futebol. Eleita 6 vezes a melhor jogadora do mundo pela FIFA. Maior artilheira da história das Copas.",
    tags: "rainha brasil feminino 10 orlando seleção"
  },
  {
    titulo: "Lionel Messi",
    descricao: "A lenda argentina. Vencedor da Copa de 2022 e recordista de Bolas de Ouro.",
    tags: "argentina barcelona psg miami canhoto goat"
  },
  {
    titulo: "Bola de Ouro",
    descricao: "Prêmio anual entregue pela revista France Football ao melhor jogador da temporada.",
    tags: "premio trofeu melhor mundo"
  },
  {
    titulo: "Copa do Mundo",
    descricao: "O maior torneio de futebol do planeta. O Brasil é o maior campeão com 5 títulos.",
    tags: "torneio fifa selecoes mundial"
  },
  {
    titulo: "Diego Maradona",
    descricao: "O 'Pibe de Oro', lenda argentina e campeão da Copa do Mundo de 1986. Conhecido por sua habilidade e o gol 'Mão de Deus'.",
    tags: "argentina napoli copa 1986 canhoto deus"
  },
  {
    titulo: "Johan Cruyff",
    descricao: "Ícone holandês do 'Futebol Total'. Três vezes Bola de Ouro e peça chave no Ajax e Barcelona.",
    tags: "holanda ajax barcelona futebol total 14"
  },
  {
    titulo: "Ronaldo Fenômeno",
    descricao: "O 'Fenômeno' brasileiro. Duas vezes campeão da Copa do Mundo (1994, 2002) e um dos maiores atacantes da história.",
    tags: "brasil inter milan real madrid copa 1994 2002 fenomeno atacante"
  },
  {
    titulo: "Franz Beckenbauer",
    descricao: "O 'Kaiser', lenda alemã. Campeão da Copa do Mundo como jogador e técnico, revolucionou a posição de líbero.",
    tags: "alemanha bayern munich kaiser libero copa mundo"
  },
  {
    titulo: "Real Madrid",
    descricao: "O maior clube da Europa. Recordista de Champions League e símbolo de domínio continental.",
    tags: "espanha europa champions maior clube"
  },
  {
    titulo: "Barcelona",
    descricao: "Clube que revolucionou o futebol com o estilo tiki-taka. Formador de grandes lendas como Messi e Xavi.",
    tags: "espanha barça tiki-taka messi europa"
  },
  {
    titulo: "Bayern de Munique",
    descricao: "Gigante alemão, hegemônico na Bundesliga e campeão múltiplo da Champions League.",
    tags: "alemanha bundesliga europa gigante"
  },
  {
    titulo: "Liverpool",
    descricao: "Um dos maiores clubes ingleses, famoso por sua história na Champions e pelo hino 'You'll Never Walk Alone'.",
    tags: "inglaterra europa champions ynwa"
  },
  {
    titulo: "Manchester United",
    descricao: "Clube lendário da Inglaterra. Dominou os anos 90 e 2000 sob Alex Ferguson.",
    tags: "inglaterra europa premier league ferguson"
  },
  {
    titulo: "Juventus",
    descricao: "A maior campeã da Itália. História rica e vários craques lendários passaram pelo clube.",
    tags: "italia serie a europa"
  },
  {
    titulo: "Milan",
    descricao: "Um dos maiores clubes do mundo e múltiplo campeão da Champions League.",
    tags: "italia milan europa champions"
  },
  {
    titulo: "PSG",
    descricao: "Domina o futebol francês e marcou a era recente com grandes estrelas mundiais.",
    tags: "frança europa neymar mbappe"
  },
  {
    titulo: "Flamengo",
    descricao: "Maior torcida do Brasil e potência nacional e continental. Bicampeão da Libertadores.",
    tags: "brasil rio maior torcida libertadores mengo"
  },
  {
    titulo: "Corinthians",
    descricao: "Uma das maiores torcidas do país. Campeão mundial e libertadores em 2012.",
    tags: "brasil sp timao torcida mundial libertadores"
  },
  {
    titulo: "São Paulo",
    descricao: "Tricampeão mundial e tricampeão da Libertadores. Um dos clubes mais vencedores do Brasil.",
    tags: "brasil sp tricolor mundial libertadores"
  },
  {
    titulo: "Santos",
    descricao: "O clube de Pelé. Dono de uma das maiores histórias do futebol mundial.",
    tags: "brasil pele santos peixao rei"
  },
  {
    titulo: "Palmeiras",
    descricao: "Campeão recente da Libertadores e referência em gestão e competitividade no Brasil.",
    tags: "brasil sp verdão libertadores"
  },
  {
    titulo: "Grêmio",
    descricao: "Clube tradicional do sul e campeão múltiplo da Libertadores.",
    tags: "brasil gremio sul libertadores"
  },
  {
    titulo: "Internacional",
    descricao: "Rival do Grêmio e campeão da Libertadores e Mundial em 2006.",
    tags: "brasil inter sul libertadores mundial"
  },
  {
    titulo: "Ronaldinho Gaúcho",
    descricao: "Um dos jogadores mais habilidosos da história. Bola de Ouro de 2005 e ídolo mundial.",
    tags: "brasil barcelona milan habilidade drible magia"
  },
  {
    titulo: "Rivaldo",
    descricao: "Craque brasileiro, Bola de Ouro de 1999 e campeão mundial em 2002.",
    tags: "brasil barcelona copa 2002 bola ouro"
  },
  {
    titulo: "Romário",
    descricao: "Gênio brasileiro, decisivo na Copa de 1994. Um dos maiores finalizadores de todos os tempos.",
    tags: "brasil vasco barcelona copa 1994 baixinho"
  },
  {
    titulo: "Kylian Mbappé",
    descricao: "Fenômeno francês. Campeão mundial em 2018 e referência da nova geração.",
    tags: "frança psg atacante rapido nova geração"
  },
  {
    titulo: "Neymar",
    descricao: "Gênio brasileiro contemporâneo. Ídolo da seleção e um dos maiores talentos do século XXI. O Príncipe que não virou Rei",
    tags: "brasil santos barcelona psg camisa10"
  },
  {
    titulo: "Maracanã",
    descricao: "Um dos estádios mais famosos do mundo. Palco de finais de Copa do Mundo e ícone do futebol brasileiro.",
    tags: "brasil rio maracana estadio copa icone"
  },
  {
    titulo: "Camp Nou",
    descricao: "Casa do Barcelona e um dos maiores estádios da Europa.",
    tags: "barcelona espanha campnou europa estádio"
  },
  {
    titulo: "Santiago Bernabéu",
    descricao: "Estádio do Real Madrid. Berço de grandes títulos da Champions.",
    tags: "real madrid espanha bernabeu europa"
  },
  {
    titulo: "Wembley",
    descricao: "Estádio mais icônico da Inglaterra e palco de grandes finais.",
    tags: "inglaterra europa wembley final estadio"
  },
  {
    titulo: "Allianz Arena",
    descricao: "Estádio do Bayern de Munique, famoso pelo design iluminado.",
    tags: "bayern alemanha europa allianz arena"
  },
  {
    titulo: "Impedimento",
    descricao: "Regra que invalida jogadas quando o atacante está à frente da linha defensiva no momento do passe.",
    tags: "regra var impedido futebol"
  },
  {
    titulo: "VAR",
    descricao: "Árbitro de vídeo usado para revisar lances importantes de forma tecnológica.",
    tags: "var video arbitro revisão tecnologia futebol"
  },
  {
    titulo: "Tiki-Taka",
    descricao: "Estilo de jogo baseado em posse de bola, toques rápidos e movimentação constante.",
    tags: "barcelona espanha tiki-taka estilo posse"
  },
  {
    titulo: "Catenaccio",
    descricao: "Tática defensiva italiana, famosa pela marcação forte e contra-ataques rápidos.",
    tags: "italia tática defesa catenaccio"
  },
  {
    titulo: "Hat-trick",
    descricao: "Quando um jogador marca três gols na mesma partida.",
    tags: "gols três hat trick futebol artilheiro"
  },
  {
    titulo: "Erling Haaland",
    descricao: "O artilheiro norueguês do Manchester City, conhecido pela força e faro de gol.",
    tags: "haaland city noruega atacante goleador"
  },
  {
    titulo: "Vinícius Júnior",
    descricao: "Estrela brasileira do Real Madrid, driblador e decisivo.",
    tags: "vini jr brasil real madrid atacante drible"
  },
  {
    titulo: "Jude Bellingham",
    descricao: "Meio-campista inglês do Real Madrid, destaque pela maturidade e protagonismo.",
    tags: "bellingham inglaterra real madrid meio campo"
  },
  {
    titulo: "Mohamed Salah",
    descricao: "Craque egípcio do Liverpool, conhecido por velocidade e precisão.",
    tags: "salah egito liverpool atacante rapido"
  },
  {
    titulo: "Kevin De Bruyne",
    descricao: "Um dos melhores meio-campistas do mundo, referência no passe e visão de jogo.",
    tags: "belgica city meia passe visão"
  },
  {
    titulo: "Brasil",
    descricao: "A seleção mais vitoriosa da história. Pentacampeã mundial com 5 títulos (1958, 1962, 1970, 1994, 2002). Famosa pelo futebol arte.",
    tags: "brasil seleção copa pentacampeão cinco títulos canarinho"
  },
  {
    titulo: "Alemanha",
    descricao: "Quatro vezes campeã do mundo (1954, 1974, 1990, 2014). Reconhecida pela organização e força competitiva.",
    tags: "alemanha seleção quatro títulos manschaft copa"
  },
  {
    titulo: "Itália",
    descricao: "Também tetracampeã mundial com 4 títulos (1934, 1938, 1982, 2006). Marcada por seu estilo tático.",
    tags: "italia seleção quatro títulos azzurra copa"
  },
  {
    titulo: "Argentina",
    descricao: "Tricampeã mundial (1978, 1986, 2022). Casa de lendas como Maradona e Messi.",
    tags: "argentina seleção três títulos albiceleste copa"
  },
  {
    titulo: "França",
    descricao: "Bicampeã mundial (1998, 2018). Uma das maiores forças do futebol moderno.",
    tags: "frança seleção dois títulos les bleus"
  },
  {
    titulo: "Uruguai",
    descricao: "Bicampeão mundial (1930, 1950). A primeira seleção campeã da história.",
    tags: "uruguai seleção copa dois títulos celeste"
  },
  {
    titulo: "Espanha",
    descricao: "Campeã mundial em 2010, auge da era tiki-taka.",
    tags: "espanha seleção copa tiki taka campeão"
  },
  {
    titulo: "Inglaterra",
    descricao: "Campeã mundial em 1966. A terra onde o futebol moderno nasceu.",
    tags: "inglaterra seleção copa 1966"
  },
  {
    titulo: "Eusébio",
    descricao: "A lenda portuguesa. Artilheiro da Copa de 1966 e símbolo do Benfica.",
    tags: "eusebio portugal benfica pantera negra copa 1966"
  },
  {
    titulo: "Lev Yashin",
    descricao: "O único goleiro a vencer a Bola de Ouro (1963). Conhecido como 'Aranha Negra'.",
    tags: "yashin russia goleiro bola de ouro aranha negra"
  },
  {
    titulo: "Bobby Charlton",
    descricao: "Ícone inglês. Campeão mundial em 1966 e um dos maiores do Manchester United.",
    tags: "charlton inglaterra united 1966 copa"
  },
  {
    titulo: "Ferenc Puskás",
    descricao: "O gênio húngaro. Ídolo do Real Madrid e capitão da Hungria dourada dos anos 50.",
    tags: "puskas hungria real madrid artilheiro"
  },
  {
    titulo: "Marco van Basten",
    descricao: "Lenda holandesa. Três vezes Bola de Ouro e autor de um dos gols mais famosos da Euro.",
    tags: "van basten holanda milan bola de ouro atacante"
  },
  {
    titulo: "Michel Platini",
    descricao: "Craque francês. Tricampeão consecutivo da Bola de Ouro (1983–85).",
    tags: "platini frança juventus bola de ouro"
  },
  {
    titulo: "Gerd Müller",
    descricao: "O 'Bombardeiro'. Artilheiro alemão histórico e campeão mundial de 1974.",
    tags: "gerd muller alemanha bayern artilheiro copa 1974"
  },
  {
    titulo: "Jairzinho",
    descricao: "O 'Furacão'. Marcou em todos os jogos da Copa de 1970, algo único na história.",
    tags: "jairzinho brasil copa 1970 furacão"
  },
  {
    titulo: "Zico",
    descricao: "O 'Galinho'. Ídolo do Flamengo e um dos maiores camisas 10 da história.",
    tags: "zico flamengo brasil galinho 10"
  },
  {
    titulo: "Alfredo Di Stéfano",
    descricao: "Uma das maiores lendas do futebol mundial. Ídolo do Real Madrid, onde conquistou cinco Champions seguidas. Jogador completo e dominante.",
    tags: "di stefano real madrid lenda argentina genio"
  },
  {
    titulo: "Rivelino",
    descricao: "Um dos maiores camisas 10 do Brasil. Famoso pelos dribles, chute potente e o clássico elástico. Campeão mundial em 1970.",
    tags: "rivelino brasil 1970 corinthians fluminense elastico"
  },
  {
    titulo: "Sócrates",
    descricao: "Craque intelectual e líder da democracia corinthiana. Estilo elegante, passes perfeitos e grande visão de jogo.",
    tags: "socrates brasil corinthians meia democracia"
  },
  {
    titulo: "Paolo Maldini",
    descricao: "Símbolo do Milan. Um dos maiores defensores da história, jogando em alto nível por mais de duas décadas.",
    tags: "maldini milan italia defensor lenda"
  },
  {
    titulo: "Johan Cruyff (técnico)",
    descricao: "Transformou o Barcelona moderno. Criou a base do tiki-taka e formou a geração que dominaria o mundo.",
    tags: "cruyff técnico barcelona tiki taka lenda"
  },
  {
    titulo: "Gigi Riva",
    descricao: "Ícone italiano e maior artilheiro da Azzurra. Símbolo do Cagliari.",
    tags: "riva italia atacante lenda"
  },
  {
    titulo: "Estádio do Wembley",
    descricao: "O 'Templo do Futebol' inglês. Palco de grandes decisões, incluindo a final da Copa de 1966.",
    tags: "wembley inglaterra londres estádio"
  },
  {
    titulo: "San Siro",
    descricao: "Compartilhado por Milan e Inter. Um dos templos do futebol italiano.",
    tags: "san siro milan inter italia estádio"
  },
  {
    titulo: "La Bombonera",
    descricao: "Estádio do Boca Juniors, famoso pela atmosfera única e arquibancadas vibrantes.",
    tags: "bombonera boca juniors argentina estádio"
  },
  {
    titulo: "Estádio Azteca",
    descricao: "Local da 'Mão de Deus' e do 'Gol do Século' de Maradona. Sediou duas finais de Copa.",
    tags: "azteca mexico maradona copa estádio"
  },
  {
    titulo: "Rinus Michels",
    descricao: "Criador do 'Futebol Total'. Revolucionou o esporte com a Holanda e comandou Cruyff no Ajax.",
    tags: "rinus michels holanda futebol total técnico ajax"
  },
  {
    titulo: "Telê Santana",
    descricao: "Técnico da Seleção de 1982 e 1986. Famoso pelo futebol ofensivo e elegante. Ídolo do São Paulo campeão mundial.",
    tags: "telê santana brasil são paulo 1982 técnico"
  },
  {
    titulo: "Vittorio Pozzo",
    descricao: "Único técnico bicampeão mundial consecutivo (1934 e 1938) com a Itália.",
    tags: "vittorio pozzo italia técnico copa"
  },
  {
    titulo: "Alex Ferguson",
    descricao: "O maior técnico da história do Manchester United. Construiu uma dinastia com 13 Premier Leagues.",
    tags: "ferguson united técnico escócia premier"
  },
  {
    titulo: "Arrigo Sacchi",
    descricao: "Criador do Milan dos anos 80. Mudou o futebol com pressão, linhas compactas e intensidade.",
    tags: "sacchi milan italia técnico"
  },
    {
    titulo: "Helenio Herrera",
    descricao: "O 'Mago'. Criador do catenaccio moderno e multicampeão com a Inter de Milão.",
    tags: "helenio herrera inter catenaccio técnico"
  },
  {
    titulo: "Ajax de 1970",
    descricao: "Time lendário de Johan Cruyff e Rinus Michels. Criador do Futebol Total. Tricampeão europeu (1971–73).",
    tags: "ajax holanda cruijff futebol total 1970"
  },
  {
    titulo: "Brasil de 1970",
    descricao: "A maior seleção da história para muitos. Liderada por Pelé, conquistou a Copa com futebol mágico.",
    tags: "brasil 1970 pele copa mexico lendario"
  },
  {
    titulo: "Milan de Arrigo Sacchi",
    descricao: "Time revolucionário de pressão e linha alta. Vanucci, Gullit, Rijkaard e Maldini dominaram a Europa.",
    tags: "milan sacchi italia 1989 1990 maldini gullit"
  },
  {
    titulo: "Barcelona de Guardiola",
    descricao: "Equipe que mudou o futebol moderno com o tiki-taka. Messi, Xavi e Iniesta em seu auge.",
    tags: "barcelona guardiola messi tiki taka espanha"
  },
  {
    titulo: "Real Madrid Galácticos",
    descricao: "Era dos superastros: Zidane, Ronaldo, Figo, Beckham. Dominância global em marketing e protagonismo.",
    tags: "real madrid galacticos zidane figo ronaldo beckham"
  },
  {
    titulo: "Inter de Helenio Herrera",
    descricao: "Conhecida como Grande Inter. Criou o catenaccio e venceu tudo nos anos 60.",
    tags: "inter milao herrera catenaccio italia"
  },
  {
    titulo: "Liverpool dos anos 80",
    descricao: "Time dominante da Inglaterra. Várias Champions e domínio nacional.",
    tags: "liverpool anos 80 inglaterra europa ynwa"
  },
  {
    titulo: "São Paulo de Telê Santana",
    descricao: "Campeão mundial de 1992 e 1993. Futebol refinado e histórico.",
    tags: "sao paulo tele santana mundial 1992 1993 brasil"
  },
  {
    titulo: "George Best",
    descricao: "Ídolo máximo do Manchester United. Brilhou nos anos 60 com habilidade absurda.",
    tags: "best manchester united irlanda atacante"
  },
  {
    titulo: "Marco van Basten",
    descricao: "Um dos maiores atacantes da história. Três vezes Bola de Ouro.",
    tags: "van basten holanda milan atacante"
  },
  {
    titulo: "Roberto Baggio",
    descricao: "Craque italiano, gênio do drible e visão de jogo. Bola de Ouro de 1993.",
    tags: "baggio italia juventus milan"
  },
  {
    titulo: "Thierry Henry",
    descricao: "Maior ídolo do Arsenal. Campeão mundial em 1998 e lenda da Premier League.",
    tags: "henry arsenal franca atacante"
  },
  {
    titulo: "Fabio Cannavaro",
    descricao: "Zagueiro italiano e Bola de Ouro de 2006. Capitão do título mundial.",
    tags: "cannavaro italia 2006 zagueiro"
  },
  {
    titulo: "Andrés Iniesta",
    descricao: "Autor do gol do título mundial da Espanha em 2010 e lenda do Barcelona.",
    tags: "iniesta barcelona espanha 2010 meia"
  },
  {
    titulo: "Pep Guardiola",
    descricao: "Revolucionou o futebol moderno com o Barcelona. Mestre do tiki-taka.",
    tags: "guardiola barcelona city tiki taka tecnico"
  },
  {
    titulo: "José Mourinho",
    descricao: "O 'Special One'. Campeão por Porto, Inter e Chelsea. Mestre do jogo tático.",
    tags: "mourinho tecnico porto inter chelsea"
  },
  {
    titulo: "Carlo Ancelotti",
    descricao: "O técnico mais vencedor da Champions. Calmaria e eficiência.",
    tags: "ancelotti tecnico milan real madrid champions"
  },
  {
    titulo: "Vicente del Bosque",
    descricao: "Técnico da Espanha campeã da Copa de 2010 e Euro 2012.",
    tags: "del bosque espanha 2010 2012 tecnico"
  },
  {
    titulo: "Luis Aragonés",
    descricao: "Pai do estilo espanhol moderno. Campeão da Euro 2008.",
    tags: "aragonés espanha euro tecnico"
  },
  {
    titulo: "Marcelo Bielsa",
    descricao: "O 'El Loco'. Uma das maiores mentes táticas da história.",
    tags: "bielsa argentino tecnico leeds chile"
  },
  {
    titulo: "Champions League",
    descricao: "O maior torneio de clubes do mundo. Disputado pelos campeões europeus desde 1955.",
    tags: "champions europa uefa maior clubes"
  },
  {
    titulo: "Copa Libertadores",
    descricao: "Principal torneio da América do Sul. Rivalidade intensa e tradição pesada.",
    tags: "libertadores conmebol america sul"
  },
  {
    titulo: "Premier League",
    descricao: "O campeonato nacional mais competitivo do planeta. Disputado na Inglaterra.",
    tags: "premier league inglaterra futebol"
  },
  {
    titulo: "La Liga",
    descricao: "Elite do futebol espanhol, lar de Real Madrid e Barcelona.",
    tags: "la liga espanha real barcelona"
  },
  {
    titulo: "Serie A",
    descricao: "Tradicional liga italiana, marcada por tática e jogadores históricos.",
    tags: "serie a italia calcio"
  },
  {
    titulo: "Bundesliga",
    descricao: "Campeonato alemão. Casa do Bayern e grandes atmosferas de estádio.",
    tags: "bundesliga alemanha bayern"
  },
  {
    titulo: "Eurocopa",
    descricao: "Principal torneio de seleções da Europa. Altíssimo nível técnico.",
    tags: "eurocopa europa selecoes"
  },
  {
    titulo: "Copa América",
    descricao: "A competição continental mais antiga do mundo, disputada na América do Sul.",
    tags: "copa america selecoes sul"
  },
  {
    titulo: "Mundial de Clubes",
    descricao: "Decide o melhor clube do mundo entre campeões continentais.",
    tags: "mundial clubes fifa melhor clube"
  },
  {
    titulo: "Stanley Matthews",
    descricao: "Primeiro Ballon d'Or da história. Craque inglês dos anos 40 e 50.",
    tags: "stanley matthews inglaterra primeiro bola ouro"
  },
  {
    titulo: "Tostão",
    descricao: "Gênio do time de 1970. Inteligência absurda e técnica refinada.",
    tags: "tostao brasil 1970 cruzeiro"
  },
  {
    titulo: "Gaetano Scirea",
    descricao: "Zagueiro italiano elegante e símbolo da Juventus.",
    tags: "scirea juventus italia"
  },
  {
    titulo: "Paolo Rossi",
    descricao: "Herói da Copa de 1982. Artilheiro da campanha italiana.",
    tags: "paolo rossi italia 1982 artilheiro"
  },
  {
    titulo: "Lothar Matthäus",
    descricao: "Campeão mundial em 1990. Bola de Ouro e ícone alemão.",
    tags: "matthaus alemanha inter bayern"
  },
  {
    titulo: "Franco Baresi",
    descricao: "Lenda defensiva do Milan. Um dos maiores zagueiros de todos os tempos.",
    tags: "baresi milan zagueiro italia"
  },
  {
    titulo: "Raúl",
    descricao: "Lenda do Real Madrid. Artilheiro histórico antes de Cristiano e Benzema.",
    tags: "raul real madrid atacante"
  },
  {
    titulo: "Kaká",
    descricao: "Bola de Ouro de 2007. Ídolo do Milan e campeão mundial.",
    tags: "kaka brasil milan bola de ouro"
  },
  {
    titulo: "Fabio Capello",
    descricao: "Técnico italiano multicampeão por Milan, Real Madrid e Roma.",
    tags: "capello milan real madrid italia tecnico"
  },
  {
    titulo: "Zagallo",
    descricao: "Primeiro a ganhar a Copa como jogador e técnico.",
    tags: "zagallo brasil tecnico copa"
  },
  {
    titulo: "Old Trafford",
    descricao: "O Teatro dos Sonhos. Estádio do Manchester United.",
    tags: "old trafford united inglaterra estadio"
  },
  {
    titulo: "Anfield",
    descricao: "'You'll Never Walk Alone'. Casa do Liverpool.",
    tags: "anfield liverpool inglaterra estadio"
  },
  {
    titulo: "Morumbi",
    descricao: "Casa histórica do São Paulo FC.",
    tags: "morumbi sao paulo brasil estadio"
  },
  {
    titulo: "Hungria de 1954",
    descricao: "A Máquina Húngara de Puskás. Considerada uma das maiores seleções a não vencer a Copa.",
    tags: "hungria 1954 puskas"
  },
  {
    titulo: "Holanda de 1974",
    descricao: "A Laranja Mecânica comandada por Cruyff. Futebol Total.",
    tags: "holanda 1974 cruyff laranja mecanica"
  },
  {
    titulo: "França de 1998",
    descricao: "Time forte e técnico campeão do mundo em casa.",
    tags: "frança 1998 zidane campeao"
  },
  {
    titulo: "Espanha de 2008–2012",
    descricao: "Domínio absoluto do futebol mundial. Euro 2008, Copa 2010 e Euro 2012.",
    tags: "espanha tiki taka xavi iniesta"
  },
  {
    titulo: "Argentina de 1986",
    descricao: "A seleção de Maradona e da Mão de Deus.",
    tags: "argentina 1986 maradona"
  },
  {
    titulo: "Brasileirão",
    descricao: "O campeonato nacional mais equilibrado do mundo. Muitos campeões diferentes.",
    tags: "brasileirao brasil serie a"
  },
  {
    titulo: "Liga dos Campeões da Ásia",
    descricao: "Principal torneio de clubes da Ásia.",
    tags: "asia champions afc"
  },
  {
    titulo: "Liga dos Campeões da África",
    descricao: "Competição mais importante do continente africano.",
    tags: "africa champions caf"
  },
  {
    titulo: "MLS",
    descricao: "Liga dos EUA em forte crescimento, atraindo estrelas.",
    tags: "mls eua campeonatos"
  },
  {
    titulo: "Liga MX",
    descricao: "Um dos campeonatos mais fortes da América do Norte.",
    tags: "liga mx mexico"
  },
  {
    titulo: "Cristiano Ronaldo",
    descricao: "CR7, a máquina portuguesa. Maior artilheiro oficial da história do futebol.",
    tags: "portugal real madrid artilheiro"
  },
  {
    titulo: "Seleção do Brasil",
    descricao: "A maior campeã da história: 5 Copas (1958, 1962, 1970, 1994, 2002).",
    tags: "brasil seleção copa"
  },
  {
    titulo: "Seleção da Alemanha",
    descricao: "4 Copas (1954, 1974, 1990, 2014). Potência histórica.",
    tags: "alemanha seleção copa"
  },
  {
    titulo: "Seleção da Itália",
    descricao: "4 Copas (1934, 1938, 1982, 2006).",
    tags: "italia seleção copa"
  },
  {
    titulo: "Seleção da Argentina",
    descricao: "3 Copas (1978, 1986, 2022).",
    tags: "argentina seleção copa"
  },
  {
    titulo: "Seleção da França",
    descricao: "2 Copas (1998, 2018).",
    tags: "frança seleção copa"
  },
  {
    titulo: "Seleção do Uruguai",
    descricao: "2 Copas (1930, 1950).",
    tags: "uruguai seleção copa"
  },
  {
    titulo: "Libertadores",
    descricao: "A maior competição de clubes da América do Sul.",
    tags: "america do sul libertadores conmebol"
  },
  {
    titulo: "Série A",
    descricao: "O lendário campeonato italiano.",
    tags: "italia serie a"
  }
];

let data = [];

fetch("http://localhost:3000/api/dados")
    .then(res => res.json())
    .then(json => { 
        dados = json;
        console.log("Dados carregados:", dados);
    })
    .catch(err => console.log("Erro ao carregar JSON:", err));

fetch("data.json")
    .then(res => res.json())
    .then(json => {
        dados = json; 
        console.log("JSON carregado:", dados);
    })
    .catch(err => console.error("Erro ao carregar JSON:", err));

function pesquisar() {
    let termo = document.getElementById('campo-pesquisa').value.toLowerCase();
    let html = '';

    dados.forEach(d => {
        if (
            d.titulo.toLowerCase().includes(termo) ||
            d.tags.toLowerCase().includes(termo)
        ) {
            html += `
                <div class="item-resultado">
                    <h2>${d.titulo}</h2>
                    <p>${d.descricao}</p>
                </div>
            `;
        }
    });

    document.getElementById('resultados-pesquisa').innerHTML =
        html || '<p style="color:#aaa; text-align:center;">Nenhum resultado encontrado.</p>';
}

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".stadium-card");

    cards.forEach(card => {
        const slideContainer = card.querySelector(".slideshow");
        const urls = JSON.parse(card.getAttribute("data-slides"));

        urls.forEach((url, index) => {
            const img = document.createElement("img");
            img.src = url;
            img.classList.add("slide");
            if (index === 0) img.classList.add("active");
            slideContainer.appendChild(img);
        });

        const slides = slideContainer.querySelectorAll("img");
        let i = 0;

        setInterval(() => {
            slides[i].classList.remove("active");
            i = (i + 1) % slides.length;
            slides[i].classList.add("active");
        }, 3000);
    });
});

function mudarAba(aba) {
    document.querySelectorAll('.section-content').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(aba).classList.add('active');
    
    const btns = document.querySelectorAll('.nav-btn');
    if(aba === 'explorar') btns[0].classList.add('active');
    if(aba === 'game') btns[1].classList.add('active');
    if(aba === 'tabelas') {
        btns[2].classList.add('active');
        renderizarTabela();
    }
}

function chutar(dir) {
    const bola = document.getElementById('bola');
    const gol = document.getElementById('goleiro');
    
    bola.style.transition='none'; gol.style.transition='none';
    bola.style.transform='translateX(-50%)'; bola.style.bottom='50px'; gol.style.transform='translateX(-50%)';
    void bola.offsetWidth; 

    bola.style.transition='all 0.6s'; gol.style.transition='all 0.5s';
    
    const r = Math.random();
    let gDir = r < 0.33 ? 'esquerda' : r < 0.66 ? 'centro' : 'direita';
    
    let bX = dir === 'esquerda' ? '-250%' : dir === 'direita' ? '150%' : '-50%';
    let gX = gDir === 'esquerda' ? '-200%' : gDir === 'direita' ? '100%' : '-50%';
    
    bola.style.transform = `translateX(${bX})`; 
    bola.style.bottom = '300px';
    gol.style.transform = `translateX(${gX})`;

    setTimeout(() => {
        let narr = document.getElementById('narracao');
        if(dir === gDir) {
            narr.innerText = "DEFENDEU! Que pena!"; 
            narr.style.color = "red";
            document.getElementById('score-pc').innerText = parseInt(document.getElementById('score-pc').innerText) + 1;
        } else {
            narr.innerText = "GOOOOOOOOL! Golaço!"; 
            narr.style.color = "lime";
            document.getElementById('score-player').innerText = parseInt(document.getElementById('score-player').innerText) + 1;
        }
    }, 600);
    
    setTimeout(() => { 
        bola.style.bottom='50px'; 
        bola.style.transform='translateX(-50%)'; 
    }, 2000);
}

function atualizarFooter() {
    const footer = document.querySelector("footer");
    const alturaPagina = document.documentElement.scrollHeight;
    const alturaTela = window.innerHeight;


    if (alturaPagina > alturaTela + 20) {
        footer.classList.add("fixo");
    } else {
        footer.classList.remove("fixo");
    }
}
window.addEventListener("scroll", () => {
    const footer = document.querySelector("footer");

    if (!footer.classList.contains("fixo")) return;

    const alturaTotal = document.documentElement.scrollHeight;
    const alturaTela = window.innerHeight;
    const scroll = window.scrollY + alturaTela;

    if (scroll >= alturaTotal - 10) {
        footer.classList.add("mostrar");
    } else {
        footer.classList.remove("mostrar");
    }
});

window.addEventListener("load", atualizarFooter);
window.addEventListener("resize", atualizarFooter);

