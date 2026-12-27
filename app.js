// Данные о пространствах
const SPACES = [
  {
    id: 'aktovyi-zal',
    name: 'Актовый зал',
    area: '123,73 м²',
    capacity: '60 человек',
    description: 'Просторное и функциональное помещение с современной акустикой и мультимедийным оборудованием для концертов, театральных постановок, лекций и массовых мероприятий.',
    equipment: ['LED-экран', 'Микшер MIDAS', 'Акустика INVOTONE', 'Сабвуфер', 'Световое оборудование', 'Радиомикрофоны', 'Подиум', 'Ноутбуки', 'Телевизоры', 'Столы', 'Стулья (80)', 'Кондиционеры', 'Флипчарты']
  },
  {
    id: 'kiberzal',
    name: 'Киберзал',
    area: '16,45 м²',
    capacity: '8 человек',
    description: 'Пространство для компьютерных игр, киберспортивных соревнований, онлайн-общения и создания цифрового контента.',
    equipment: ['Игровые ПК (6)', 'Мониторы Acer (6)', 'Клавиатуры ARDOR (6)', 'Мыши ARDOR (6)', 'Гарнитуры ARDOR (6)', 'Столы (6)', 'Кондиционер']
  },
  {
    id: 'fotostudiya',
    name: 'Фотостудия',
    area: '19,05 м²',
    capacity: '15 человек',
    description: 'Пространство для фото- и видеосъёмок, подкастов и работы с контентом.',
    equipment: ['Софтбоксы (3)', 'Осветительные приборы 300W (3)', 'RGB-лампы (4)', 'Микрофоны Shure (2)', 'Студийные вспышки (2)', 'Фотофоны (4)', 'Рекордер', 'Штативы (3)', 'Стойки (5)', 'Стол', 'Стулья (2)']
  },
  {
    id: 'studiya-zvukozapisi',
    name: 'Студия звукозаписи',
    area: '19,35 м²',
    capacity: '10 человек',
    description: 'Полноценный творческий и технический комплекс для записи музыки, подкастов и работы со звуком.',
    equipment: ['ПК', 'Звуковая карта', 'Студийные мониторы', 'Сабвуфер', 'Наушники', 'Конденсаторные микрофоны (2)', 'Электрогитары (2)', 'Бас-гитара', 'MIDI-контроллер', 'Синтезатор', 'Стол аранжировщика']
  },
  {
    id: 'fudkort',
    name: 'Фудкорт',
    area: '36,89 м²',
    capacity: '25 человек',
    description: 'Компактное место для перекуса или полноценного обеда. Можно приготовить кофе, воспользоваться микроволновой печью и холодильником.',
    equipment: ['Телевизор 50"', 'Барные стулья (11)', 'Стулья (15)', 'Высокий стол', 'Холодильник', 'Микроволновая печь', 'Кофемашина', 'Термопод', 'Мультигриль', 'Столы (4)']
  },
  {
    id: 'lektorii',
    name: 'Лекторий',
    area: '59,99 м²',
    capacity: '40 человек',
    description: 'Пространство для образовательных, научных, коммуникативных и просветительских мероприятий.',
    equipment: ['Телевизор 50"', 'Стулья (37)', 'Ноутбук', 'Флипчарты (2)', 'Столы-трапеции (18)', 'Кликер']
  },
  {
    id: 'peregovornaya',
    name: 'Переговорная',
    area: '24,58 м²',
    capacity: '10 человек',
    description: 'Компактная зона для деловых встреч и обсуждений.',
    equipment: ['Телевизор 50"', 'Кликер', 'Стулья (13)', 'Ноутбук', 'Большой стол', 'Флипчарт']
  }
];

// Показать экран
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + name).classList.add('active');
  if (name === 'catalog') renderCatalog();
}

// Отрисовать каталог
function renderCatalog() {
  const list = document.getElementById('catalog-list');
  list.innerHTML = SPACES.map(s => `
    <div class="card" onclick="openSpace('${s.id}')">
      <h3>${s.name}</h3>
      <p>${s.description.slice(0, 80)}...</p>
      <div class="meta">${s.area} · до ${s.capacity}</div>
    </div>
  `).join('');
}

// Открыть страницу помещения
function openSpace(id) {
  const s = SPACES.find(x => x.id === id);
  if (!s) return;
  document.getElementById('space-detail').innerHTML = `
    <h2>${s.name}</h2>
    <p><strong>Площадь:</strong> ${s.area}</p>
    <p><strong>Вместимость:</strong> ${s.capacity}</p>
    <p>${s.description}</p>
    <h3>Оборудование</h3>
    <ul class="equipment-list">
      ${s.equipment.map(e => `<li>${e}</li>`).join('')}
    </ul>
    <button class="btn primary" onclick="goToForm('${s.name}')">Забронировать</button>
  `;
  showScreen('space');
}

// Перейти к форме с предзаполненным пространством
function goToForm(spaceName) {
  showScreen('form');
  const select = document.getElementById('space-select');
  if (select) select.value = spaceName;
}

// Инициализация VK Bridge
if (typeof vkBridge !== 'undefined') {
  vkBridge.send('VKWebAppInit')
    .then(() => console.log('VK Bridge инициализирован'))
    .catch(err => console.error('Ошибка VK Bridge:', err));
}

// Отправка формы
document.getElementById('booking-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const errorEl = document.getElementById('form-error');
  errorEl.textContent = '';

  const data = Object.fromEntries(new FormData(form).entries());

  // Проверка согласия
  if (!data.consent) {
    errorEl.textContent = 'Необходимо согласие на обработку данных.';
    return;
  }

  // Формируем текст заявки
  const text = [
    '📋 Новая заявка на бронирование',
    '',
    `👤 Контактное лицо: ${data.fio}`,
    `🏢 Организация: ${data.org || '—'}`,
    `👥 Принадлежность: ${data.affiliation}`,
    '',
    `🎯 Мероприятие: ${data.eventName}`,
    `📝 Описание: ${data.eventDescription}`,
    `📅 Дата: ${data.date}`,
    `🕐 Время: ${data.time}`,
    `👥 Участников: ${data.participants}`,
    `⏱ Интервал: ${data.interval}`,
    '',
    `🏠 Пространство: ${data.space}`,
    '',
    '⚠️ Заявка требует подтверждения сотрудником.'
  ].join('\n');

  try {
    if (typeof vkBridge === 'undefined') {
      throw new Error('VK Bridge не загружен');
    }

    const token = await vkBridge.send('VKWebAppGetCommunityToken', {
      app_id: 55000006,
      group_id: 244592942,
      scope: 'messages'
    });

    await vkBridge.send('VKWebAppCallAPIMethod', {
      method: 'messages.send',
      params: {
        peer_id: -244592942,
        message: text,
        random_id: Date.now(),
        access_token: token.access_token,
        v: '5.199'
      }
    });

    showScreen('success');
  } catch (err) {
    console.error('Ошибка отправки:', err);
    errorEl.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите в сообщения сообщества.';
  }
});
