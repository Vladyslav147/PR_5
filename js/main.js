'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

const STORAGE_KEY = 'gloDeliveryLogin';
let login = localStorage.getItem(STORAGE_KEY) || '';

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
  buttonAuth?.removeEventListener('click', openModalAuth);
  buttonOut?.addEventListener('click', logOut);
}

function notAuthorized() {
  if (buttonAuth) buttonAuth.style.display = 'flex';
  if (buttonOut) buttonOut.style.display = 'none';
  if (userName) {
    userName.textContent = '';
    userName.style.display = 'none';
  }
  buttonOut?.removeEventListener('click', logOut);
  buttonAuth?.addEventListener('click', openModalAuth);
}

function logIn(event) {
  event.preventDefault();
  resetErrors();

  const loginVal = loginInput ? loginInput.value.trim() : '';
  const passVal = passwordInput ? passwordInput.value.trim() : '';

  if (!loginVal) {
    loginInput.style.borderColor = 'red';
  }
  if (!passVal) {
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
  checkAuth();
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

closeAuth?.addEventListener('click', closeModalAuth);
logInForm?.addEventListener('submit', logIn);

// Закрытие при клике за пределами окна (по подложке)
modalAuth?.addEventListener('click', (event) => {
  if (event.target.classList.contains('is-open')) {
    closeModalAuth();
  }
});

checkAuth();