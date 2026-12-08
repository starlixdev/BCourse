// English chapter text. IDs and video sources remain shared with lessons.js.
const englishLessons = {
  'aquecimento': {
    title: 'Warm-up',
    intro: 'The warm-up prepares your ankles, hips, torso and shoulders for footwork and punches. Build the intensity gradually and finish with light boxing movements. It should prepare you for technical work without exhausting your arms or legs.',
    focus: ['Increase the pace gradually.', 'Rotate your hips and torso without locking your knees.', 'Finish with light steps and punches.'],
    mistakes: ['Following the instructor\'s final jumps and accelerations even when you are too out of breath to maintain your posture.', 'Locking your knees and trying to produce all the rotation through your lower back.', 'Throwing warm-up punches at full power and starting technical practice with tired shoulders.']
  },
  'base': {
    title: 'Stance and guard',
    intro: 'Your stance combines foot spacing, knees ready to move and a guard that lets you attack without rearranging your body. In an orthodox stance, your left side leads; in a southpaw stance, your right side leads. The width and angles should allow steps in all four directions.',
    focus: ['Keep some sideways space between your feet.', 'Keep your knees unlocked.', 'Bring your elbows close to your ribs.'],
    mistakes: ['Placing your feet on one line as though walking a tightrope: any sideways action then requires you to regain balance.', 'Spreading your feet so far apart that you have to bring them together before you can move.', 'Turning so far sideways that your rear hand needs an extra preparation to reach the target.']
  },
  'sombra': {
    title: 'Shadowboxing basics',
    intro: 'Shadowboxing rehearses positioning, punches and responses against an imagined reference. Start here with stance and steps; add jabs and combinations as you learn them. Working on one theme at a time makes it easier to notice whether your technique stays consistent across repetitions.',
    focus: ['Choose one theme for each sequence.', 'Keep an imagined target in front of you.', 'Restore your foot spacing after the sequence.'],
    mistakes: ['Changing your imaginary opponent with every punch and attacking in directions unrelated to your foot position.', 'Moving so fast that your arm returns low or your feet come together, repeating the fault without noticing.', 'Copying the instructors\' free-flowing sequences before learning the punches and exits involved.']
  },
  'pes': {
    title: 'Moving forward and backward',
    intro: 'Moving forward and backward adjusts range without giving up your boxing stance. In the basic step, the foot closest to the intended direction moves first and the other restores the stance. Each step should let you stop or change direction without an extra adjustment.',
    focus: ['Step forward with your lead foot first.', 'Step backward with your rear foot first.', 'Restore the space between your feet.'],
    mistakes: ['Pulling your lead foot back first when retreating, bringing your feet together before you can move the rear foot.', 'Taking an initial step so long that your legs spread too far while the other foot tries to catch up.', 'Leaning your chest forward to advance while leaving your hips and rear foot behind.']
  },
  'passos-laterais': {
    title: 'Lateral steps',
    intro: 'Lateral movement shifts you right or left without changing your lead leg. The foot on the side you are moving toward opens the way; the other follows. Your guard should remain oriented toward the target.',
    focus: ['Move the foot on the chosen side first.', 'Keep the same leg in front.', 'Restore the width of your stance.'],
    mistakes: ['Moving the inside foot first and crossing your legs as you try to step sideways.', 'Jumping sideways and landing with your feet together, leaving no stance to respond from.', 'Sliding sideways while your torso remains pointed toward where the target used to be.']
  },
  'distancias': {
    title: 'Distance and range',
    intro: 'Useful range lets your punch reach the target along its intended path and finish in a position to defend. Jabs and rear straights need different spacing from short punches. When the opponent moves, your feet must readjust that range.',
    focus: ['Check your reach without projecting your chest.', 'Step in and out without bringing your feet together.', 'Compare the space needed for straight and curved punches.'],
    mistakes: ['Testing your reach by leaning until you touch the target and mistaking that limit for your working range.', 'Using the distance of a long jab for a short hook and stretching your arm to find the target.', 'Repeating punches from a fixed spot after the target moves away, compensating by bending at the waist.']
  },
  'retos': {
    title: 'Jab',
    intro: 'The jab is the straight punch from your lead hand. It can measure range, occupy an opponent\'s guard and set up the rear straight. The hand leaves the guard and returns along a short path without needing a preparatory swing.',
    focus: ['Leave the guard without pulling your hand back.', 'Send your fist straight toward the target.', 'Retract along the outgoing path.'],
    mistakes: ['Flaring your elbow before extending your arm, giving away the start of the punch.', 'Drawing your hand back slightly to gain power, turning the jab into a two-stage action.', 'Dropping your hand after extension and returning to guard from below, leaving an opening for a rear straight.']
  },
  'catch': {
    title: 'Catching the jab',
    intro: 'In a catch, the rear glove receives the jab with a short movement in front of the guard. The defense intercepts the punch without chasing the opponent\'s hand. Learning the timing, beyond rehearsing the movement, requires guided drills with a stimulus.',
    focus: ['Receive the punch with the palm of your glove.', 'Keep the hand movement short.', 'Return the hand after the catch.'],
    mistakes: ['Reaching far from your face to catch the jab, creating room for a feint followed by a hook.', 'Holding your glove against your face so the impact drives it into you.', 'Trying to receive every punch with the same hand, even when the opponent changes the attacking side or target.']
  },
  'cobertura': {
    title: 'Head cover',
    intro: 'A cover closes the paths to your head with your gloves and forearms. The position changes depending on whether the punch comes straight or from the side: protecting the center does not automatically protect the side. After contact, your guard must let you see and move away from the attack.',
    focus: ['Close the path with your glove and forearm.', 'Adjust your forearm to the attacking side.', 'Watch the target without turning your face away.'],
    mistakes: ['Pressing both gloves to your forehead and flaring your elbows, exposing the body without necessarily closing the side of the head.', 'Turning your face away from the punch and losing sight of the next attack.', 'Pushing your hands outward at every contact, leaving gaps between consecutive blocks.']
  },
  'direto': {
    title: 'Rear straight',
    intro: 'The rear straight is the straight punch from your back hand. The rear leg and the rotation of your hip and shoulder help carry that hand to the target. The turn should produce reach without pulling your body out of its stance.',
    focus: ['Coordinate your rear foot, hip and shoulder.', 'Send your fist straight toward the target.', 'Retract without continuing to turn.'],
    mistakes: ['Spinning only the ball of your rear foot while your hip contributes very little to the punch.', 'Pulling your elbow back before punching, showing the preparation to the opponent.', 'Pushing your torso beyond your lead leg and needing a step to recover your balance.']
  },
  'jab-direto': {
    title: 'Jab-cross (1-2)',
    intro: 'The 1-2 connects the jab to the rear straight. As the jab retracts, the rear side enters the action. Both punches belong to one sequence while keeping their own paths. Here, 1 means jab and 2 means rear straight.',
    focus: ['Retract the jab as the cross starts.', 'Connect the rotations without a long pause.', 'Finish the cross within your stance.'],
    mistakes: ['Leaving your jab extended while throwing the cross, finishing with both hands away from your head.', 'Pausing to pull your rear hand back before the second punch, breaking the connection.', 'Reaching your limit with the jab and leaning even farther to land the cross.']
  },
  'dois-jabs-direto': {
    title: 'Double jab-cross (1-1-2)',
    intro: 'The 1-1-2 uses a second jab to extend the lead-hand action before releasing the rear straight. Retract the first jab enough to give the second a real starting position. The southpaw student demonstrates the same function with the sides reversed.',
    focus: ['Retract before the second jab.', 'Keep both jabs within range.', 'Connect the second jab to the cross.'],
    mistakes: ['Touching twice with an almost extended arm instead of retracting the first jab to prepare the second.', 'Taking two forward steps without recovering your rear foot, making your stance too long.', 'Throwing the cross before your lead hand starts returning to protection.']
  },
  'jab-em-movimento': {
    title: 'Jab with footwork',
    intro: 'A moving jab connects the hand\'s path to a change of distance. The first reference combines a step and a punch; retreating and exiting come afterward. The step should let you finish the jab with your feet ready for the next action.',
    focus: ['Coordinate the step with the extension.', 'Bring the second foot back into stance.', 'Retract the jab as you exit.'],
    mistakes: ['Completing the whole step before starting the jab, leaving the entry uncovered.', 'Advancing only your lead foot and repeating jabs with your rear leg farther and farther behind.', 'Pulling your torso backward and bringing your feet together when retreating with the jab.']
  },
  'parry': {
    title: 'Parrying the jab',
    intro: 'A parry changes the jab\'s path with brief hand contact. Instead of receiving the impact as in a catch, it redirects the punch. The deflection can go downward or sideways, depending on the application shown.',
    focus: ['Redirect with a short touch.', 'Keep your elbow close to your body.', 'Retract the hand immediately after contact.'],
    mistakes: ['Sweeping your hand too far sideways and opening the center for the next punch.', 'Dropping your glove in anticipation, reacting to a feint before a jab is thrown.', 'Reaching for the opponent\'s glove when it is already outside your defensive range.']
  },
  'bloqueio-corpo': {
    title: 'Body blocks',
    intro: 'A body block uses the elbow and forearm to close the punch\'s route to the torso. The adjustment follows the side and path of the attack. Your hand does not need to leave your head to chase a punch near your waist.',
    focus: ['Cover the ribs with your elbow.', 'Make a small torso adjustment.', 'Close the elbow without lowering the glove from your head.'],
    mistakes: ['Dropping your whole hand to intercept a stomach punch and leaving your face open to the follow-up.', 'Flaring your elbow while blocking, creating the very gap you meant to close.', 'Leaning your torso into the attack instead of adjusting the cover, compromising your position to respond.']
  },
  'esquivas': {
    title: 'Slips',
    intro: 'A slip takes your head off the line of a straight punch through a small, coordinated body movement. It works to both sides, but each side changes your position relative to the opponent\'s hands. The goal is not to move as far away as possible.',
    focus: ['Move just a few centimeters off the line.', 'Coordinate your knees and torso rotation.', 'Keep your head within the area of your foot supports.'],
    mistakes: ['Tilting only your neck while the rest of your body stays rigid, without creating a useful position to continue.', 'Taking your head too far beyond your supporting foot and needing to rise before responding.', 'Repeating both sides automatically without identifying which punch you are avoiding.']
  },
  'duck': {
    title: 'Ducking',
    intro: 'A duck lowers the head by bending the knees while keeping the torso organized. It differs from a slip, which moves sideways, and a roll, which passes under a punch. The depth depends on the path you need to avoid.',
    focus: ['Lower yourself by bending your knees.', 'Descend without pointing your head at the floor.', 'Rise back to your stance height.'],
    mistakes: ['Bending at the waist and pointing your head at the floor, losing sight and position to react.', 'Squatting much deeper than necessary and taking too long to leave the low position.', 'Fully straightening your legs as you rise and finishing taller than your initial guard position.']
  },
  'circular': {
    title: 'Circling',
    intro: 'Circling changes your position around a target while maintaining useful distance and orientation. The path combines small steps and stance adjustments. Moving sideways in a straight line is not the same as circling.',
    focus: ['Reorient your torso as your feet adjust.', 'Move around the target rather than along a straight line.', 'Check the distance throughout the arc.'],
    mistakes: ['Walking sideways in a straight line and ending up misaligned with the target.', 'Making the curve too tight and drifting into short-punch range without noticing.', 'Crossing your rear foot in front to complete the circle faster.']
  },
  'pivos': {
    title: 'Basic pivot',
    intro: 'In a basic lead-foot pivot, the stance turns to change orientation and create an angle. The supporting foot allows rotation while the other repositions around it. Begin without adding the hook or slip shown in later progressions.',
    focus: ['Allow the lead-foot support to turn.', 'Move your rear foot along an arc.', 'Turn your guard with your feet.'],
    mistakes: ['Pinning the entire sole to the floor and twisting your knee to force the change of direction.', 'Moving only your rear foot while leaving your chest pointing in the previous direction.', 'Taking too large an arc and finishing with crossed feet or an excessively wide stance.']
  },
  'curvos': {
    title: 'Lead hook',
    intro: 'The lead hook reaches the target along a lateral path connected to body rotation. The curve and arm angle vary with range. At this stage, compare complete executions before combining details from short- and long-range hooks.',
    focus: ['Connect your arm to your torso rotation.', 'Match the arc to the target distance.', 'Stop the rotation after the punch.'],
    mistakes: ['Opening your hand outward before punching, creating a swing that gives the hook away.', 'Turning so far that your hand crosses the whole front of your body and the target leaves your view.', 'Trying a short hook from too far away and straightening the arm at the end to reach the target.']
  },
  'gancho-tras': {
    title: 'Rear hook',
    intro: 'The rear hook uses the back side of your stance to carry the hand along a lateral arc. The hip contributes without dragging your body beyond its support. It is more than a rear straight thrown with a flared elbow.',
    focus: ['Start the rotation from your rear side.', 'Keep your fist and forearm aligned.', 'Stop the turn within your stance.'],
    mistakes: ['Opening the elbow before your body turns and drawing a wide arc visible from the preparation.', 'Throwing all your weight onto the lead leg and needing a step to avoid falling.', 'Continuing the turn past the target and finishing sideways, unable to throw the lead hand.']
  },
  'jab-direto-gancho': {
    title: 'Jab-cross-hook (1-2-3)',
    intro: 'The 1-2-3 connects two straight punches to a lead hook. After the cross, the rotation must allow the hook to enter without another large preparation. Your distance must still suit the third punch.',
    focus: ['Retract the cross as the hook starts.', 'Use the rotation already created by the cross.', 'Adjust the range before the third punch.'],
    mistakes: ['Pulling your lead hand back after the cross to load the hook, inserting a pause in the combination.', 'Finishing the straights too far from the target and trying to fix the range with an overly wide hook.', 'Leaving your rear hand down as you throw the hook instead of recovering it during the change of sides.']
  },
  'roll': {
    title: 'Rolling under a hook',
    intro: 'A roll moves the head under the arc of a hook along a low path from one side to the other. It combines a level change and rotation, recovering a useful position to continue. Some lessons link it to a slip; identify the two actions separately.',
    focus: ['Trace a short U under the imagined hook.', 'Lower yourself by bending your knees.', 'Recover your height as you complete the sideways passage.'],
    mistakes: ['Drawing a circle with your head alone, without letting your knees and body follow the passage.', 'Dropping straight down and rising through the same spot instead of passing under the imagined arc.', 'Diving chest-first over the lead leg and having to lift your whole body before responding.']
  },
  'uppercut-frente': {
    title: 'Lead uppercut',
    intro: 'The lead uppercut rises toward the target along a compact path coordinated with your legs, hips and torso. Range changes the arm shape and amount of rotation. Your hand does not need to drop to your waist first to find an upward path.',
    focus: ['Bring the hand upward along a short path.', 'Coordinate the turn with your lead-side support.', 'Retract without lifting your chin.'],
    mistakes: ['Dropping the hand before starting, assuming a bigger swing always produces more power.', 'Turning the rising punch into a sideways arc through insufficient body rotation.', 'Lifting your chin with your fist and finishing with your face exposed above the guard.']
  },
  'uppercut-tras': {
    title: 'Rear uppercut',
    intro: 'The rear uppercut uses the rear leg and body rotation to bring the hand upward from below. Distance changes the execution, especially the room for the elbow. The turn must finish without throwing your torso over the lead leg.',
    focus: ['Coordinate rear-side support and rotation.', 'Bring the fist upward in front of your body.', 'Stop the turn without projecting your chest beyond your support.'],
    mistakes: ['Swinging below the waist before rising and opening a large gap in your guard.', 'Jumping or lifting your whole body to generate power, raising your head above its protection.', 'Pushing your weight beyond the lead foot and losing your position to continue.']
  },
  'jab-corpo': {
    title: 'Jab to the body',
    intro: 'A body jab combines the lead straight with a change of height. Bending your knees brings the shoulder line closer to the target height while preserving the punch path. It is a level change, rather than simply aiming a jab downward.',
    focus: ['Lower your level through your knees.', 'Align your shoulder and punch path with the target.', 'Recover your height after retracting.'],
    mistakes: ['Pointing your arm downward while keeping your head high instead of adjusting your body level.', 'Bending at the waist to reach the target and projecting your head into the line of a response.', 'Remaining low with your arm extended after touching the target.']
  },
  'direto-corpo': {
    title: 'Rear straight to the body',
    intro: 'The body cross retains rear-side coordination and adds a change of height. A lower target should not force your body to fall forward. Your lead hand still protects your head during the rotation.',
    focus: ['Lower your level without folding your torso.', 'Rotate your hip with your shoulder.', 'Retract before recovering your height.'],
    mistakes: ['Trying to reach the body from too far away and putting all your weight onto the lead leg.', 'Lowering your lead hand with the level change and leaving your head unprotected.', 'Replacing the cross\'s rotation with a downward shoulder lean.']
  },
  'gancho-frente-corpo': {
    title: 'Lead hook to the body',
    intro: 'The lead body hook combines a level change, rotation and a short lateral path toward the torso. The spacing differs from a long jab. The height adjustment should leave your eyes on the opponent and your body ready to recover the punch.',
    focus: ['Adjust your height through your knees.', 'Rotate your body with a compact arm position.', 'Keep your rear glove beside your face.'],
    mistakes: ['Trying to hit from too far away and opening the hook until it becomes a dragging swing.', 'Leaning your chest sideways to reach the ribs instead of adjusting level and distance.', 'Lowering both hands while aiming at the body and leaving your head open to the response.']
  },
  'gancho-tras-corpo': {
    title: 'Rear hook to the body',
    intro: 'The rear body hook uses rear-side rotation to reach the torso along a lateral arc. The hand must work at hook range without pulling the body after it. The end of the turn should let you retract and continue or exit.',
    focus: ['Coordinate your rear leg and hip.', 'Adjust the distance before the arc.', 'Retract while keeping your lead hand high.'],
    mistakes: ['Swinging your arm widely to reach a distant target and exposing the preparation.', 'Continuing the rotation until you lose sight of the opponent after contact.', 'Keeping the rear knee and foot fixed while your hip tries to force the turn.']
  },
  'uppercut-frente-corpo': {
    title: 'Lead uppercut to the body',
    intro: 'The lead body uppercut starts from a lower level and rises along a compact path toward the torso target. Rotation and knee adjustment create the starting position. The hand should not take an extra swing down to your waist.',
    focus: ['Lower your level before the upward action.', 'Guide the forearm through the target plane.', 'Retract along a short path.'],
    mistakes: ['Dropping the hand far below its starting position, increasing preparation time and the opening in your guard.', 'Letting the punch drift sideways and turning the ascending path into a hook.', 'Leaning your head over the target and losing the position to observe and react.']
  },
  'uppercut-tras-corpo': {
    title: 'Rear uppercut to the body',
    intro: 'The rear body uppercut links a level change to the rear leg and torso rotation. The fist rises along a direct path to the target. For a southpaw, the function stays the same with the rear side reversed.',
    focus: ['Combine knee flexion and rotation.', 'Lift the fist without winding up from below.', 'Keep your lead elbow near your ribs during the turn.'],
    mistakes: ['Loading the punch by lowering the hand from your guard to your hip before starting the upward path.', 'Under-rotating and flaring the elbow sideways, taking the punch off its ascending plane.', 'Using a chest lean instead of rear-leg action and finishing over the lead leg.']
  },
  'sombra-guiada': {
    title: 'Guided shadowboxing',
    intro: 'Guided shadowboxing brings learned actions together in themed sequences. The instructor sets the pace and task, but you must retain the form of each movement. These segments increase in difficulty; simplify when a skill appears that you have not studied yet.',
    focus: ['Identify the theme before following along.', 'Keep the same return path as you speed up.', 'Reset your feet before starting another sequence.'],
    mistakes: ['Speeding up to catch the instructor and letting your hands and feet lag behind the sequence.', 'Copying feints, L-steps or counters without distinguishing the movement you are performing.', 'Freezing on the last punch without retracting the hand or recovering your stance.']
  },
  'bandagens': {
    title: 'Hand wraps',
    intro: 'Hand wraps organize protection and support inside the glove. The wrap should let you close your fist without fabric bunching in your palm or squeezing your fingers. Study this chapter before starting any impact work on the bag.',
    focus: ['Keep the fabric flat and free of folds.', 'Check the fit with your hand open and closed.', 'Avoid bunching fabric in the palm.'],
    mistakes: ['Pulling every turn tight and only discovering when you close your hand that the wrap compresses your fingers.', 'Building up fabric in the palm so your fingers cannot close completely into a fist.', 'Using nearly all the wrap on the knuckles and running out of fabric for the wrist support.']
  },
  'saco': {
    title: 'Heavy bag practice',
    intro: 'The bag adds contact and a distance reference to punches you have already rehearsed. It can be introduced after straight punches with footwork, without waiting for the entire course. Wraps, gloves and instruction on contact come before increasing intensity.',
    focus: ['Align your fist and forearm at contact.', 'Touch without leaving your arm pushing the bag.', 'Adjust your feet to the target\'s swing.'],
    mistakes: ['Pushing the bag with an extended arm and mistaking a big swing for a well-executed punch.', 'Continuing to punch from the same spot as the bag moves away, compensating with your torso.', 'Increasing power before you can keep your wrist aligned and repeat the same punch path.']
  },
  'pendular': {
    title: 'Pendulum footwork',
    intro: 'Further study: pendulum movement alternates pushes and weight transfers to vary distance and rhythm. Introduce it after basic steps. You should be able to interrupt the cycle and act without depending on continuous bouncing.',
    focus: ['Maintain your stance width through the cycle.', 'Keep the pushes low and controlled.', 'Check that you can stop to punch.'],
    mistakes: ['Jumping high on every transfer and spending too long without support to change your action.', 'Bringing your feet together during the back-and-forth motion, turning the cycle into jumps without a usable stance.', 'Repeating one rhythm without being able to interrupt it to attack, defend or change direction.']
  },
  'overhand': {
    title: 'Overhand',
    intro: 'Further study: the overhand carries the rear hand along an arc over the opponent\'s guard line. It requires distinguishing that path from a straight punch and controlling the end of the turn. The lowered arm in the demonstration is a teaching aid, not the final guard to copy.',
    focus: ['Observe the rear hand\'s arc.', 'Coordinate the path with rotation.', 'Finish the turn within your stance.'],
    mistakes: ['Pulling your arm back to load a large swing and giving away the punch before it starts.', 'Diving your head and chest beyond your lead leg to reach the target.', 'Copying the lowered hand from the teaching demonstration as a permanent guard.']
  },
  'shovel-hook': {
    title: 'Shovel hook',
    intro: 'Further study: the shovel hook follows a diagonal path between a lateral hook and an uppercut. Fist direction depends on the target and range, rather than bending the wrist at the end. The reference shows both sides and compares this variation with punches you already know.',
    focus: ['Observe the diagonal toward the target.', 'Keep your fist and forearm aligned.', 'Coordinate the arm with body rotation.'],
    mistakes: ['Trying to create the diagonal by bending your wrist instead of adjusting the arm\'s path.', 'Opening the punch like a long hook when the target is at close range.', 'Using the same preparation at every distance without adjusting your feet or starting position.']
  },
  'esquiva-pivo': {
    title: 'Slip into a pivot',
    intro: 'Further study: this sequence connects a slip, step and pivot to change position after moving off the punch line. It depends on learning the two fundamentals separately. The turn should leave you facing the target, rather than just moving your head away for an instant.',
    focus: ['Move fully off the punch line.', 'Coordinate your support with the turn.', 'Finish facing the target.'],
    mistakes: ['Turning before moving your head out of the path and remaining on the punch line during the support change.', 'Moving only your feet while leaving your guard pointed in the previous direction.', 'Slipping too far and being unable to transfer support for the pivot.']
  },
  'combinacoes-longas': {
    title: 'Longer combinations',
    intro: 'Further study: longer sequences require keeping the connections between punches without losing range. The value lies in each transition and your finishing position, rather than memorizing the largest possible number of punches.',
    focus: ['Retract one hand as you throw the other.', 'Check your distance during the sequence.', 'Reset your feet before restarting.'],
    mistakes: ['Memorizing the numbers and continuing even after the target has moved out of range.', 'Rushing the start and losing control of the last punches, letting your hands return from below.', 'Mistaking a rehearsed sequence for a response that will work against every opponent reaction.']
  }
};

