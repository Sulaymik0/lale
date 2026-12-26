// Окна сайта (кольцо, корзина, оформление заказа). Они общие для обеих страниц.
document.body.insertAdjacentHTML('beforeend', `
<dialog id="product" aria-labelledby="pName">
  <button class="close" type="button" data-close aria-label="Закрыть">×</button>
  <div class="pic"><img id="pImg" width="900" height="900" alt=""><span class="sample" id="pSample">Фото для примера</span></div>
  <form id="pForm" novalidate>
    <h2 id="pName"></h2>
    <p class="price" id="pPrice"></p>
    <dl>
      <div><dt>Металл</dt><dd id="pMaterial"></dd></div>
      <div id="pStoneRow"><dt>Вставка</dt><dd id="pStone"></dd></div>
      <div id="pWidthRow"><dt>Ширина</dt><dd id="pWidth"></dd></div>
    </dl>
    <fieldset aria-describedby="sizeErr">
      <legend>Размер</legend>
      <div class="sizes" id="pSizes"></div>
      <p class="err" id="sizeErr" role="alert"></p>
      <details class="how"><summary>Как узнать размер</summary>
      <p>Оберните палец полоской бумаги и измерьте её длину.</p>
      <label for="mm2">Длина полоски, мм</label>
      <input id="mm2" type="text" inputmode="decimal" autocomplete="off">
      <output id="sizeOut2" for="mm2" aria-live="polite"></output>
    </details>
    </fieldset>
    <div id="engraveBox">
      <label for="engrave">Гравировка, <span id="engravePrice"></span></label>
      <input id="engrave" maxlength="20" autocomplete="off" aria-describedby="engraveCount">
      <span class="muted" id="engraveCount"></span>
    </div>
    <label class="extra"><input type="checkbox" id="box"><span>Подарочная коробка, <span id="boxPrice"></span></span></label>
    <button class="btn wide" type="submit">В корзину</button>
  </form>
</dialog>

<dialog id="cart" aria-labelledby="cartTitle">
  <button class="close" type="button" data-close aria-label="Закрыть">×</button>
  <h2 id="cartTitle" tabindex="-1">Корзина</h2>
  <div id="cartEmpty">
    <p>В корзине пока пусто.</p>
    <button class="btn" id="toCatalog" type="button">Перейти в каталог</button>
  </div>
  <div id="cartFull">
    <ul id="cartList"></ul>
    <p class="total"><span>Итого</span> <strong id="total"></strong></p>
    <button class="btn wide" id="toCheckout" type="button">Оформить заказ</button>
    <button class="link" id="clear" type="button">Очистить корзину</button>
  </div>
</dialog>

<dialog id="checkout" aria-labelledby="coTitle">
  <div class="co-head">
    <h2 id="coTitle" tabindex="-1">Оформление заказа</h2>
    <button class="close" type="button" data-close aria-label="Закрыть">×</button>
  </div>
  <ol class="steps">
    <li><button type="button" id="backToCart">Корзина</button></li>
    <li id="step2">Ваши данные</li>
    <li id="step3">Отправка</li>
  </ol>
  <div class="co-body">
    <div>
      <form id="order" novalidate>
        <fieldset>
          <legend>Кто получит</legend>
          <div class="pair">
            <div class="field"><label for="oName">Имя</label><input id="oName" autocomplete="name" aria-describedby="oNameErr"><p class="err" id="oNameErr"></p></div>
            <div class="field"><label for="oPhone">Телефон</label><input id="oPhone" type="tel" autocomplete="tel" placeholder="+7" aria-describedby="oPhoneErr"><p class="err" id="oPhoneErr"></p></div>
          </div>
        </fieldset>
        <fieldset>
          <legend>Доставка</legend>
          <div class="choice">
            <label><input type="radio" name="ship" value="Курьером" checked><span><b>Курьером</b></span></label>
            <label><input type="radio" name="ship" value="В пункт выдачи"><span><b>В пункт выдачи</b></span></label>
          </div>
          <div class="pair">
            <div class="field"><label for="oCity">Город</label><input id="oCity" autocomplete="address-level2" aria-describedby="oCityErr"><p class="err" id="oCityErr"></p></div>
            <div class="field"><label for="oAddr"><span id="addrLabel">Улица, дом, квартира</span></label><input id="oAddr" autocomplete="street-address" aria-describedby="oAddrErr"><p class="err" id="oAddrErr"></p></div>
          </div>
        </fieldset>
        <fieldset>
          <legend>Как с вами связаться</legend>
          <div class="choice three">
            <label><input type="radio" name="via" value="WhatsApp" checked><span><b>WhatsApp</b></span></label>
            <label><input type="radio" name="via" value="Telegram"><span><b>Telegram</b></span></label>
            <label><input type="radio" name="via" value="Звонок"><span><b>Звонок</b></span></label>
          </div>
          <div class="field"><label for="oNote">Комментарий, по желанию</label><textarea id="oNote" rows="2"></textarea></div>
        </fieldset>
        <p class="err" id="orderErr" role="alert"></p>
        <div id="orderButtons"></div>
      </form>
      <section id="done" hidden aria-labelledby="doneTitle">
        <h3 id="doneTitle" tabindex="-1">Остался один шаг</h3>
        <p id="orderDone" role="status"></p>
        <label for="orderText">Текст заказа</label>
        <textarea id="orderText" rows="12" readonly></textarea>
        <div class="done-btns">
          <button class="btn" id="again" type="button"></button>
          <button class="btn ghost" id="edit" type="button">Изменить данные</button>
        </div>
        <p class="spare">Не открылось? <a id="viaApp" hidden>Открыть приложение Telegram</a> <button class="link" id="copyText" type="button">Скопировать текст</button></p>
        <button class="link" id="finish" type="button">Заказ отправлен, очистить корзину</button>
      </section>
    </div>
    <aside aria-label="Состав заказа">
      <h3>Ваш заказ</h3>
      <ul id="coList"></ul>
      <p class="total"><span>Итого</span> <strong id="coTotal"></strong></p>
      <p>Доставку и оплату согласуем в переписке.</p>
    </aside>
  </div>
</dialog>
`);
