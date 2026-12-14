// English text shares chapter IDs and video sources with mortais-lessons.js.
const englishLessons = {
  "mortal-posicoes": {
    "title": "1. Basic body shapes",
    "intro": "A somersault uses body shapes that should first be understood without rotation. Begin by distinguishing straight, tuck and pike positions. This page organizes references to study and discuss in class; finishing the videos does not establish readiness for an acrobatic skill. Progress with a gymnastics or acrobatics coach's assessment.",
    "focus": [
      "Distinguish a tuck from a pike.",
      "Observe alignment in the straight shape.",
      "Compare the shapes before adding jumps."
    ],
    "mistakes": [
      "Mistaking a tuck for simply leaning the chest over the legs, without recognizing the change in body shape.",
      "Copying only the arms while ignoring the hips and knees.",
      "Moving straight to trampoline demonstrations before learning the shapes with a coach."
    ]
  },
  "mortal-balanco": {
    "title": "2. Tucked rocking on the floor",
    "intro": "Before a complete roll, tucked rocking helps you recognize body shape and weight movement on the floor. The rolling lesson below includes this preparation. Ask a coach to select the exercise and surface: do not turn the rocking action into a passage over your head or neck.",
    "focus": [
      "Identify the preparation before the roll.",
      "Observe where the body contacts the floor.",
      "Distinguish rocking from a full rotation."
    ],
    "mistakes": [
      "Adding momentum until the preparation becomes a roll you have not been taught.",
      "Using the head as a support to finish the rocking action.",
      "Treating a demonstration on gymnastics mats as permission to substitute a bed or sofa."
    ]
  },
  "mortal-aterrissagem": {
    "title": "3. Landing from simple jumps",
    "intro": "Learning to control a landing comes before pursuing height or rotation. This reference explains landing from a jump; at this stage, a coach should use the simple version without a flip. Discussion of landing after an acrobatic skill is for understanding the later goal, not attempting the rotation.",
    "focus": [
      "Observe absorption through the legs.",
      "Check torso position on landing.",
      "Compare a stable landing with corrective steps."
    ],
    "mistakes": [
      "Trying to prove control by landing with rigid legs.",
      "Increasing height when every landing already requires several recovery steps.",
      "Copying the discussion of flip landings as though it were the introductory drill."
    ]
  },
  "mortal-saltos": {
    "title": "4. Jumps without rotation",
    "intro": "Straight and tuck jumps let you compare body shapes during a jump without adding rotation. Coordination and controlled landing come first; a coach adjusts the height. A tuck jump is not an unfinished somersault and does not authorize an attempt to rotate.",
    "focus": [
      "Distinguish a straight jump from a tuck jump.",
      "Observe support symmetry on landing.",
      "Compare the airborne shape with the floor position."
    ],
    "mistakes": [
      "Assuming that lifting the knees in a jump means you are ready to add a flip.",
      "Seeking a tighter tuck while losing landing control.",
      "Increasing difficulty after one successful repetition even though later attempts are inconsistent."
    ]
  },
  "mortal-rolamento-frente": {
    "title": "5. Forward roll",
    "intro": "The forward roll introduces rotation in contact with the floor and may form part of the preparation selected by your coach. It does not reproduce a somersault's takeoff or flight. As a complete beginner, learn the supports and passage in class rather than compensating for difficulty by loading your head.",
    "focus": [
      "Observe the demonstrated support sequence.",
      "Distinguish a roll from an airborne phase.",
      "Check how the final position is recovered."
    ],
    "mistakes": [
      "Using the top of the head as support when the passage gets stuck.",
      "Adding speed to get through a position you cannot yet control.",
      "Concluding that a floor roll alone prepares you to attempt a front flip."
    ]
  },
  "mortal-rolamento-tras": {
    "title": "6. Backward roll",
    "intro": "The backward roll adds familiarity with another direction of rotation on the floor. A coach needs to teach the hand and shoulder supports to avoid loading the head and neck. It is a possible preparation, not a skill that by itself proves readiness for a backflip.",
    "focus": [
      "Compare its direction with the forward roll.",
      "Observe the supports taught by the coach.",
      "Separate floor rotation from a later airborne phase."
    ],
    "mistakes": [
      "Forcing a stuck position by increasing pressure on the neck.",
      "Copying only the leg movement without learning the supports for the passage.",
      "Mistaking confidence during a roll for airborne orientation during a jump."
    ]
  },
  "mortal-frente": {
    "title": "7A. Front tuck — coached practice",
    "intro": "Choose this branch if your goal is a front tuck. The reference shows parts of the movement for study, not a sequence to perform alone. A coach assesses the fundamentals and selects progressions, assistance and equipment. A stage on a trampoline or raised mat does not transfer automatically to floor.",
    "focus": [
      "Identify the surface in each demonstration.",
      "Separate preparation from complete execution.",
      "Observe which stages use assistance."
    ],
    "mistakes": [
      "Copying the complete execution before a coach selects preparations for your level.",
      "Treating success on a sprung apparatus as permission to repeat the skill on the floor.",
      "Improvising assistance with someone who is not trained to guide and protect the skill."
    ]
  },
  "mortal-tras": {
    "title": "7B. Back tuck — coached practice",
    "intro": "This is the alternative branch for a back tuck; you do not need to learn the front branch first. The references show apparatus and assisted drills that a coach must select. Air awareness and support control need in-person assessment; strength or courage alone does not establish readiness.",
    "focus": [
      "Observe each apparatus's role in the drill.",
      "Distinguish assisted drills from unassisted execution.",
      "Compare the progression before the full attempt."
    ],
    "mistakes": [
      "Trying to overcome fear through an attempt without preparation or technical assessment.",
      "Replacing the demonstrated apparatus with furniture or stacks of household mattresses.",
      "Moving from assisted to unassisted execution merely because one attempt succeeded."
    ]
  }
};
const englishVideoCaptions = {
  "Vídeo inteiro. Referência inicial das posições básicas; estude antes dos educativos com giro.": "Full video. Introductory body shapes; study before rotational drills.",
  "0:18: teoria; 1:48: exercícios. O trampolim começa em 3:29 e pertence ao treino orientado.": "0:18: theory; 1:48: drills. The trampoline section begins at 3:29 and belongs in coached training.",
  "Vídeo de rolamento para frente, reutilizado aqui pelo preparatório agrupado. Não é uma aula exclusiva de balanço.": "Forward-roll lesson reused for its tucked preparation. This is not a dedicated rocking lesson.",
  "Vídeo inteiro. Foco inicial na chegada de saltos simples; a explicação de mortais é apenas contextual.": "Full video. Initially focus on landing from simple jumps; the discussion of flips is context only.",
  "Vídeo inteiro. Priorize os exemplos estendido e grupado; salto afastado é uma comparação adicional.": "Full video. Prioritize the straight and tuck examples; the straddle jump is an additional comparison.",
  "Vídeo inteiro. Agora estude o rolamento completo com orientação; a mesma aula apareceu no preparatório.": "Full video. Now study the complete roll with instruction; the same lesson appeared in the preparation stage.",
  "0:20-1:07: explicação; 1:38-2:03: educativos. O próprio canal exige supervisão profissional.": "0:20-1:07: explanation; 1:38-2:03: drills. The channel explicitly requires professional supervision.",
  "Referência técnica para assistir e discutir com o professor. Sem horário de corte confirmado; não seguir como treino independente.": "Technical reference to watch and discuss with your coach. No verified segment boundaries; do not use as an independent workout.",
  "Referência principal para compreender a progressão e a orientação no ar. Os exercícios com aparelhos são para aula orientada.": "Main reference for understanding the progression and air awareness. Apparatus drills belong in coached sessions.",
  "Segunda explicação em estrutura de ginástica. Os colchões e a assistência mostrados não são uma montagem para copiar em casa.": "A second explanation in a gymnastics setting. The shown mats and assistance are not a setup to copy at home."
};
