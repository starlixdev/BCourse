'use strict';
const courseI18n = (() => {
  const messages = {
    'pt-BR': {
      introduction: 'Introdução', videosHeading: 'Vídeos do capítulo', focusHeading: 'Preste atenção', mistakesHeading: 'Evite estes erros',
      progressHeading: 'Seu progresso', chapterPosition: 'Capítulo {current} de {total}', completedCount: '{done} de {total} capítulos concluídos',
      previous: 'Capítulo anterior', next: 'Próximo capítulo', courseStart: 'Início do curso', courseEnd: 'Fim do curso',
      firstChapter: 'Este é o primeiro capítulo', lastChapter: 'Este é o último capítulo', completed: ' — concluído',
      openMenu: 'Abrir menu de capítulos', closeMenu: 'Fechar menu', collapseMenu: 'Recolher menu lateral', expandMenu: 'Expandir menu lateral',
      openFirstChapter: 'B Course — abrir primeiro capítulo', logoDescription: 'B Course — logo com luvas de boxe',
      scrollUp: 'Rolar capítulos para cima', scrollDown: 'Rolar capítulos para baixo', chaptersNavigation: 'Capítulos do curso',
      guidance: 'Orientações para revisar o capítulo', stepsNavigation: 'Navegação entre capítulos',
      switchLanguage: 'Mudar para inglês', video: 'Vídeo {number}', openYouTube: 'Abrir no YouTube', openVimeo: 'Abrir no Vimeo',
      videosPreparing: 'Vídeos em preparação', videosPreparingDescription: 'Os vídeos deste capítulo serão disponibilizados aqui.',
      videoUnavailable: 'Este vídeo ainda não está disponível.', videoFailed: 'Não foi possível carregar este vídeo. Tente atualizar a página.',
      emptyFocus: 'Os pontos de atenção serão incluídos aqui.', emptyMistakes: 'Os erros a evitar serão incluídos aqui.',
      contentDraft: 'Conteúdo provisório. Os vídeos e as orientações finais serão incluídos em breve.',
      storageFailed: 'Não foi possível salvar. Verifique o armazenamento do navegador.',
      description: 'Aprenda os fundamentos do boxe com introduções, vídeos e orientações simples para cada capítulo.'
    },
    en: {
      introduction: 'Introduction', videosHeading: 'Chapter videos', focusHeading: 'Pay attention', mistakesHeading: 'Avoid these mistakes',
      progressHeading: 'Your progress', chapterPosition: 'Chapter {current} of {total}', completedCount: '{done} of {total} chapters completed',
      previous: 'Previous chapter', next: 'Next chapter', courseStart: 'Start of course', courseEnd: 'End of course',
      firstChapter: 'This is the first chapter', lastChapter: 'This is the last chapter', completed: ' — completed',
      openMenu: 'Open chapter menu', closeMenu: 'Close menu', collapseMenu: 'Collapse sidebar', expandMenu: 'Expand sidebar',
      openFirstChapter: 'B Course — open first chapter', logoDescription: 'B Course — boxing gloves logo',
      scrollUp: 'Scroll chapters up', scrollDown: 'Scroll chapters down', chaptersNavigation: 'Course chapters',
      guidance: 'Chapter review guidance', stepsNavigation: 'Chapter navigation',
      switchLanguage: 'Switch to Brazilian Portuguese', video: 'Video {number}', openYouTube: 'Open on YouTube', openVimeo: 'Open on Vimeo',
      videosPreparing: 'Videos in preparation', videosPreparingDescription: 'Videos for this chapter will be available here.',
      videoUnavailable: 'This video is not available yet.', videoFailed: 'This video could not be loaded. Try refreshing the page.',
      emptyFocus: 'Technique cues will be added here.', emptyMistakes: 'Mistakes to avoid will be added here.',
      contentDraft: 'Provisional content. Final videos and guidance will be added soon.',
      storageFailed: 'Could not save your preference. Check your browser storage.',
      description: 'Study boxing fundamentals with explanations, coaching videos and technique guidance for each chapter.'
    }
  };
  function normalizeLanguage(value) { return value === 'en' ? 'en' : 'pt-BR'; }
  const sharedMessages = {
    'pt-BR': {
      boxing: 'Boxe', flips: 'Mortais', courseNavigation: 'Áreas de estudo',
      safetyTitle: 'Antes das rotações aéreas',
      safetyText: 'Aprenda os fundamentos com professor de ginástica ou acrobacia. Rolamentos e progressões com giro precisam de orientação; mortal e trampolim exigem assistência e equipamento adequados. Assistir aos vídeos não comprova prontidão para tentar.',
      sourcesTitle: 'Referências da sequência',
      sourcesNote: 'Ordem de estudo organizada em 14/12/2026 a partir de orientações de ginástica e dos títulos e descrições dos vídeos. Não houve análise visual integral das aulas. Os vídeos são referências de terceiros, não uma avaliação individual.',
      sourceSafety: 'USA Gymnastics — segurança e progressão de habilidades',
      sourceProgression: 'Gymnastics Tools — pré-requisitos e progressões do mortal para frente',
      sourceLanding: 'Head Over Heels — recursos de ensino e rolamentos',
      mortalDescription: 'Preparatórios para estudar mortais: posições, saltos, aterrissagens e rolamentos, com trilhas para frente e para trás acompanhadas por professor.'
    },
    en: {
      boxing: 'Boxing', flips: 'Flips', courseNavigation: 'Study areas',
      safetyTitle: 'Before airborne rotations',
      safetyText: 'Learn the fundamentals with a gymnastics or acrobatics coach. Rolls and rotational progressions need instruction; flips and trampoline work require appropriate assistance and equipment. Watching the videos does not establish readiness to attempt the skills.',
      sourcesTitle: 'Sequence references',
      sourcesNote: 'Study order organized on December 14, 2026 from gymnastics guidance and video titles and descriptions. The lessons have not been visually reviewed in full. Third-party references are not an individual assessment.',
      sourceSafety: 'USA Gymnastics — safety and skill progressions',
      sourceProgression: 'Gymnastics Tools — front tuck prerequisites and progressions',
      sourceLanding: 'Head Over Heels — teaching resources and rolls',
      mortalDescription: 'Preparatory study for flips: body shapes, jumps, landings and rolls, with coach-guided front and back tuck branches.'
    }
  };
  function t(language, key, values = {}, course = 'boxing') {
    const locale=normalizeLanguage(language);
    if(course==='mortais'&&key==='description')key='mortalDescription';
    return (sharedMessages[locale][key] || messages[locale][key] || key).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }
  function localizeLesson(lesson, language) {
    if (normalizeLanguage(language) === 'pt-BR') return lesson;
    const translation = englishLessons[lesson.id];
    if (!translation) return lesson;
    return { ...lesson, ...translation, videos: lesson.videos.map(video => ({
      ...video,
      title: video.title.replace(/versão em espanhol/gi, 'Spanish version').replace('Gary e Colleen', 'Gary & Colleen'),
      caption: englishVideoCaptions[video.caption] || video.caption
    })) };
  }
  return { normalizeLanguage, t, localizeLesson };
})();
