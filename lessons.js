// Biblioteca oficial do B Course. Cada capítulo contém introdução, vídeos e orientações.
// Os trechos e as observações distinguem aulas específicas de complementos compartilhados.
// Conteúdo de estudo: a aplicação com parceiro deve ser orientada por um treinador.
const lessons = [
  {
    "id": "aquecimento",
    "title": "Aquecimento",
    "intro": "O aquecimento prepara tornozelos, quadris, tronco e ombros para os deslocamentos e golpes. A intensidade sobe aos poucos, terminando com movimentos leves de boxe; ele deve preparar você para a parte técnica, sem esgotar os braços ou as pernas.",
    "focus": [
      "Aumente o ritmo aos poucos.",
      "Gire quadril e tronco sem travar os joelhos.",
      "Termine com passos e golpes leves."
    ],
    "mistakes": [
      "Acompanhar os saltos e acelerações finais do professor mesmo quando a respiração já impede manter a postura.",
      "Travar os joelhos e buscar toda a rotação apenas na lombar.",
      "Fazer os golpes de aquecimento com força máxima e chegar à técnica com os ombros cansados."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=so_bEQS91hE&t=85s",
        "caption": "Trecho: 1:25-4:26. Rotina curta para preparar a prática."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=bgtR0Hnbstc&t=180s",
        "caption": "Trecho: 3:00-9:06. Versão mais longa; adapte os trechos de maior esforço."
      },
      {
        "title": "3. FightCamp | Flo",
        "src": "https://www.youtube.com/watch?v=VoOCZ5BnaJg&t=36s",
        "caption": "Trecho: 0:36-5:39. Outra opção de mobilidade e ativação geral."
      }
    ]
  },
  {
    "id": "base",
    "title": "Base e guarda",
    "intro": "A base combina distância entre os pés, joelhos disponíveis para se mover e uma guarda que permite atacar sem reorganizar o corpo. Na base ortodoxa, o lado esquerdo fica à frente; na canhota, o direito. A largura e os ângulos precisam permitir passos nas quatro direções.",
    "focus": [
      "Separe os pés também para os lados.",
      "Deixe os joelhos destravados.",
      "Aproxime os cotovelos das costelas."
    ],
    "mistakes": [
      "Posicionar os pés na mesma linha, como numa corda bamba: qualquer ação lateral exige recuperar o equilíbrio.",
      "Abrir demais a distância entre os pés e precisar juntá-los antes de conseguir andar.",
      "Girar o tronco tanto de lado que a mão de trás fica longe demais para golpear sem uma preparação extra."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp | Tommy Duquette",
        "src": "https://www.youtube.com/watch?v=SjLXzCpRS8U&t=35s",
        "caption": "Trecho: 0:35-2:28. Aula principal: pés, postura e mãos; guarda em 1:56."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=Pe1dxJUaoyo",
        "caption": "Trecho: Vídeo inteiro. Segunda explicação, curta e direta."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=kKDHdsVN0b8&t=47s",
        "caption": "Trecho: 0:47-2:18. Compare equilíbrio e distribuição da postura."
      },
      {
        "title": "4. FightCamp",
        "src": "https://www.youtube.com/watch?v=6I4tjlp1_6o&t=30s",
        "caption": "Trecho: A partir de 0:30. Revisão dos erros de base e guarda."
      }
    ]
  },
  {
    "id": "sombra",
    "title": "Sombra: fundamentos",
    "intro": "Na sombra, você ensaia posicionamento, golpes e respostas contra uma referência imaginada. Ela começa aqui com base e passos; jab e combinações entram conforme forem aprendidos. Um tema por vez torna mais fácil perceber se o gesto mantém a mesma forma ao longo das repetições.",
    "focus": [
      "Escolha um tema por sequência.",
      "Mantenha um alvo imaginado à frente.",
      "Recomponha o espaço dos pés após a sequência."
    ],
    "mistakes": [
      "Trocar de adversário imaginado a cada golpe e acabar atacando em direções sem relação com os pés.",
      "Acelerar a ponto de o braço voltar por baixo ou os pés se juntarem, repetindo o erro sem perceber.",
      "Copiar sequências livres dos professores antes de conhecer seus golpes e saídas."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=ctU1GdOwM6E&t=15s",
        "caption": "Trecho: 0:15-3:38. Principal: propósito, visualização e tema. Os rounds posteriores incluem recursos mais avançados."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=fWfsbL2ulj8&t=60s",
        "caption": "Trecho: 1:00-5:05; 5:06-9:15. Princípios técnicos e movimentação."
      },
      {
        "title": "3. Precision Striking",
        "src": "https://www.youtube.com/watch?v=yPm3x62dhr8&t=159s",
        "caption": "Trecho: 2:39-7:34. Visualização, posicionamento e sequência simples com saída."
      }
    ]
  },
  {
    "id": "pes",
    "title": "Avançar e recuar",
    "intro": "Avançar e recuar ajusta o alcance sem abandonar a posição de combate. No passo básico, o pé mais próximo da direção desejada inicia o movimento e o outro recompõe a base. Os passos devem permitir parar e mudar de sentido sem uma correção extra.",
    "focus": [
      "Avance com o pé da frente primeiro.",
      "Recue com o pé de trás primeiro.",
      "Recomponha o espaço entre os pés."
    ],
    "mistakes": [
      "Ao recuar, puxar o pé da frente primeiro e encostar os pés antes de conseguir afastar o de trás.",
      "Dar um passo inicial longo demais e ficar com as pernas abertas enquanto tenta recuperar o outro pé.",
      "Inclinar o peito para avançar e deixar o quadril e o pé de trás atrasados."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=dg2Jp3F30Lw&t=110s",
        "caption": "Trecho: 1:50: avançar; 3:09: recuar. Referência principal para os passos para frente e para trás."
      },
      {
        "title": "2. Coach Eddie",
        "src": "https://www.youtube.com/watch?v=wbEN_tPFYMQ&t=32s",
        "caption": "Trecho: 0:32-1:32; exercícios em 2:51-3:12. Explicação e prática dos passos sem golpes."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=kKDHdsVN0b8&t=138s",
        "caption": "Trecho: 2:18-2:56. Revisão breve do deslocamento básico."
      },
      {
        "title": "4. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=ZE6IVZ-MQUA&t=43s",
        "caption": "Trecho: 0:43-1:49; 1:54-4:16. Execução e erros dos deslocamentos."
      }
    ]
  },
  {
    "id": "passos-laterais",
    "title": "Passos laterais",
    "intro": "O deslocamento lateral muda sua posição para a direita ou a esquerda sem trocar a perna da frente. O pé do lado para o qual você vai abre o caminho; o outro acompanha. A orientação da guarda deve continuar relacionada ao alvo.",
    "focus": [
      "Mova primeiro o pé do lado escolhido.",
      "Mantenha a mesma perna à frente.",
      "Recupere a largura da base."
    ],
    "mistakes": [
      "Levar o pé de dentro primeiro e cruzar as pernas ao tentar sair para o lado.",
      "Dar um salto lateral e aterrissar com os dois pés juntos, sem base para responder.",
      "Deslizar para o lado enquanto o tronco continua apontado para onde o alvo estava."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=dg2Jp3F30Lw&t=227s",
        "caption": "Trecho: A partir de 3:47. Passos para os lados."
      },
      {
        "title": "2. Coach Eddie",
        "src": "https://www.youtube.com/watch?v=wbEN_tPFYMQ&t=93s",
        "caption": "Trecho: 1:33-1:55; 4:27-4:54. Laterais e exercício nas quatro direções."
      },
      {
        "title": "3. Precision Striking",
        "src": "https://www.youtube.com/watch?v=VP5Ng9zAWGI&t=421s",
        "caption": "Trecho: 7:01-8:33. Detalhes dos deslocamentos laterais."
      },
      {
        "title": "4. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=pjuKrhH_muQ&t=57s",
        "caption": "Trecho: 0:57-2:58. Revisão: não cruzar nem juntar os pés."
      },
      {
        "title": "5. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=6AEGQrDu9C8&t=53s",
        "caption": "Trecho: 0:53-3:35. Laterais e progressões com golpes; use apenas os que já aprendeu."
      }
    ]
  },
  {
    "id": "distancias",
    "title": "Distâncias",
    "intro": "A distância útil é a que permite alcançar o alvo com a trajetória do golpe e terminar em posição de se defender. Jab e direto exigem um espaço diferente dos golpes curtos. Se o adversário muda de lugar, os pés precisam reajustar o alcance.",
    "focus": [
      "Confira o alcance sem projetar o peito.",
      "Entre e saia sem juntar os pés.",
      "Compare o espaço dos retos e curvos."
    ],
    "mistakes": [
      "Testar o alcance inclinando o corpo até tocar o alvo e confundir esse limite com sua distância de trabalho.",
      "Usar no gancho curto a mesma distância do jab e acabar esticando o braço para procurar o alvo.",
      "Repetir golpes de um ponto fixo mesmo depois de o alvo se afastar, compensando com a cintura."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=QnEE6RlxuBQ&t=18s",
        "caption": "Trecho: 0:18-4:40. Principal: noção de alcance e posicionamento."
      },
      {
        "title": "2. fightTIPS",
        "src": "https://www.youtube.com/watch?v=-B3Oi2jxIEc&t=32s",
        "caption": "Trecho: 0:32-2:32. Compare as distâncias; exercício com parceiro em 3:21-4:12."
      },
      {
        "title": "3. Oliver Betts",
        "src": "https://www.youtube.com/watch?v=nsdA5njPYUo&t=32s",
        "caption": "Trecho: 0:32-2:56. Complemento de posicionamento dos pés; não é uma aula completa de distância."
      }
    ]
  },
  {
    "id": "retos",
    "title": "Jab",
    "intro": "O jab é o golpe reto da mão da frente. Ele pode medir o alcance, ocupar a guarda adversária e preparar o direto. A mão parte da posição de guarda e volta por uma trajetória curta, sem precisar de um balanço preparatório.",
    "focus": [
      "Saia da guarda sem recuar a mão.",
      "Conduza o punho em linha ao alvo.",
      "Recolha pelo caminho de ida."
    ],
    "mistakes": [
      "Abrir o cotovelo antes de estender o braço, anunciando a saída do golpe.",
      "Dar uma pequena puxada na mão para ganhar força e transformar o jab em um movimento de duas etapas.",
      "Deixar a mão cair depois da extensão e voltar à guarda por baixo, abrindo uma janela para o direto adversário."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp | Tommy Duquette",
        "src": "https://www.youtube.com/watch?v=YsFK1MMDQgk&t=46s",
        "caption": "Trecho: 0:46-2:13. Principal: mecânica inicial do jab."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=CmpqqsmiP70&t=58s",
        "caption": "Trecho: 0:58-3:48; 3:48-5:20. Execução e erros comuns."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=ArQ50PXMCj4&t=268s",
        "caption": "Trecho: 4:28-10:10. Explicação mais longa para revisar detalhes."
      },
      {
        "title": "4. FightCamp",
        "src": "https://www.youtube.com/watch?v=e6UNuMxBIdE&t=68s",
        "caption": "Trecho: 1:08: técnica; 2:40: erros; 5:58: revisão. Outra aula dedicada ao jab."
      }
    ]
  },
  {
    "id": "catch",
    "title": "Catch do jab",
    "intro": "No catch, a luva de trás recebe o jab em um movimento curto à frente da guarda. A defesa procura interceptar o golpe sem perseguir a mão adversária. A diferença entre ensaiar o gesto e acertar o tempo depende de exercícios orientados com estímulo.",
    "focus": [
      "Receba com a palma da luva.",
      "Faça um deslocamento curto da mão.",
      "Recolha a mão após a recepção."
    ],
    "mistakes": [
      "Esticar o braço para buscar o jab longe do rosto, deixando espaço para uma finta seguida de gancho.",
      "Segurar a luva colada ao rosto e permitir que o impacto a empurre contra ele.",
      "Tentar receber todo golpe na mesma mão, inclusive quando o adversário muda o lado ou o alvo do ataque."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=TFMWgifW1Wo&t=44s",
        "caption": "Trecho: 0:44-1:40. Principal: demonstração compacta."
      },
      {
        "title": "2. FightCamp",
        "src": "https://www.youtube.com/watch?v=_wlSoYWIrbI&t=305s",
        "caption": "Trecho: 5:05-6:15. Outra demonstração da defesa com a luva."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=4l8JAOmm_hM&t=71s",
        "caption": "Trecho: 1:11-2:05; 2:09-3:30. Execução e erros."
      }
    ]
  },
  {
    "id": "cobertura",
    "title": "Cobertura da cabeça",
    "intro": "A cobertura fecha os caminhos até a cabeça usando luvas e antebraços. A posição muda conforme o golpe vem reto ou pelo lado; proteger o centro não fecha automaticamente a lateral. Depois do contato, a guarda precisa permitir enxergar e sair da linha de ataque.",
    "focus": [
      "Feche o caminho com luva e antebraço.",
      "Ajuste o antebraço ao lado atacado.",
      "Observe o alvo sem virar o rosto."
    ],
    "mistakes": [
      "Colar as duas luvas na testa e abrir os cotovelos, expondo o corpo sem necessariamente fechar a lateral da cabeça.",
      "Virar o rosto para longe do golpe e perder a visão do próximo ataque.",
      "Estender as mãos para fora a cada contato, deixando um intervalo aberto entre bloqueios consecutivos."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=4ygPAauHzlY&t=120s",
        "caption": "Trecho: 2:00-3:25; 3:25-5:40. Principal: execução e erros."
      },
      {
        "title": "2. FightCamp",
        "src": "https://www.youtube.com/watch?v=_wlSoYWIrbI&t=25s",
        "caption": "Trecho: 0:25-3:17. Explicação e repetições."
      },
      {
        "title": "3. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=TFMWgifW1Wo&t=100s",
        "caption": "Trecho: 1:40-2:18; 2:36-3:34. Bloqueios para direto e gancho."
      }
    ]
  },
  {
    "id": "direto",
    "title": "Direto",
    "intro": "O direto é o golpe reto da mão de trás. A ação da perna de trás e a rotação do quadril e do ombro ajudam a levar essa mão até o alvo. O giro precisa produzir alcance sem arrastar o corpo para fora da base.",
    "focus": [
      "Coordene pé de trás, quadril e ombro.",
      "Leve o punho em linha ao alvo.",
      "Recolha sem continuar girando."
    ],
    "mistakes": [
      "Girar apenas a ponta do pé de trás enquanto o quadril quase não participa do golpe.",
      "Puxar o cotovelo para trás antes de socar, mostrando a preparação ao adversário.",
      "Empurrar o tronco além da perna da frente e precisar dar um passo para recuperar o equilíbrio."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp | Tommy Duquette",
        "src": "https://www.youtube.com/watch?v=YsFK1MMDQgk&t=133s",
        "caption": "Trecho: 2:13-4:37. Principal: mecânica do direto."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=IJIBBBQVIMw&t=91s",
        "caption": "Trecho: 1:31-3:04; 3:07-4:42. Execução e erros comuns."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=sK-6Ujp3KYY&t=71s",
        "caption": "Trecho: 1:11-4:50; 6:24-6:35. Erros, execução e revisão curta."
      }
    ]
  },
  {
    "id": "jab-direto",
    "title": "Jab e direto (1-2)",
    "intro": "O 1-2 liga o jab ao direto. Enquanto o jab recolhe, o lado de trás entra na ação; os dois golpes fazem parte da mesma sequência, mantendo trajetórias distintas. A numeração usada aqui é 1 para jab e 2 para direto.",
    "focus": [
      "Recolha o jab ao entrar o direto.",
      "Encadeie os giros sem uma pausa longa.",
      "Termine o direto dentro da base."
    ],
    "mistakes": [
      "Deixar o jab esticado enquanto lança o direto, terminando com as duas mãos longe da cabeça.",
      "Fazer uma pausa para puxar a mão de trás antes do segundo golpe, quebrando a ligação da sequência.",
      "Chegar ao jab já no limite do alcance e se inclinar ainda mais para tentar encaixar o direto."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp | Tommy Duquette",
        "src": "https://www.youtube.com/watch?v=YsFK1MMDQgk&t=278s",
        "caption": "Trecho: 4:38-5:45. Principal: ligação básica entre os retos."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=vyTaKpylOcU&t=80s",
        "caption": "Trecho: 1:20-5:58. Correções da combinação."
      },
      {
        "title": "3. Precision Striking",
        "src": "https://www.youtube.com/watch?v=jJpx8_ZSqFU&t=1138s",
        "caption": "Trecho: 18:58-23:14. Comparação com passos: use depois do 1-2 parado; adie versões explosivas."
      }
    ]
  },
  {
    "id": "dois-jabs-direto",
    "title": "Dois jabs e direto (1-1-2)",
    "intro": "O 1-1-2 usa o segundo jab para prolongar a ação da mão da frente antes de soltar o direto. O primeiro jab precisa recolher o suficiente para que o segundo tenha uma saída real. O exemplo com aluno canhoto demonstra a mesma função com os lados invertidos.",
    "focus": [
      "Recolha antes do segundo jab.",
      "Mantenha o alcance nos dois jabs.",
      "Ligue o segundo jab ao direto."
    ],
    "mistakes": [
      "Tocar duas vezes com o braço quase esticado, sem recolher o primeiro jab para preparar o segundo.",
      "Dar dois passos de entrada sem recompor o pé de trás e terminar com a base longa demais.",
      "Lançar o direto antes de a mão da frente começar a voltar à proteção."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Pullman",
        "src": "https://www.youtube.com/watch?v=q6GAecA9HkU&t=21s",
        "caption": "Trecho: 0:21-1:48. Principal: demonstração com aluno canhoto."
      },
      {
        "title": "2. Precision Striking",
        "src": "https://www.youtube.com/watch?v=jJpx8_ZSqFU&t=2888s",
        "caption": "Trecho: 48:08-52:59. Outra construção da sequência."
      },
      {
        "title": "3. Final Round | Gary e Colleen",
        "src": "https://www.youtube.com/watch?v=Lr6qSLGql50",
        "caption": "Trecho: 0:00-1:18. Revisão curta da combinação."
      }
    ]
  },
  {
    "id": "jab-em-movimento",
    "title": "Jab em movimento",
    "intro": "O jab em movimento une a trajetória da mão a um ajuste de distância. A primeira referência combina passo e golpe; depois entram recuo e saída. O tamanho do passo deve permitir que o jab termine com os pés prontos para a ação seguinte.",
    "focus": [
      "Coordene o passo com a extensão.",
      "Traga o segundo pé para a base.",
      "Recolha o jab durante a saída."
    ],
    "mistakes": [
      "Dar o passo inteiro e só depois iniciar o jab, deixando uma entrada sem cobertura.",
      "Avançar apenas o pé da frente e repetir jabs com a perna de trás cada vez mais distante.",
      "Ao recuar com jab, puxar o tronco para trás e juntar os pés para compensar a perda de alcance."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Precision Striking",
        "src": "https://www.youtube.com/watch?v=jJpx8_ZSqFU&t=315s",
        "caption": "Trecho: 5:15-8:13; 12:56-16:50. Principal: passo com jab e integração de entrada e saída."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=ArQ50PXMCj4&t=988s",
        "caption": "Trecho: 16:28-18:54; 21:07-23:00. Avançar e recuar com o jab."
      },
      {
        "title": "3. Coach Eddie",
        "src": "https://www.youtube.com/watch?v=wbEN_tPFYMQ&t=193s",
        "caption": "Trecho: 3:13-3:35. Demonstração curta; compare com os passos da etapa 02."
      }
    ]
  },
  {
    "id": "parry",
    "title": "Parry do jab",
    "intro": "O parry muda a trajetória do jab com um contato breve da mão. Diferentemente de segurar o impacto no catch, ele desloca o golpe para fora do caminho. O desvio pode ser para baixo ou para o lado, conforme a aplicação demonstrada.",
    "focus": [
      "Desvie com um toque curto.",
      "Mantenha o cotovelo próximo do corpo.",
      "Recolha a mão logo após o contato."
    ],
    "mistakes": [
      "Varrer a mão muito para o lado e abrir o centro para o próximo golpe.",
      "Baixar a luva em antecipação, reagindo a uma finta antes de o jab sair.",
      "Tentar alcançar a luva adversária quando ela já está fora da sua distância de defesa."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. ExpertBoxing | Johnny",
        "src": "https://www.youtube.com/watch?v=HL261oRyURE&t=11s",
        "caption": "Trecho: 0:11-1:06; 1:06-1:49. Principal: desvio para baixo e para o lado."
      },
      {
        "title": "2. FightCamp | Aaron Swenson",
        "src": "https://www.youtube.com/watch?v=LkwuBRPX0jM&t=32s",
        "caption": "Trecho: 0:32-1:51. Outra explicação da defesa."
      },
      {
        "title": "3. Evolve | Drian",
        "src": "https://www.youtube.com/watch?v=4pLwHNTKQMc",
        "caption": "Trecho: Vídeo inteiro, cerca de 1 minuto. Complemento visual."
      }
    ]
  },
  {
    "id": "bloqueio-corpo",
    "title": "Bloqueio no corpo",
    "intro": "O bloqueio no corpo usa cotovelo e antebraço para fechar o caminho do golpe ao tronco. O ajuste acompanha o lado e a trajetória do ataque. A mão não precisa abandonar a cabeça para procurar o golpe junto à cintura.",
    "focus": [
      "Feche a costela com o cotovelo.",
      "Faça um ajuste curto do tronco.",
      "Feche o cotovelo sem baixar a luva da cabeça."
    ],
    "mistakes": [
      "Descer toda a mão para interceptar o golpe na barriga e deixar o rosto aberto à continuação.",
      "Abrir o cotovelo para fora ao tentar bloquear, criando justamente o espaço que deveria fechar.",
      "Inclinar o tronco sobre o ataque em vez de ajustar a proteção, comprometendo a posição para responder."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. TITLE | Justin",
        "src": "https://www.youtube.com/watch?v=MducA2RGxKU&t=9s",
        "caption": "Trecho: 0:09-1:15; 1:15-2:02. Principal: execução e exercício."
      },
      {
        "title": "2. FightCamp",
        "src": "https://www.youtube.com/watch?v=_wlSoYWIrbI&t=200s",
        "caption": "Trecho: 3:20-5:00. Explicação e repetições."
      },
      {
        "title": "3. fightTIPS",
        "src": "https://www.youtube.com/watch?v=8ngdo-q2WiA&t=8s",
        "caption": "Trecho: 0:08-0:35; 1:00-1:59. Compare bloqueios contra golpes curvos e retos; contragolpe fica para depois."
      }
    ]
  },
  {
    "id": "esquivas",
    "title": "Slip: esquiva lateral",
    "intro": "O slip retira a cabeça da linha de um golpe reto usando um deslocamento pequeno e coordenado do corpo. Ele pode ser feito para os dois lados, mas cada lado muda sua posição em relação às mãos adversárias. O objetivo não é fugir o mais longe possível.",
    "focus": [
      "Saia poucos centímetros da linha.",
      "Coordene joelhos e rotação do tronco.",
      "Mantenha a cabeça dentro da área dos apoios."
    ],
    "mistakes": [
      "Inclinar só o pescoço e deixar o restante do corpo rígido, sem criar uma posição útil para continuar.",
      "Levar a cabeça muito além do pé de apoio e precisar se erguer antes de responder.",
      "Fazer os dois lados no automático, sem identificar qual golpe está sendo esquivado."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=Aogd3xPuQxw&t=73s",
        "caption": "Trecho: 1:13-3:18; 4:16 até o final. Principal: execução e erros."
      },
      {
        "title": "2. Bambara Boxing",
        "src": "https://www.youtube.com/watch?v=mtlzLQwE4mI&t=393s",
        "caption": "Trecho: 6:33-11:54. Explicação com aluno."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=DOWc7NMSuEQ&t=48s",
        "caption": "Trecho: 0:48-2:00; 2:00-3:05. Amplitude, equilíbrio e exercício com corda."
      }
    ]
  },
  {
    "id": "duck",
    "title": "Duck: abaixar",
    "intro": "O duck reduz a altura da cabeça pela flexão dos joelhos, conservando uma posição organizada do tronco. Ele se distingue do slip, que sai para o lado, e do roll, que atravessa por baixo de um golpe. A profundidade depende do caminho que precisa ser evitado.",
    "focus": [
      "Baixe pela flexão dos joelhos.",
      "Desça sem apontar a cabeça para o chão.",
      "Suba recuperando a altura da base."
    ],
    "mistakes": [
      "Dobrar a cintura e apontar a cabeça para o chão, perdendo visão e posição para reagir.",
      "Agachar muito além do necessário e demorar para sair da parte baixa do movimento.",
      "Esticar totalmente as pernas ao subir e terminar mais alto do que a posição de guarda inicial."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=EM-RrqWpI-I&t=34s",
        "caption": "Trecho: 0:34-2:05. Principal: mecânica inicial."
      },
      {
        "title": "2. Bambara Boxing",
        "src": "https://www.youtube.com/watch?v=mtlzLQwE4mI&t=43s",
        "caption": "Trecho: 0:43-3:20. Variação mais dinâmica; use para comparar."
      },
      {
        "title": "3. Howcast | Adam",
        "src": "https://www.youtube.com/watch?v=VoGLTVBH1Qk&t=8s",
        "caption": "Trecho: 0:08-0:30; restante como complemento. Diferença entre duck e slip; depois há contragolpes."
      }
    ]
  },
  {
    "id": "circular",
    "title": "Movimentação circular",
    "intro": "Circular é mudar de posição ao redor de um alvo, conservando uma distância e uma orientação úteis. O trajeto combina pequenos passos e ajustes da base. Andar de lado em linha reta e circular não são a mesma ação.",
    "focus": [
      "Reoriente o tronco nos ajustes dos pés.",
      "Contorne o alvo em vez de seguir em linha reta.",
      "Confira a distância durante o arco."
    ],
    "mistakes": [
      "Caminhar lateralmente em linha reta e terminar fora de orientação em relação ao alvo.",
      "Fazer uma curva muito fechada, encostando sem perceber na distância dos golpes curtos.",
      "Cruzar o pé de trás pela frente para completar o círculo mais rápido."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tom Yankello",
        "src": "https://www.youtube.com/watch?v=CJxry6XP5HE",
        "caption": "Trecho: 0:00-3:52; restante como aprofundamento. Principal: deslocamento circular."
      },
      {
        "title": "2. Precision Striking",
        "src": "https://www.youtube.com/watch?v=VP5Ng9zAWGI&t=779s",
        "caption": "Trecho: 12:59-16:33. Preparação com sequência lateral; complemento, não aula exclusiva de circulação."
      },
      {
        "title": "3. Sweet Science of Fighting",
        "src": "https://www.youtube.com/watch?v=yAqQX0Ibtec",
        "caption": "Trecho: Vídeo inteiro. Outra demonstração de movimentação e orientação."
      },
      {
        "title": "4. Russell Stutely",
        "src": "https://www.youtube.com/watch?v=_w4mvqGvKUQ&t=144s",
        "caption": "Trecho: 2:24-3:37; 4:37-4:59. Aplicação posterior ao redor do saco, com golpes."
      }
    ]
  },
  {
    "id": "pivos",
    "title": "Pivô básico",
    "intro": "No pivô básico sobre o pé da frente, a base gira para mudar a orientação e criar um ângulo. O pé de apoio permite a rotação e o outro se reposiciona ao redor dele. Comece sem acrescentar o gancho ou a esquiva mostrados nas progressões.",
    "focus": [
      "Permita o giro no apoio da frente.",
      "Reposicione o pé de trás em arco.",
      "Gire a guarda junto com os pés."
    ],
    "mistakes": [
      "Prender a sola inteira no chão e torcer o joelho para forçar a mudança de direção.",
      "Mover apenas o pé de trás e deixar o peito apontado para a direção anterior.",
      "Dar um arco grande demais e terminar com os pés cruzados ou com a base excessivamente aberta."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=72M0E5LM92M&t=193s",
        "caption": "Trecho: 3:13-6:50. Principal: pivô básico. Adie o pivô com gancho mostrado depois."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=U1IO5bItV2M&t=35s",
        "caption": "Trecho: 0:35-2:25; marcações a partir de 4:07. Foco inicial no pivô sobre o pé da frente; não precisa estudar todas as variantes."
      },
      {
        "title": "3. Tom Yankello",
        "src": "https://www.youtube.com/watch?v=sKVV0WXdxDM&t=217s",
        "caption": "Trecho: 3:37-6:18. Integração com jab e passo; use após entender o pivô isolado."
      }
    ]
  },
  {
    "id": "curvos",
    "title": "Gancho da frente",
    "intro": "O gancho da frente, ou lead hook, chega ao alvo por uma trajetória lateral ligada à rotação do corpo. A curvatura e o ângulo do braço variam com o alcance. Nesta fase, compare execuções completas antes de misturar detalhes de ganchos curtos e longos.",
    "focus": [
      "Ligue o braço à rotação do tronco.",
      "Ajuste o arco à distância do alvo.",
      "Interrompa o giro após o golpe."
    ],
    "mistakes": [
      "Abrir a mão para o lado antes de golpear, criando um balanço que anuncia o gancho.",
      "Girar tanto que a mão atravessa toda a frente do corpo e o alvo sai do campo de visão.",
      "Tentar acertar um gancho curto de longe e abrir o braço no fim para alcançar o alvo."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=1ZZncRfkt0A&t=34s",
        "caption": "Trecho: 0:34-1:48; 2:24-3:00; 3:13-4:40. Principal: execução, câmera lenta e erros."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=URd4pL3gzbs&t=16s",
        "caption": "Trecho: 0:16 até o final; erros a partir de 1:19. Segunda explicação."
      },
      {
        "title": "3. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=vlLmPtwSQlM&t=40s",
        "caption": "Trecho: 0:40-2:24; 2:28-3:24. Mecânica e exercício."
      },
      {
        "title": "4. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=i3G3HsI1GGU&t=129s",
        "caption": "Trecho: 2:09-4:01. Outra explicação para o gancho de média distância."
      }
    ]
  },
  {
    "id": "gancho-tras",
    "title": "Gancho de trás",
    "intro": "O gancho de trás usa o lado posterior da base para levar a mão ao alvo por um arco lateral. O quadril participa do golpe sem arrastar o corpo para fora do apoio. Ele não é apenas um direto lançado com o cotovelo aberto.",
    "focus": [
      "Inicie a rotação pelo lado de trás.",
      "Mantenha punho e antebraço alinhados.",
      "Pare o giro dentro da sua base."
    ],
    "mistakes": [
      "Abrir o cotovelo antes de o corpo girar e desenhar um arco muito largo, visível desde a preparação.",
      "Lançar o peso inteiro sobre a perna da frente e precisar de um passo para não cair.",
      "Continuar o giro depois do alvo e terminar de lado, sem conseguir lançar a mão da frente."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=1ZZncRfkt0A&t=108s",
        "caption": "Trecho: 1:48-2:24; 3:00-3:13; 3:13-4:40. Principal: execução e erros."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=p8gygDywlt8&t=23s",
        "caption": "Trecho: 0:23-1:50; 1:51-2:45. Execução e erros."
      },
      {
        "title": "3. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=vlLmPtwSQlM&t=284s",
        "caption": "Trecho: 4:44-6:10. Comparação do gancho de trás."
      },
      {
        "title": "4. Coach Eddie",
        "src": "https://www.youtube.com/watch?v=GeP0ET_YjLs&t=33s",
        "caption": "Trecho: 0:33-3:23. Complemento de execução e erros do gancho de trás."
      }
    ]
  },
  {
    "id": "jab-direto-gancho",
    "title": "Jab, direto e gancho (1-2-3)",
    "intro": "O 1-2-3 conecta dois golpes retos a um gancho da frente. Depois do direto, a rotação precisa permitir a entrada do gancho sem uma nova preparação ampla. A distância deve continuar adequada ao terceiro golpe.",
    "focus": [
      "Recolha o direto ao entrar o gancho.",
      "Use a rotação que já veio do direto.",
      "Ajuste o alcance antes do terceiro golpe."
    ],
    "mistakes": [
      "Puxar a mão da frente para trás depois do direto para armar o gancho, dando uma pausa à combinação.",
      "Terminar os retos longe do alvo e tentar resolver a falta de alcance com um gancho aberto demais.",
      "Deixar a mão de trás caída ao soltar o gancho, em vez de recolhê-la durante a troca de lados."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp | Coach PJ",
        "src": "https://www.youtube.com/watch?v=kzOuIDYXCHg&t=166s",
        "caption": "Trecho: 2:46-3:24. Principal: sequência básica."
      },
      {
        "title": "2. Precision Striking",
        "src": "https://www.youtube.com/watch?v=jJpx8_ZSqFU&t=1866s",
        "caption": "Trecho: 31:06-34:05. Integração com passo; adie entradas explosivas."
      },
      {
        "title": "3. THE ARENA | Joe Vargas",
        "src": "https://www.youtube.com/watch?v=neS7wdvid6E",
        "caption": "Trecho: Vídeo inteiro, cerca de 51 segundos. Correção breve; complemento visual."
      }
    ]
  },
  {
    "id": "roll",
    "title": "Roll: passar sob o gancho",
    "intro": "O roll desloca a cabeça por baixo do arco de um gancho, com uma trajetória baixa que passa de um lado ao outro. Ele combina mudança de altura e rotação, recuperando uma posição útil para continuar. Algumas aulas o encadeiam com o slip; identifique cada ação separadamente.",
    "focus": [
      "Desenhe um U curto sob o gancho imaginado.",
      "Baixe pela flexão dos joelhos.",
      "Recupere a altura ao completar a passagem lateral."
    ],
    "mistakes": [
      "Fazer um círculo só com a cabeça, sem que joelhos e corpo acompanhem a passagem.",
      "Descer em linha reta e voltar pelo mesmo lugar, sem atravessar por baixo do arco imaginado.",
      "Mergulhar com o peito sobre a perna da frente e ter de erguer o corpo inteiro para responder."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tony Jeffries | versão em espanhol",
        "src": "https://www.youtube.com/watch?v=vVg0BSTy9Ew",
        "caption": "Trecho: 0:00-2:34. Principal: trajetória e correções."
      },
      {
        "title": "2. Bambara Boxing",
        "src": "https://www.youtube.com/watch?v=mtlzLQwE4mI&t=201s",
        "caption": "Trecho: 3:21-6:32. Demonstração com aluno e recuperação."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=JDbGS6PS5ho",
        "caption": "Trecho: Vídeo inteiro, cerca de 4 minutos. Variação encadeada com slip; compare, sem tratar como idêntica às outras."
      }
    ]
  },
  {
    "id": "uppercut-frente",
    "title": "Uppercut da frente",
    "intro": "O uppercut da frente sobe até o alvo por uma trajetória compacta, coordenada com pernas, quadril e tronco. O alcance muda a forma do braço e a quantidade de rotação. A mão não precisa descer primeiro até a cintura para encontrar uma trajetória ascendente.",
    "focus": [
      "Faça a mão subir por um caminho curto.",
      "Coordene o giro com o apoio da frente.",
      "Recolha sem levantar o queixo."
    ],
    "mistakes": [
      "Baixar a mão antes de iniciar o golpe, acreditando que um balanço maior sempre produz mais força.",
      "Transformar a subida em um arco lateral por falta de rotação do corpo.",
      "Elevar o queixo junto com o punho e terminar com o rosto exposto acima da guarda."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=KcagWYVfvBg&t=67s",
        "caption": "Trecho: 1:07-2:00; 2:57-3:42; 3:55-4:22. Principal: execução, alvo e erros."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=bZV-7_4nzJY",
        "caption": "Trecho: Vídeo inteiro. Versão de média distância."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=zl2bZwxM_ws&t=41s",
        "caption": "Trecho: 0:41-1:50. Outra explicação do golpe."
      },
      {
        "title": "4. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=XlZrr97oAiU&t=60s",
        "caption": "Trecho: A partir de 1:00. Variação de curta distância; compare com a versão de média distância."
      }
    ]
  },
  {
    "id": "uppercut-tras",
    "title": "Uppercut de trás",
    "intro": "O uppercut de trás usa a ação da perna posterior e a rotação do corpo para conduzir a mão por baixo até o alvo. A distância altera a execução, especialmente o espaço do cotovelo. O giro deve terminar sem jogar o tronco sobre a perna da frente.",
    "focus": [
      "Coordene apoio de trás e rotação.",
      "Faça o punho subir à frente do corpo.",
      "Pare o giro sem projetar o peito além do apoio."
    ],
    "mistakes": [
      "Desenhar um balanço abaixo da cintura antes da subida e abrir uma grande janela na guarda.",
      "Dar um salto ou se erguer inteiro para tentar produzir força, levantando a cabeça acima da proteção.",
      "Empurrar o peso além do pé da frente e perder a posição para continuar a sequência."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=KcagWYVfvBg&t=120s",
        "caption": "Trecho: 2:00-2:28; 3:42-4:22. Principal: execução e revisão."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=Gvxbf2SFYbw&t=18s",
        "caption": "Trecho: 0:18-2:21; 2:21-3:05. Mecânica e revisão."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=iInkodqd5pE&t=140s",
        "caption": "Trecho: 2:20-2:54; 4:20-5:08. Compare média e curta distância."
      },
      {
        "title": "4. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=eBxn21FtqPg&t=28s",
        "caption": "Trecho: 0:28-2:30. Revisão do caminho do uppercut e dos erros de preparação."
      }
    ]
  },
  {
    "id": "jab-corpo",
    "title": "Jab no corpo",
    "intro": "O jab no corpo combina o reto da mão da frente com uma mudança de altura. A flexão dos joelhos aproxima a linha do ombro da altura do alvo, preservando a trajetória do golpe. É uma mudança de nível, não apenas um jab apontado para baixo.",
    "focus": [
      "Baixe o nível pelos joelhos.",
      "Alinhe ombro e trajetória ao alvo.",
      "Recupere a altura após recolher."
    ],
    "mistakes": [
      "Apontar o braço para baixo mantendo a cabeça alta, em vez de ajustar o nível do corpo.",
      "Dobrar a cintura para buscar o alvo e projetar a cabeça para a linha de resposta.",
      "Ficar na posição baixa com o braço esticado depois de tocar o alvo."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU",
        "caption": "Trecho: Início: jab no corpo; revisão lenta a partir de 5:26. Compare a mudança de nível antes de passar aos outros golpes."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=31SQTRn4X-U&t=105s",
        "caption": "Trecho: A partir de 1:45. Trecho dedicado ao jab no corpo."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "direto-corpo",
    "title": "Direto no corpo",
    "intro": "O direto no corpo mantém a coordenação do lado de trás e acrescenta uma mudança de altura. O alvo mais baixo não deve obrigar o corpo a cair para a frente. A mão da frente continua responsável por proteger a cabeça durante a rotação.",
    "focus": [
      "Baixe o nível sem curvar o tronco.",
      "Gire o quadril junto com o ombro.",
      "Recolha antes de recuperar a altura."
    ],
    "mistakes": [
      "Tentar alcançar o corpo de muito longe e apoiar todo o peso na perna da frente.",
      "Baixar a mão da frente junto com a mudança de nível, deixando a cabeça sem proteção.",
      "Trocar a rotação do direto por uma inclinada de ombro para baixo."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=31SQTRn4X-U&t=272s",
        "caption": "Trecho: A partir de 4:32. Referência principal para o direto no corpo."
      },
      {
        "title": "2. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU",
        "caption": "Trecho: Primeira parte: jab e direto no corpo; revisão a partir de 5:26. Use o trecho dos retos antes dos ganchos, que começam em 2:29."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "gancho-frente-corpo",
    "title": "Gancho da frente no corpo",
    "intro": "O gancho da frente no corpo combina mudança de nível, rotação e uma trajetória lateral curta até o tronco. O espaço é diferente do jab longo. O ajuste de altura deve deixar os olhos no adversário e o corpo pronto para recolher o golpe.",
    "focus": [
      "Ajuste a altura pelos joelhos.",
      "Gire o corpo com o braço compacto.",
      "Mantenha a luva de trás junto ao rosto."
    ],
    "mistakes": [
      "Tentar acertar de muito longe e abrir o gancho até ele se tornar um golpe arrastado.",
      "Inclinar o peito lateralmente para alcançar a costela, em vez de ajustar nível e distância.",
      "Abaixar as duas mãos ao mirar o corpo e deixar a cabeça livre para a resposta."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU&t=149s",
        "caption": "Trecho: 2:29: gancho da frente; câmera lenta a partir de 5:26. Referência principal."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=31SQTRn4X-U&t=527s",
        "caption": "Trecho: 8:47-10:36. Detalhes do gancho da frente no corpo."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "gancho-tras-corpo",
    "title": "Gancho de trás no corpo",
    "intro": "O gancho de trás no corpo usa a rotação do lado posterior para atingir o tronco por um arco lateral. A mão precisa trabalhar na distância do gancho, sem puxar o corpo atrás dela. O final do giro deve permitir recolher e continuar ou sair.",
    "focus": [
      "Coordene perna de trás e quadril.",
      "Ajuste a distância antes do arco.",
      "Recolha mantendo a mão da frente alta."
    ],
    "mistakes": [
      "Lançar o braço em um arco largo para alcançar um alvo distante, expondo a preparação do golpe.",
      "Continuar a rotação até perder o adversário de vista depois do contato.",
      "Deixar o joelho e o pé de trás parados enquanto o quadril tenta forçar o giro."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU&t=210s",
        "caption": "Trecho: 3:30: gancho de trás; câmera lenta a partir de 5:26. Referência principal."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=31SQTRn4X-U&t=939s",
        "caption": "Trecho: 15:39-17:49. Detalhes do gancho de trás no corpo."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "uppercut-frente-corpo",
    "title": "Uppercut da frente no corpo",
    "intro": "O uppercut da frente no corpo parte de um nível mais baixo e sobe por um caminho compacto até o alvo no tronco. A rotação e o ajuste dos joelhos criam a posição de saída. A mão não deve fazer um balanço adicional até a cintura.",
    "focus": [
      "Baixe o nível antes da subida.",
      "Conduza o antebraço no plano do alvo.",
      "Recolha pela trajetória curta."
    ],
    "mistakes": [
      "Abaixar a mão muito além da posição de saída, aumentando o tempo de preparação e a abertura defensiva.",
      "Deixar o golpe escapar para o lado e transformar a trajetória ascendente em um gancho.",
      "Inclinar a cabeça sobre o alvo e perder a posição de observar e reagir."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU&t=240s",
        "caption": "Trecho: 4:00: uppercut da frente; câmera lenta a partir de 5:26. Referência principal."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=J_citfijJjk",
        "caption": "Trecho: Vídeo inteiro. Aula específica do uppercut esquerdo no corpo, demonstrado em base ortodoxa."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "uppercut-tras-corpo",
    "title": "Uppercut de trás no corpo",
    "intro": "O uppercut de trás no corpo liga a mudança de nível à ação da perna posterior e à rotação do tronco. O punho sobe por um caminho direto ao alvo. Para a base canhota, a função do golpe é a mesma, com o lado de trás invertido.",
    "focus": [
      "Combine flexão dos joelhos e rotação.",
      "Suba o punho sem preparar por baixo.",
      "Conserve o cotovelo da frente junto às costelas durante o giro."
    ],
    "mistakes": [
      "Armar o golpe baixando a mão da guarda até o quadril antes de começar a subida.",
      "Girar pouco e jogar o cotovelo para o lado, desviando o golpe do plano ascendente.",
      "Usar a inclinação do peito no lugar da ação da perna de trás e terminar sobre a perna da frente."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. FightCamp",
        "src": "https://www.youtube.com/watch?v=WsDx6kIKNbU&t=287s",
        "caption": "Trecho: 4:47: uppercut de trás; câmera lenta a partir de 5:26. Referência principal."
      },
      {
        "title": "2. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=RZzUYPgObn8",
        "caption": "Trecho: Vídeo inteiro. Aula específica do uppercut direito no corpo, demonstrado em base ortodoxa."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=frIYpcYIG7g&t=521s",
        "caption": "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe."
      }
    ]
  },
  {
    "id": "sombra-guiada",
    "title": "Sombra guiada",
    "intro": "A sombra guiada reúne ações já aprendidas em sequências com um tema. O professor define o ritmo e a proposta, mas você precisa manter a forma de cada movimento. Os trechos abaixo avançam em dificuldade; simplifique quando surgir um recurso que ainda não estudou.",
    "focus": [
      "Identifique o tema antes de acompanhar.",
      "Conserve o caminho de volta mesmo ao acelerar.",
      "Recomponha os pés antes de iniciar outra sequência."
    ],
    "mistakes": [
      "Aumentar a velocidade para alcançar o professor e deixar as mãos e os pés atrasados na sequência.",
      "Copiar fintas, L-step ou contragolpes sem distinguir o gesto que está fazendo.",
      "Completar a sequência e congelar no último golpe, sem recolher a mão nem recuperar a posição."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=af4NKPjHsqs&t=24s",
        "caption": "Trecho: 0:24-5:20; rounds em 8:00-15:20. Principal: primeiro as ações isoladas; depois os rounds. Adie fintas em 5:49-7:49."
      },
      {
        "title": "2. Precision Striking",
        "src": "https://www.youtube.com/watch?v=DvA9oSvY0GM&t=70s",
        "caption": "Trecho: 1:10-4:20. Jab, pés e 1-2 com pivô. O L-step posterior fica para depois."
      },
      {
        "title": "3. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=so_bEQS91hE&t=296s",
        "caption": "Trecho: 4:56-7:56. Primeiro round de sombra; não é preciso seguir todo o treino de condicionamento."
      }
    ]
  },
  {
    "id": "bandagens",
    "title": "Bandagem",
    "intro": "A bandagem organiza a proteção e o suporte da mão dentro da luva. A colocação precisa permitir fechar o punho sem que o tecido se acumule na palma ou comprima os dedos. Estude este capítulo antes de iniciar qualquer trabalho de impacto no saco.",
    "focus": [
      "Mantenha o tecido plano, sem dobras.",
      "Confira o punho aberto e fechado.",
      "Deixe a palma sem acúmulos de tecido."
    ],
    "mistakes": [
      "Puxar cada volta com força e descobrir só ao fechar a mão que a bandagem comprime os dedos.",
      "Acumular tecido na palma, impedindo que os dedos fechem completamente ao formar o punho.",
      "Concentrar quase toda a faixa nos nós dos dedos e terminar sem tecido suficiente para o ajuste do pulso."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Everlast | Mike Gales",
        "src": "https://www.youtube.com/watch?v=FYngyNu1StA&t=25s",
        "caption": "Trecho: 0:25-2:27; outra mão em 2:35-3:20. Principal: demonstração detalhada."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=CMS_ni5lEs4&t=47s",
        "caption": "Trecho: 0:47-4:08. Outra forma de colocação. A fita adicional posterior não é requisito inicial."
      },
      {
        "title": "3. FightCamp | Coach PJ",
        "src": "https://www.youtube.com/watch?v=s0kPkuTh0to",
        "caption": "Trecho: Vídeo inteiro, cerca de 3 minutos. Comparação visual."
      }
    ]
  },
  {
    "id": "saco",
    "title": "Treino no saco",
    "intro": "O saco acrescenta contato e uma referência de distância aos golpes que você já ensaiou. Ele pode entrar após os retos em movimento, sem esperar todo o curso. Bandagem, luvas e orientação sobre o contato vêm antes de aumentar a intensidade.",
    "focus": [
      "Alinhe o punho ao antebraço no contato.",
      "Toque sem deixar o braço empurrando o saco.",
      "Ajuste os pés ao balanço do alvo."
    ],
    "mistakes": [
      "Empurrar o saco com o braço esticado e confundir um balanço grande com um golpe bem executado.",
      "Continuar socando de onde estava enquanto o saco se afasta, compensando com o tronco.",
      "Aumentar a força antes de conseguir manter o punho alinhado e a mesma trajetória em cada repetição."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Precision Striking",
        "src": "https://www.youtube.com/watch?v=wlSCsliV9Co&t=102s",
        "caption": "Trecho: 1:42-4:54; 4:55-9:04. Principal: mão, contato e distância com jab."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=N_RKWFsl14g&t=138s",
        "caption": "Trecho: 2:18-4:13; 6:44-8:30. Balanço do saco, técnica, respiração e defesa."
      },
      {
        "title": "3. MyBoxingCoach | Fran Sands",
        "src": "https://www.youtube.com/watch?v=uzFBRbcfyi8&t=276s",
        "caption": "Trecho: 4:36-6:28. Distância e defesa. O trabalho de curta distância após 6:31 fica para depois."
      }
    ]
  },
  {
    "id": "pendular",
    "title": "Movimentação pendular",
    "intro": "Aprofundamento: o deslocamento pendular alterna impulsos e transferências de peso para variar a distância e o ritmo. Ele entra depois dos passos simples; o movimento precisa permitir interromper o ciclo e agir, sem depender de um balanço contínuo.",
    "focus": [
      "Mantenha a largura da base no ciclo.",
      "Use impulsos baixos e controlados.",
      "Confira se consegue parar para golpear."
    ],
    "mistakes": [
      "Pular alto a cada troca e passar tempo demais sem apoio para mudar de ação.",
      "Juntar os pés durante a ida e volta, transformando o ciclo em saltos sem uma base utilizável.",
      "Repetir o mesmo ritmo sem conseguir interrompê-lo quando precisa atacar, defender ou mudar de direção."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Andrii",
        "src": "https://www.youtube.com/watch?v=LLKZKJqKe3E&t=126s",
        "caption": "Trecho: 2:06-7:16 parado; 7:16-11:00 em movimento. Referência principal."
      },
      {
        "title": "2. ExpertBoxing",
        "src": "https://www.youtube.com/watch?v=0U6MAz3T--4",
        "caption": "Trecho: Vídeo inteiro, cerca de 2 minutos. Outra visão do movimento."
      },
      {
        "title": "3. Frolov",
        "src": "https://www.youtube.com/watch?v=wcWffpoXr5w&t=60s",
        "caption": "Trecho: A partir de 1:00. Russo com legendas em inglês."
      }
    ]
  },
  {
    "id": "overhand",
    "title": "Overhand",
    "intro": "Aprofundamento: o overhand leva a mão de trás por um arco que passa sobre a linha da guarda adversária. Ele exige distinguir essa trajetória da do direto e controlar o final do giro. O braço mais baixo usado na demonstração é um recurso didático, não a posição final para copiar.",
    "focus": [
      "Observe o arco da mão de trás.",
      "Coordene a trajetória com a rotação.",
      "Termine o giro dentro da base."
    ],
    "mistakes": [
      "Puxar o braço para trás para armar um balanço grande e mostrar o golpe antes da saída.",
      "Mergulhar com a cabeça e o peito além da perna da frente para tentar alcançar o alvo.",
      "Copiar a mão baixa da demonstração didática como uma guarda permanente."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Coach Anthony / Coach Eddie",
        "src": "https://www.youtube.com/watch?v=p3aJojUoFAU&t=78s",
        "caption": "Trecho: 1:18-3:04; demonstrações em 3:11-3:57. Explicação da mecânica; a posição didática do braço não é a execução final em velocidade."
      }
    ]
  },
  {
    "id": "shovel-hook",
    "title": "Gancho diagonal (shovel hook)",
    "intro": "Aprofundamento: o shovel hook usa uma trajetória diagonal, entre o gancho lateral e o uppercut. A direção do punho depende do alvo e da distância, e não de torcer o punho no final. A referência mostra os dois lados; aqui ela serve para comparar a variação com golpes que você já conhece.",
    "focus": [
      "Observe a diagonal até o alvo.",
      "Mantenha punho e antebraço alinhados.",
      "Coordene o braço ao giro do corpo."
    ],
    "mistakes": [
      "Tentar criar a diagonal dobrando o punho, em vez de ajustar a trajetória do braço.",
      "Abrir o golpe como um gancho longo quando o alvo está em distância curta.",
      "Usar a mesma preparação para qualquer alcance, sem ajustar pés e posição de saída."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Coach Bayani",
        "src": "https://www.youtube.com/watch?v=CyYbHk0C4tU&t=45s",
        "caption": "Trecho: 0:45: lado esquerdo; 3:07: lado direito. Referência conferida pela descrição e pelos capítulos; não havia transcrição disponível."
      }
    ]
  },
  {
    "id": "esquiva-pivo",
    "title": "Esquiva com pivô",
    "intro": "Aprofundamento: esta integração conecta o slip ao passo e ao pivô para mudar a posição depois de sair da linha do golpe. Ela depende dos dois fundamentos isolados. O giro precisa deixar você orientado ao alvo, e não apenas afastar a cabeça por um instante.",
    "focus": [
      "Complete a saída da linha do golpe.",
      "Coordene o apoio com o giro.",
      "Termine voltado ao alvo."
    ],
    "mistakes": [
      "Girar antes de retirar a cabeça da trajetória e permanecer no caminho do golpe durante a troca de apoio.",
      "Mover só os pés, deixando a guarda apontada para a direção anterior.",
      "Fazer uma esquiva muito ampla e não conseguir transferir o apoio necessário ao pivô."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Coach Anthony",
        "src": "https://www.youtube.com/watch?v=wqnhKNrB7os&t=59s",
        "caption": "Trecho: 0:59-4:04. Integração para depois do slip e do pivô isolados."
      }
    ]
  },
  {
    "id": "combinacoes-longas",
    "title": "Combinações mais longas",
    "intro": "Aprofundamento: sequências com mais ações exigem manter as ligações entre os golpes sem perder a distância. O valor do exercício está na forma de cada transição e na posição final, não em decorar a maior quantidade possível de números.",
    "focus": [
      "Recolha uma mão ao lançar a outra.",
      "Confira a distância durante a sequência.",
      "Recomponha os pés antes de reiniciar."
    ],
    "mistakes": [
      "Decorar os números e continuar a sequência mesmo quando o alvo já saiu do alcance.",
      "Acelerar o começo e perder o controle dos últimos golpes, deixando as mãos voltarem por baixo.",
      "Confundir uma sequência ensaiada com uma resposta que funcionará contra qualquer reação adversária."
    ],
    "draft": false,
    "videos": [
      {
        "title": "1. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=9oN2RCx5peY",
        "caption": "Trecho: Vídeo inteiro. Estude depois do 1-2, do 1-1-2 e do 1-2-3."
      },
      {
        "title": "2. Tony Jeffries",
        "src": "https://www.youtube.com/watch?v=W-TSeZWs1Nc",
        "caption": "Trecho: Vídeo inteiro. Sequência de nove golpes; deixe para depois das combinações curtas."
      }
    ]
  }
];
