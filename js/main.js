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
const menuHeadingInfo = menu?.querySelector('.section-heading .card-info');
const logo = document.querySelector('header .logo');

const STORAGE_KEY = 'gloDeliveryLogin';
let login = localStorage.getItem(STORAGE_KEY) || '';

async function getData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Помилка за адресою ${url}, статус ${response.status}`);
  }
  return await response.json();
}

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

function createCardRestaurant(restaurant) {
  const {
    image,
    kitchen,
    name,
    price,
    products,
    stars,
    time_of_delivery: timeOfDelivery,
  } = restaurant;

  const card = document.createElement('a');
  card.className = 'card card-restaurant';
  card.dataset.products = products;
  card.dataset.name = name;
  card.dataset.stars = stars;
  card.dataset.price = price;
  card.dataset.kitchen = kitchen;

  const html = `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">${name}</h3>
        <span class="card-tag tag">${timeOfDelivery}</span>
      </div>
      <div class="card-info">
        <div class="rating">${stars}</div>
        <div class="price">від ${price} ₴</div>
        <div class="category">${kitchen}</div>
      </div>
    </div>
  `;

  card.insertAdjacentHTML('beforeend', html);
  cardsRestaurants?.insertAdjacentElement('beforeend', card);
}

function createCardGood(goods) {
  const { description, id, image, name, price } = goods;

  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.id = id;

  const html = `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${name}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${description}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">${price} ₴</strong>
      </div>
    </div>
  `;

  card.insertAdjacentHTML('beforeend', html);
  cardsMenu?.insertAdjacentElement('beforeend', card);
}

function renderRestaurants() {
  if (!cardsRestaurants) return;
  cardsRestaurants.textContent = '';

  getData('./db/partners.json')
    .then((data) => {
      data.forEach(createCardRestaurant);
    })
    .catch((error) => {
      console.error(error);
    });
}

function openGoods(event) {
  const restaurant = event.target.closest('.card-restaurant');
  if (!restaurant) return;

  if (!login) {
    openModalAuth();
    return;
  }

  const { name, stars, price, kitchen, products } = restaurant.dataset;

  if (restaurantTitle) restaurantTitle.textContent = name || 'Ресторан';
  if (menuHeadingInfo) {
    menuHeadingInfo.innerHTML = `
      <div class="rating">${stars}</div>
      <div class="price">від ${price} ₴</div>
      <div class="category">${kitchen}</div>
    `;
  }

  if (cardsMenu) {
    cardsMenu.textContent = '';
  }

  containerPromo?.classList.add('hide');
  restaurants?.classList.add('hide');
  menu?.classList.remove('hide');

  if (!products) return;

  getData(`./db/${products}`)
    .then((data) => {
      data.forEach(createCardGood);
    })
    .catch((error) => {
      console.error(error);
    });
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