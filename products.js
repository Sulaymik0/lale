// НАСТРОЙКИ МАГАЗИНА: замените на свои.
window.SHOP = {
  name: 'Лале',
  whatsapp: '',   // номер цифрами, например '79001234567'
  telegram: 'Sulaymik00',   // имя без @, например 'my_rings'
  phone: '',      // как показывать на сайте, например '+7 900 123-45-67'
  email: '',
  // ЦЕНЫ ДОБАВОК к кольцу, в рублях (примеры, замените на свои)
  engravingPrice: 1500,  // гравировка внутри кольца
  boxPrice: 900,         // подарочная коробка
  // какие кольца едут в ленте на главной: их id из каталога ниже, не меньше девяти, иначе лента не поедет
  popular: ['sad', 'biryuza', 'trio', 'oniks', 'oreol', 'yantar', 'solo', 'sinyaya', 'nezhnost', 'serdolik', 'more', 'tigr']
};

// ЦЕНА КОЛЬЦА — это число после слова price у каждого кольца ниже. Поменяйте его, и новая цена
// появится везде: в каталоге, на главной, в корзине и в тексте заказа.
// КАТАЛОГ. Примеры: замените названия, цены и описания на свои товары.
// Фото: положите файл в папку images и укажите его в поле img.
// photo: true — обычная фотография на весь кадр. Рядом показывается подпись «Фото для примера»:
//        когда поставите снимок своего изделия, добавьте own: true, и подпись исчезнет.
// gender: 'women' | 'men'
// type:   'engagement' помолвочное | 'wedding' обручальное | 'everyday' на каждый день | 'signet' печатка | 'stone' перстень с камнем
// metal:  'yellow' | 'white' | 'rose' | 'silver' | 'other'
window.PRODUCTS = [
  { id: 'oreol', name: 'Гранатовый сад', gender: 'women', type: 'everyday', metal: 'silver', price: 24900, img: 'images/oreol.webp', photo: true,
    material: 'Серебро 925', stone: 'Красные камни в ряд', width: 'Уточним при заказе', sizes: [15.5, 16, 16.5, 17, 17.5, 18],
    text: 'Красные камни в один ряд.' },
  { id: 'solo', name: 'Первая звезда', gender: 'women', type: 'engagement', metal: 'white', price: 64900, img: 'images/solo.webp', photo: true,
    material: 'Белое золото 585', stone: 'Муассанит', width: 'Уточним при заказе', sizes: [15, 15.5, 16, 16.5, 17, 17.5, 18, 18.5],
    text: 'Один крупный прозрачный камень.' },
  { id: 'trio', name: 'Вечерняя синева', gender: 'women', type: 'engagement', metal: 'white', price: 76800, img: 'images/trio.webp', photo: true,
    material: 'Белое золото 585', stone: 'Синий сапфир, прозрачные камни', width: 'Уточним при заказе', sizes: [16, 16.5, 17, 17.5, 18],
    text: 'Синий камень, вокруг него мелкие прозрачные.' },
  { id: 'sad', name: 'Алое сердце', gender: 'women', type: 'engagement', metal: 'white', price: 58400, img: 'images/sad.webp', photo: true,
    material: 'Белое золото 585', stone: 'Красный рубин, прозрачные камни', width: 'Уточним при заказе', sizes: [16, 16.5, 17, 17.5, 18, 18.5],
    text: 'Красный камень и мелкие прозрачные по бокам.' },
  { id: 'dorozhka', name: 'Млечный путь', gender: 'women', type: 'wedding', metal: 'white', price: 47300, img: 'images/dorozhka.webp', photo: true,
    material: 'Белое золото 585', stone: 'Прозрачные камни по кругу', width: 'Уточним при заказе', sizes: [15.5, 16, 16.5, 17, 17.5, 18],
    text: 'Прозрачные камни по всему кругу.' },
  { id: 'kosa', name: 'Две судьбы', gender: 'women', type: 'everyday', metal: 'yellow', price: 36900, img: 'images/kosa.webp', photo: true,
    material: 'Жёлтое золото 585', stone: 'Без камня', width: 'Уточним при заказе', sizes: [15, 15.5, 16, 16.5, 17, 17.5, 18],
    text: 'Гладкие золотые полосы крест-накрест, без камней.' },
  { id: 'nezhnost', name: 'Утренняя роза', gender: 'women', type: 'engagement', metal: 'rose', price: 32600, img: 'images/nezhnost.webp', photo: true,
    material: 'Розовое золото 585', stone: 'Мелкие камни', width: 'Уточним при заказе', sizes: [15.5, 16, 16.5, 17, 17.5, 18, 18.5],
    text: 'Тонкое кольцо из розового золота с мелкими камнями.' },
  { id: 'more', name: 'Лунная жемчужина', gender: 'women', type: 'everyday', metal: 'silver', price: 8900, img: 'images/more.webp', photo: true,
    material: 'Серебро 925', stone: 'Белый жемчуг', width: 'Уточним при заказе', sizes: [16, 16.5, 17, 17.5, 18],
    text: 'Серебряное кольцо с белой жемчужиной.' },

  { id: 'biryuza', name: 'Ясное небо', gender: 'men', type: 'stone', metal: 'silver', price: 18900, img: 'images/biryuza.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Бирюза', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с голубой бирюзой и узором.' },
  { id: 'oniks', name: 'Чёрная скала', gender: 'men', type: 'stone', metal: 'silver', price: 15600, img: 'images/oniks.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Чёрный оникс', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с чёрным камнем.' },
  { id: 'yantar', name: 'Закат в пустыне', gender: 'men', type: 'stone', metal: 'silver', price: 21400, img: 'images/yantar.webp', photo: true,
    material: 'Серебро 925', stone: 'Тёмный агат', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с крупным тёмно-оранжевым камнем.' },
  { id: 'solnce', name: 'Золотой полдень', gender: 'men', type: 'stone', metal: 'silver', price: 19700, img: 'images/solnce.webp', photo: true,
    material: 'Серебро 925', stone: 'Жёлтый агат', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с жёлтым камнем.' },
  { id: 'nefrit', name: 'Старый сад', gender: 'men', type: 'stone', metal: 'other', price: 9800, img: 'images/nefrit.webp', photo: true,
    material: 'Латунь', stone: 'Зелёный агат', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с зелёным камнем и узором.' },
  { id: 'sinyaya', name: 'Глубина моря', gender: 'men', type: 'everyday', metal: 'other', price: 17300, img: 'images/sinyaya.webp', photo: true,
    material: 'Чёрный карбид вольфрама', stone: 'Синяя вставка', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Чёрное кольцо с ярко-синей полосой.' },
  { id: 'serdolik', name: 'Тёмный огонь', gender: 'men', type: 'stone', metal: 'yellow', price: 94500, img: 'images/serdolik.webp', photo: true,
    material: 'Жёлтое золото 585', stone: 'Чёрный камень', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Золотой перстень с чёрным камнем.' },
  { id: 'tigr', name: 'Взгляд тигра', gender: 'men', type: 'stone', metal: 'silver', price: 16200, img: 'images/tigr.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Тигровый глаз', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Перстень с прямоугольным камнем «тигровый глаз».' },
  { id: 'pechat', name: 'Белая ночь', gender: 'men', type: 'stone', metal: 'silver', price: 16800, img: 'images/pechat.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Опал', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5],
    text: 'Широкий перстень со светлым опалом.' },
  { id: 'klassika', name: 'Верность', gender: 'men', type: 'wedding', metal: 'yellow', price: 54700, img: 'images/klassika.webp', photo: true,
    material: 'Жёлтое золото 585', stone: 'Без камня', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Гладкое золотое кольцо. Подойдёт как обручальное.' },
  { id: 'noch', name: 'Полночь', gender: 'men', type: 'everyday', metal: 'other', price: 12400, img: 'images/noch.webp', photo: true,
    material: 'Чёрный карбид вольфрама', stone: 'Без камня', width: 'Уточним при заказе', sizes: [19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Простое чёрное кольцо. Почти не царапается.' },
  { id: 'gerb', name: 'Печать рода', gender: 'men', type: 'signet', metal: 'yellow', price: 89600, img: 'images/gerb.webp', photo: true,
    material: 'Жёлтое золото 585', stone: 'Без камня', width: 'Уточним при заказе', sizes: [19, 19.5, 20, 20.5, 21, 21.5],
    text: 'Золотая печатка с рисунком.' },
  { id: 'liniya', name: 'Серебряный путь', gender: 'men', type: 'everyday', metal: 'silver', price: 18900, img: 'images/liniya.webp', photo: true,
    material: 'Серебро 925', stone: 'Без камня', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Широкое гладкое кольцо из серебра.' },
  { id: 'kovka', name: 'Монета странника', gender: 'men', type: 'everyday', metal: 'other', price: 4900, img: 'images/kovka.webp', photo: true,
    material: 'Латунь', stone: 'Без камня', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5],
    text: 'Кольцо из монеты, видны буквы.' },
  { id: 'tochka', name: 'Мудрая змея', gender: 'men', type: 'everyday', metal: 'silver', price: 13900, img: 'images/tochka.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Без камня', width: 'Уточним при заказе', sizes: [18.5, 19, 19.5, 20, 20.5, 21, 21.5],
    text: 'Серебряное кольцо в виде змеи.' },
  { id: 'kanat', name: 'Капитан', gender: 'men', type: 'signet', metal: 'silver', price: 11300, img: 'images/kanat.webp', photo: true,
    material: 'Серебро 925 с чернением', stone: 'Мелкие чёрные камни', width: 'Уточним при заказе', sizes: [19, 19.5, 20, 20.5, 21, 21.5, 22],
    text: 'Печатка с якорем.' }
];

// ПЕРСТЕНЬ С ИМЕНЕМ: кольца из каталога, на камне которых вырезают имя.
// add: сколько стоит имя сверх цены кольца. Сумма для примера: замените на свою.
// x, y, turn, width: где на фотографии камень, наклон и ширина надписи. ink: цвет букв, edge: цвет их края.
window.SEAL = {
  add: 3000,
  sizes: [16, 16.5, 17, 17.5, 18, 18.5, 19, 19.5, 20, 20.5, 21, 21.5, 22],
  rings: [
    { id: 'oniks', ink: '#c3c6ce', edge: '#000000', x: 335, y: 447, turn: 17, width: 262 },
    { id: 'biryuza', ink: '#053246', edge: '#8fdcf5', x: 716, y: 408, turn: -21, width: 228 },
    { id: 'solnce', ink: '#5b2500', edge: '#ffe08a', x: 507, y: 330, turn: 2, width: 350 },
    { id: 'yantar', ink: '#ffe0ae', edge: '#2a0800', x: 340, y: 462, turn: 14, width: 270 }
  ]
};
