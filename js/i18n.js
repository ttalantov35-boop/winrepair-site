/* ==========================================================
   СТРОКИ, КОТОРЫЕ ФОРМИРУЕТ СКРИПТ
   Тексты страниц лежат прямо в HTML:
   index.html — английская версия, ru/index.html — русская.
   ========================================================== */
window.I18N = {
  /* Строки, которые формирует скрипт */
  js: {
    ru: {
      downloads: n => `скачиваний: ${n.toLocaleString('ru-RU')}`,
      from: d => `от ${d}`,
      copied: 'Контрольная сумма скопирована',
      copyFail: 'Не удалось скопировать — выделите текст вручную',
      noSha: 'Контрольная сумма появится после публикации релиза',
      sending: 'Отправляем…',
      sent: 'Сообщение отправлено. Ответим на почту, которую вы указали.',
      sendFail: 'Не удалось отправить. Проверьте подключение к интернету и попробуйте ещё раз.',
      mailOpened: 'Открыли почтовую программу с готовым письмом — осталось нажать «Отправить».',
      noContact: 'Форма ещё не настроена владельцем сайта. Напишите через GitHub Issues.',
      fixErrors: 'Исправьте отмеченные поля',
      contactNotSet: 'Контакт ещё не указан владельцем сайта в js/config.js',
      notConfigured: 'Ссылка заработает, когда владелец сайта укажет репозиторий в js/config.js',
      menuClose: 'Закрыть меню',
      menuOpen: 'Открыть меню',
      mb: 'МБ', kb: 'КБ',
      locale: 'ru-RU'
    },
    en: {
      downloads: n => `${n.toLocaleString('en-US')} downloads`,
      from: d => `from ${d}`,
      copied: 'Checksum copied',
      copyFail: 'Couldn’t copy — select the text manually',
      noSha: 'The checksum will appear once a release is published',
      sending: 'Sending…',
      sent: 'Message sent. We’ll reply to the email you entered.',
      sendFail: 'Couldn’t send. Check your connection and try again.',
      mailOpened: 'Your mail app is open with the message ready — just press Send.',
      noContact: 'The form isn’t set up yet. Please use GitHub Issues.',
      fixErrors: 'Fix the highlighted fields',
      contactNotSet: 'The site owner hasn’t added this contact in js/config.js yet',
      notConfigured: 'This link will work once the site owner sets the repository in js/config.js',
      menuClose: 'Close menu',
      menuOpen: 'Open menu',
      mb: 'MB', kb: 'KB',
      locale: 'en-US'
    }
  }
};
