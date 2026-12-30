'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = document.querySelector('.restaurant-title');
const logo = document.querySelector('header .logo');

const STORAGE_KEY = 'gloDeliveryLogin';
let login = localStorage.getItem(STORAGE_KEY) || '';

const RESTAURANTS_DATA = [
  {
    title: 'Піца плюс',
    time: '50 хвилин',
    rating: '4.5',
    price: 'від 200 ₴',
    category: 'Піца',
    image: 'img/pizza-plus/preview.jpg',
  },
  {
    title: 'Танукі',
    time: '60 хвилин',
    rating: '4.5',
    price: 'від 1 200 ₴',
    category: 'Суші, роли',
    image: 'img/tanuki/preview.jpg',
  },
  {
    title: 'FoodBand',
    time: '40 хвилин',
    rating: '4.5',
    price: 'від 150 ₴',
    category: 'Піца',
    image: 'img/food-band/preview.jpg',
  },
];

const MENU_DATA = [
  {
    title: 'Піца Класика',
    ingredients: 'Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.',
    price: '310 ₴',
    image: 'img/pizza-plus/pizza-classic.jpg',
  },
  {
    title: 'Піца Везувій',
    ingredients: 'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіння», соус «Тобаско», томати.',
    price: '545 ₴',
    image: 'img/pizza-plus/pizza-vesuvius.jpg',
  },
  {
    title: 'Піца Гавайська',
    ingredients: 'Соус томатний, сир «Моцарелла», шинка, ананаси.',
    price: '340 ₴',
    image: 'img/pizza-plus/pizza-hawaiian.jpg',
  },
];

function resetErrors() {
  if (loginInput) loginInput.style.borderColor = '';
  if (passwordInput) passwordInput.style.borderColor = '';
}

function openModalAuth() {
  if (!modalAuth) return;
  resetErrors();
  modalAuth.classList.add('is-open');
  window.disableScroll?.();
  loginInput?.focus();
}

function closeModalAuth() {
  if (!modalAuth) return;
  modalAuth.classList.remove('is-open');
  window.enableScroll?.();
  resetErrors();
}

function authorized() {
  if (buttonAuth) buttonAuth.style.display = 'none';
  if (buttonOut) buttonOut.style.display = 'flex';
  if (userName) {
    userName.textContent = login;
    userName.style.display = 'inline';
  }
}

function notAuthorized() {
  if (buttonAuth) buttonAuth.style.display = 'flex';
  if (buttonOut) buttonOut.style.display = 'none';
  if (userName) {
    userName.textContent = '';
    userName.style.display = 'none';
  }
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

function logIn(event) {
  event.preventDefault();
  resetErrors();

  const loginVal = loginInput ? loginInput.value.trim() : '';
  const passVal = passwordInput ? passwordInput.value.trim() : '';

  if (!loginVal && loginInput) {
    loginInput.style.borderColor = 'red';
  }
  if (!passVal && passwordInput) {
    passwordInput.style.borderColor = 'red';
  }

  if (!loginVal || !passVal) {
    return;
  }

  login = loginVal;
  localStorage.setItem(STORAGE_KEY, login);
  closeModalAuth();
  checkAuth();
}

function logOut() {
  login = '';
  localStorage.removeItem(STORAGE_KEY);
  logInForm?.reset();
  resetErrors();
  returnMain();
  checkAuth();
}

function createCardRestaurant(item) {
  const card = document.createElement('a');
  card.className = 'card card-restaurant';

  const html = `
    <img src="${item.image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">${item.title}</h3>
        <span class="card-tag tag">${item.time}</span>
      </div>
      <div class="card-info">
        <div class="rating">${item.rating}</div>
        <div class="price">${item.price}</div>
        <div class="category">${item.category}</div>
      </div>
    </div>
  `;

  card.insertAdjacentHTML('beforeend', html);
  cardsRestaurants?.insertAdjacentElement('beforeend', card);
}

function createCardGood(item) {
  const card = document.createElement('div');
  card.className = 'card';

  const html = `
    <img src="${item.image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${item.title}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${item.ingredients}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">${item.price}</strong>
      </div>
    </div>
  `;

  card.insertAdjacentHTML('beforeend', html);
  cardsMenu?.insertAdjacentElement('beforeend', card);
}

function renderRestaurants() {
  if (!cardsRestaurants) return;
  cardsRestaurants.textContent = '';
  RESTAURANTS_DATA.forEach(createCardRestaurant);
}

function openGoods(event) {
  const target = event.target;
  const restaurant = target.closest('.card-restaurant');
  if (!restaurant) return;

  if (!login) {
    openModalAuth();
    return;
  }

  const title = restaurant.querySelector('.card-title')?.textContent || 'Ресторан';
  if (restaurantTitle) restaurantTitle.textContent = title;

  if (cardsMenu) {
    cardsMenu.textContent = '';
    MENU_DATA.forEach(createCardGood);
  }

  containerPromo?.classList.add('hide');
  restaurants?.classList.add('hide');
  menu?.classList.remove('hide');
}

function returnMain() {
  containerPromo?.classList.remove('hide');
  restaurants?.classList.remove('hide');
  menu?.classList.add('hide');
}

buttonAuth?.addEventListener('click', openModalAuth);
buttonOut?.addEventListener('click', logOut);
closeAuth?.addEventListener('click', closeModalAuth);
logInForm?.addEventListener('submit', logIn);

modalAuth?.addEventListener('click', (event) => {
  if (event.target.classList.contains('is-open')) {
    closeModalAuth();
  }
});

cardsRestaurants?.addEventListener('click', openGoods);
logo?.addEventListener('click', returnMain);

checkAuth();
renderRestaurants();