const englishVideoCaptions = {
  "Trecho: 1:25-4:26. Rotina curta para preparar a prática.": "Segment: 1:25-4:26. A short routine to prepare for practice.",
  "Trecho: 3:00-9:06. Versão mais longa; adapte os trechos de maior esforço.": "Segment: 3:00-9:06. A longer option; adapt the more demanding sections.",
  "Trecho: 0:36-5:39. Outra opção de mobilidade e ativação geral.": "Segment: 0:36-5:39. Another option for general mobility and activation.",
  "Trecho: 0:35-2:28. Aula principal: pés, postura e mãos; guarda em 1:56.": "Segment: 0:35-2:28. Main lesson: feet, posture and hands; guard at 1:56.",
  "Trecho: Vídeo inteiro. Segunda explicação, curta e direta.": "Segment: Full video. A second explanation, short and direct.",
  "Trecho: 0:47-2:18. Compare equilíbrio e distribuição da postura.": "Segment: 0:47-2:18. Compare balance and stance positioning.",
  "Trecho: A partir de 0:30. Revisão dos erros de base e guarda.": "Segment: From 0:30. Review of stance and guard mistakes.",
  "Trecho: 0:15-3:38. Principal: propósito, visualização e tema. Os rounds posteriores incluem recursos mais avançados.": "Segment: 0:15-3:38. Main reference: purpose, visualization and theme. Later rounds include more advanced skills.",
  "Trecho: 1:00-5:05; 5:06-9:15. Princípios técnicos e movimentação.": "Segment: 1:00-5:05; 5:06-9:15. Technical principles and footwork.",
  "Trecho: 2:39-7:34. Visualização, posicionamento e sequência simples com saída.": "Segment: 2:39-7:34. Visualization, positioning and a simple sequence with an exit.",
  "Trecho: 1:50: avançar; 3:09: recuar. Referência principal para os passos para frente e para trás.": "Segment: 1:50: forward; 3:09: backward. Main reference for forward and backward steps.",
  "Trecho: 0:32-1:32; exercícios em 2:51-3:12. Explicação e prática dos passos sem golpes.": "Segment: 0:32-1:32; drills at 2:51-3:12. Explanation and footwork practice without punches.",
  "Trecho: 2:18-2:56. Revisão breve do deslocamento básico.": "Segment: 2:18-2:56. A brief review of basic footwork.",
  "Trecho: 0:43-1:49; 1:54-4:16. Execução e erros dos deslocamentos.": "Segment: 0:43-1:49; 1:54-4:16. Footwork execution and mistakes.",
  "Trecho: A partir de 3:47. Passos para os lados.": "Segment: From 3:47. Lateral steps.",
  "Trecho: 1:33-1:55; 4:27-4:54. Laterais e exercício nas quatro direções.": "Segment: 1:33-1:55; 4:27-4:54. Lateral movement and a four-direction drill.",
  "Trecho: 7:01-8:33. Detalhes dos deslocamentos laterais.": "Segment: 7:01-8:33. Details of lateral movement.",
  "Trecho: 0:57-2:58. Revisão: não cruzar nem juntar os pés.": "Segment: 0:57-2:58. Review: do not cross or bring your feet together.",
  "Trecho: 0:53-3:35. Laterais e progressões com golpes; use apenas os que já aprendeu.": "Segment: 0:53-3:35. Lateral steps and progressions with punches; use only those you have learned.",
  "Trecho: 0:18-4:40. Principal: noção de alcance e posicionamento.": "Segment: 0:18-4:40. Main reference: understanding reach and positioning.",
  "Trecho: 0:32-2:32. Compare as distâncias; exercício com parceiro em 3:21-4:12.": "Segment: 0:32-2:32. Compare distances; partner drill at 3:21-4:12.",
  "Trecho: 0:32-2:56. Complemento de posicionamento dos pés; não é uma aula completa de distância.": "Segment: 0:32-2:56. Supplementary foot positioning; not a complete lesson on range.",
  "Trecho: 0:46-2:13. Principal: mecânica inicial do jab.": "Segment: 0:46-2:13. Main reference: initial jab mechanics.",
  "Trecho: 0:58-3:48; 3:48-5:20. Execução e erros comuns.": "Segment: 0:58-3:48; 3:48-5:20. Execution and common mistakes.",
  "Trecho: 4:28-10:10. Explicação mais longa para revisar detalhes.": "Segment: 4:28-10:10. A longer explanation for reviewing details.",
  "Trecho: 1:08: técnica; 2:40: erros; 5:58: revisão. Outra aula dedicada ao jab.": "Segment: 1:08: technique; 2:40: mistakes; 5:58: review. Another dedicated jab lesson.",
  "Trecho: 0:44-1:40. Principal: demonstração compacta.": "Segment: 0:44-1:40. Main reference: a compact demonstration.",
  "Trecho: 5:05-6:15. Outra demonstração da defesa com a luva.": "Segment: 5:05-6:15. Another demonstration of the glove defense.",
  "Trecho: 1:11-2:05; 2:09-3:30. Execução e erros.": "Segment: 1:11-2:05; 2:09-3:30. Execution and mistakes.",
  "Trecho: 2:00-3:25; 3:25-5:40. Principal: execução e erros.": "Segment: 2:00-3:25; 3:25-5:40. Main reference: execution and mistakes.",
  "Trecho: 0:25-3:17. Explicação e repetições.": "Segment: 0:25-3:17. Explanation and repetitions.",
  "Trecho: 1:40-2:18; 2:36-3:34. Bloqueios para direto e gancho.": "Segment: 1:40-2:18; 2:36-3:34. Blocks for the cross and hook.",
  "Trecho: 2:13-4:37. Principal: mecânica do direto.": "Segment: 2:13-4:37. Main reference: rear straight mechanics.",
  "Trecho: 1:31-3:04; 3:07-4:42. Execução e erros comuns.": "Segment: 1:31-3:04; 3:07-4:42. Execution and common mistakes.",
  "Trecho: 1:11-4:50; 6:24-6:35. Erros, execução e revisão curta.": "Segment: 1:11-4:50; 6:24-6:35. Mistakes, execution and a short review.",
  "Trecho: 4:38-5:45. Principal: ligação básica entre os retos.": "Segment: 4:38-5:45. Main reference: the basic connection between straight punches.",
  "Trecho: 1:20-5:58. Correções da combinação.": "Segment: 1:20-5:58. Combination corrections.",
  "Trecho: 18:58-23:14. Comparação com passos: use depois do 1-2 parado; adie versões explosivas.": "Segment: 18:58-23:14. Comparison with steps: use after the stationary 1-2; postpone explosive variations.",
  "Trecho: 0:21-1:48. Principal: demonstração com aluno canhoto.": "Segment: 0:21-1:48. Main reference: demonstration with a southpaw student.",
  "Trecho: 48:08-52:59. Outra construção da sequência.": "Segment: 48:08-52:59. Another way to build the sequence.",
  "Trecho: 0:00-1:18. Revisão curta da combinação.": "Segment: 0:00-1:18. A short review of the combination.",
  "Trecho: 5:15-8:13; 12:56-16:50. Principal: passo com jab e integração de entrada e saída.": "Segment: 5:15-8:13; 12:56-16:50. Main reference: stepping with the jab and combining entry and exit.",
  "Trecho: 16:28-18:54; 21:07-23:00. Avançar e recuar com o jab.": "Segment: 16:28-18:54; 21:07-23:00. Moving forward and backward with the jab.",
  "Trecho: 3:13-3:35. Demonstração curta; compare com os passos da etapa 02.": "Segment: 3:13-3:35. Short demonstration; compare with the basic forward and backward steps.",
  "Trecho: 0:11-1:06; 1:06-1:49. Principal: desvio para baixo e para o lado.": "Segment: 0:11-1:06; 1:06-1:49. Main reference: downward and sideways parries.",
  "Trecho: 0:32-1:51. Outra explicação da defesa.": "Segment: 0:32-1:51. Another explanation of the defense.",
  "Trecho: Vídeo inteiro, cerca de 1 minuto. Complemento visual.": "Segment: Full video, about 1 minute. Visual supplement.",
  "Trecho: 0:09-1:15; 1:15-2:02. Principal: execução e exercício.": "Segment: 0:09-1:15; 1:15-2:02. Main reference: execution and drill.",
  "Trecho: 3:20-5:00. Explicação e repetições.": "Segment: 3:20-5:00. Explanation and repetitions.",
  "Trecho: 0:08-0:35; 1:00-1:59. Compare bloqueios contra golpes curvos e retos; contragolpe fica para depois.": "Segment: 0:08-0:35; 1:00-1:59. Compare blocks against curved and straight punches; leave counters for later.",
  "Trecho: 1:13-3:18; 4:16 até o final. Principal: execução e erros.": "Segment: 1:13-3:18; 4:16 to the end. Main reference: execution and mistakes.",
  "Trecho: 6:33-11:54. Explicação com aluno.": "Segment: 6:33-11:54. Explanation with a student.",
  "Trecho: 0:48-2:00; 2:00-3:05. Amplitude, equilíbrio e exercício com corda.": "Segment: 0:48-2:00; 2:00-3:05. Amplitude, balance and a rope drill.",
  "Trecho: 0:34-2:05. Principal: mecânica inicial.": "Segment: 0:34-2:05. Main reference: initial mechanics.",
  "Trecho: 0:43-3:20. Variação mais dinâmica; use para comparar.": "Segment: 0:43-3:20. A more dynamic variation; use for comparison.",
  "Trecho: 0:08-0:30; restante como complemento. Diferença entre duck e slip; depois há contragolpes.": "Segment: 0:08-0:30; the rest as a supplement. Difference between duck and slip; counters follow.",
  "Trecho: 0:00-3:52; restante como aprofundamento. Principal: deslocamento circular.": "Segment: 0:00-3:52; the rest for further study. Main reference: circling.",
  "Trecho: 12:59-16:33. Preparação com sequência lateral; complemento, não aula exclusiva de circulação.": "Segment: 12:59-16:33. Preparation with a lateral sequence; a supplement rather than a dedicated circling lesson.",
  "Trecho: Vídeo inteiro. Outra demonstração de movimentação e orientação.": "Segment: Full video. Another demonstration of movement and orientation.",
  "Trecho: 2:24-3:37; 4:37-4:59. Aplicação posterior ao redor do saco, com golpes.": "Segment: 2:24-3:37; 4:37-4:59. Later application around the bag, with punches.",
  "Trecho: 3:13-6:50. Principal: pivô básico. Adie o pivô com gancho mostrado depois.": "Segment: 3:13-6:50. Main reference: basic pivot. Postpone the hook pivot shown afterward.",
  "Trecho: 0:35-2:25; marcações a partir de 4:07. Foco inicial no pivô sobre o pé da frente; não precisa estudar todas as variantes.": "Segment: 0:35-2:25; floor markings from 4:07. Start with the lead-foot pivot; you do not need to study every variation.",
  "Trecho: 3:37-6:18. Integração com jab e passo; use após entender o pivô isolado.": "Segment: 3:37-6:18. Integration with jab and step; use after understanding the isolated pivot.",
  "Trecho: 0:34-1:48; 2:24-3:00; 3:13-4:40. Principal: execução, câmera lenta e erros.": "Segment: 0:34-1:48; 2:24-3:00; 3:13-4:40. Main reference: execution, slow motion and mistakes.",
  "Trecho: 0:16 até o final; erros a partir de 1:19. Segunda explicação.": "Segment: 0:16 to the end; mistakes from 1:19. A second explanation.",
  "Trecho: 0:40-2:24; 2:28-3:24. Mecânica e exercício.": "Segment: 0:40-2:24; 2:28-3:24. Mechanics and drill.",
  "Trecho: 2:09-4:01. Outra explicação para o gancho de média distância.": "Segment: 2:09-4:01. Another explanation of the mid-range hook.",
  "Trecho: 1:48-2:24; 3:00-3:13; 3:13-4:40. Principal: execução e erros.": "Segment: 1:48-2:24; 3:00-3:13; 3:13-4:40. Main reference: execution and mistakes.",
  "Trecho: 0:23-1:50; 1:51-2:45. Execução e erros.": "Segment: 0:23-1:50; 1:51-2:45. Execution and mistakes.",
  "Trecho: 4:44-6:10. Comparação do gancho de trás.": "Segment: 4:44-6:10. Rear hook comparison.",
  "Trecho: 0:33-3:23. Complemento de execução e erros do gancho de trás.": "Segment: 0:33-3:23. Supplementary rear hook execution and mistakes.",
  "Trecho: 2:46-3:24. Principal: sequência básica.": "Segment: 2:46-3:24. Main reference: basic sequence.",
  "Trecho: 31:06-34:05. Integração com passo; adie entradas explosivas.": "Segment: 31:06-34:05. Integration with a step; postpone explosive entries.",
  "Trecho: Vídeo inteiro, cerca de 51 segundos. Correção breve; complemento visual.": "Segment: Full video, about 51 seconds. A brief correction and visual supplement.",
  "Trecho: 0:00-2:34. Principal: trajetória e correções.": "Segment: 0:00-2:34. Main reference: path and corrections.",
  "Trecho: 3:21-6:32. Demonstração com aluno e recuperação.": "Segment: 3:21-6:32. Demonstration with a student and recovery.",
  "Trecho: Vídeo inteiro, cerca de 4 minutos. Variação encadeada com slip; compare, sem tratar como idêntica às outras.": "Segment: Full video, about 4 minutes. A variation linked to a slip; compare without treating it as identical to the others.",
  "Trecho: 1:07-2:00; 2:57-3:42; 3:55-4:22. Principal: execução, alvo e erros.": "Segment: 1:07-2:00; 2:57-3:42; 3:55-4:22. Main reference: execution, target and mistakes.",
  "Trecho: Vídeo inteiro. Versão de média distância.": "Segment: Full video. Mid-range version.",
  "Trecho: 0:41-1:50. Outra explicação do golpe.": "Segment: 0:41-1:50. Another explanation of the punch.",
  "Trecho: A partir de 1:00. Variação de curta distância; compare com a versão de média distância.": "Segment: From 1:00. Close-range variation; compare with the mid-range version.",
  "Trecho: 2:00-2:28; 3:42-4:22. Principal: execução e revisão.": "Segment: 2:00-2:28; 3:42-4:22. Main reference: execution and review.",
  "Trecho: 0:18-2:21; 2:21-3:05. Mecânica e revisão.": "Segment: 0:18-2:21; 2:21-3:05. Mechanics and review.",
  "Trecho: 2:20-2:54; 4:20-5:08. Compare média e curta distância.": "Segment: 2:20-2:54; 4:20-5:08. Compare mid and close range.",
  "Trecho: 0:28-2:30. Revisão do caminho do uppercut e dos erros de preparação.": "Segment: 0:28-2:30. Review of the uppercut path and preparation mistakes.",
  "Trecho: Início: jab no corpo; revisão lenta a partir de 5:26. Compare a mudança de nível antes de passar aos outros golpes.": "Segment: Start: body jab; slow review from 5:26. Compare the level change before moving on to other punches.",
  "Trecho: A partir de 1:45. Trecho dedicado ao jab no corpo.": "Segment: From 1:45. Dedicated body jab segment.",
  "Trecho: 8:41-9:47. Complemento sobre mudança de nível e golpes compactos no corpo; não é uma aula isolada deste golpe.": "Segment: 8:41-9:47. Supplement on level changes and compact body punches; not a separate lesson on this punch.",
  "Trecho: A partir de 4:32. Referência principal para o direto no corpo.": "Segment: From 4:32. Main reference for the body cross.",
  "Trecho: Primeira parte: jab e direto no corpo; revisão a partir de 5:26. Use o trecho dos retos antes dos ganchos, que começam em 2:29.": "Segment: First part: jab and cross to the body; review from 5:26. Use the straight-punch section before the hooks starting at 2:29.",
  "Trecho: 2:29: gancho da frente; câmera lenta a partir de 5:26. Referência principal.": "Segment: 2:29: lead hook; slow motion from 5:26. Main reference.",
  "Trecho: 8:47-10:36. Detalhes do gancho da frente no corpo.": "Segment: 8:47-10:36. Details of the lead body hook.",
  "Trecho: 3:30: gancho de trás; câmera lenta a partir de 5:26. Referência principal.": "Segment: 3:30: rear hook; slow motion from 5:26. Main reference.",
  "Trecho: 15:39-17:49. Detalhes do gancho de trás no corpo.": "Segment: 15:39-17:49. Details of the rear body hook.",
  "Trecho: 4:00: uppercut da frente; câmera lenta a partir de 5:26. Referência principal.": "Segment: 4:00: lead uppercut; slow motion from 5:26. Main reference.",
  "Trecho: Vídeo inteiro. Aula específica do uppercut esquerdo no corpo, demonstrado em base ortodoxa.": "Segment: Full video. A dedicated left body uppercut lesson demonstrated from an orthodox stance.",
  "Trecho: 4:47: uppercut de trás; câmera lenta a partir de 5:26. Referência principal.": "Segment: 4:47: rear uppercut; slow motion from 5:26. Main reference.",
  "Trecho: Vídeo inteiro. Aula específica do uppercut direito no corpo, demonstrado em base ortodoxa.": "Segment: Full video. A dedicated right body uppercut lesson demonstrated from an orthodox stance.",
  "Trecho: 0:24-5:20; rounds em 8:00-15:20. Principal: primeiro as ações isoladas; depois os rounds. Adie fintas em 5:49-7:49.": "Segment: 0:24-5:20; rounds at 8:00-15:20. Main reference: isolated actions first, then rounds. Postpone feints at 5:49-7:49.",
  "Trecho: 1:10-4:20. Jab, pés e 1-2 com pivô. O L-step posterior fica para depois.": "Segment: 1:10-4:20. Jab, footwork and 1-2 with a pivot. Leave the later L-step for another time.",
  "Trecho: 4:56-7:56. Primeiro round de sombra; não é preciso seguir todo o treino de condicionamento.": "Segment: 4:56-7:56. First shadowboxing round; you do not need to follow the entire conditioning workout.",
  "Trecho: 0:25-2:27; outra mão em 2:35-3:20. Principal: demonstração detalhada.": "Segment: 0:25-2:27; other hand at 2:35-3:20. Main reference: detailed demonstration.",
  "Trecho: 0:47-4:08. Outra forma de colocação. A fita adicional posterior não é requisito inicial.": "Segment: 0:47-4:08. Another wrapping method. The additional tape shown afterward is not an initial requirement.",
  "Trecho: Vídeo inteiro, cerca de 3 minutos. Comparação visual.": "Segment: Full video, about 3 minutes. Visual comparison.",
  "Trecho: 1:42-4:54; 4:55-9:04. Principal: mão, contato e distância com jab.": "Segment: 1:42-4:54; 4:55-9:04. Main reference: fist, contact and jab range.",
  "Trecho: 2:18-4:13; 6:44-8:30. Balanço do saco, técnica, respiração e defesa.": "Segment: 2:18-4:13; 6:44-8:30. Bag swing, technique, breathing and defense.",
  "Trecho: 4:36-6:28. Distância e defesa. O trabalho de curta distância após 6:31 fica para depois.": "Segment: 4:36-6:28. Distance and defense. Leave the close-range work after 6:31 for later.",
  "Trecho: 2:06-7:16 parado; 7:16-11:00 em movimento. Referência principal.": "Segment: 2:06-7:16 stationary; 7:16-11:00 moving. Main reference.",
  "Trecho: Vídeo inteiro, cerca de 2 minutos. Outra visão do movimento.": "Segment: Full video, about 2 minutes. Another perspective on the movement.",
  "Trecho: A partir de 1:00. Russo com legendas em inglês.": "Segment: From 1:00. Russian with English subtitles.",
  "Trecho: 1:18-3:04; demonstrações em 3:11-3:57. Explicação da mecânica; a posição didática do braço não é a execução final em velocidade.": "Segment: 1:18-3:04; demonstrations at 3:11-3:57. Mechanics explanation; the teaching arm position is not the final full-speed execution.",
  "Trecho: 0:45: lado esquerdo; 3:07: lado direito. Referência conferida pela descrição e pelos capítulos; não havia transcrição disponível.": "Segment: 0:45: left side; 3:07: right side. Reference checked through its description and chapters; no transcript was available.",
  "Trecho: 0:59-4:04. Integração para depois do slip e do pivô isolados.": "Segment: 0:59-4:04. Integration after learning the slip and pivot separately.",
  "Trecho: Vídeo inteiro. Estude depois do 1-2, do 1-1-2 e do 1-2-3.": "Segment: Full video. Study after the 1-2, 1-1-2 and 1-2-3.",
  "Trecho: Vídeo inteiro. Sequência de nove golpes; deixe para depois das combinações curtas.": "Segment: Full video. A nine-punch sequence; leave it until after the short combinations."
};
