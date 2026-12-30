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

let errorMessage = null;
if (loginInput) {
  errorMessage = document.createElement('div');
  errorMessage.className = 'login-error';
  errorMessage.style.color = '#ff4d4f';
  errorMessage.style.fontSize = '13px';
  errorMessage.style.marginTop = '6px';
  errorMessage.style.display = 'none';
  loginInput.insertAdjacentElement('afterend', errorMessage);
}

function showLoginError(text) {
  if (!loginInput) return;
  loginInput.style.borderColor = '#ff4d4f';
  if (errorMessage) {
    errorMessage.textContent = text;
    errorMessage.style.display = 'block';
  }
}

function clearLoginError() {
  if (!loginInput) return;
  loginInput.style.borderColor = '';
  if (errorMessage) {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
  }
}

function toggleModalAuth() {
  if (!modalAuth) return;
  clearLoginError();
  modalAuth.classList.toggle('is-open');
}

function openModalAuth() {
  if (!modalAuth) return;
  clearLoginError();
  modalAuth.classList.add('is-open');
  loginInput?.focus();
}

function closeModalAuth() {
  if (!modalAuth) return;
  modalAuth.classList.remove('is-open');
  clearLoginError();
}

function authorized() {
  if (buttonAuth) buttonAuth.style.display = 'none';
  if (buttonOut) buttonOut.style.display = 'flex';
  if (userName) {
    userName.textContent = login;
    userName.style.display = 'inline';
  }
  if (buttonAuth) buttonAuth.removeEventListener('click', openModalAuth);
  if (buttonOut) buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
  if (buttonAuth) buttonAuth.style.display = 'flex';
  if (buttonOut) buttonOut.style.display = 'none';
  if (userName) {
    userName.textContent = '';
    userName.style.display = 'none';
  }
  if (buttonOut) buttonOut.removeEventListener('click', logOut);
  if (buttonAuth) buttonAuth.addEventListener('click', openModalAuth);
}

function logIn(event) {
  event.preventDefault();

  const value = loginInput ? loginInput.value.trim() : '';
  if (!value) {
    showLoginError('Введіть логін — авторизація заборонена.');
    loginInput?.focus();
    return;
  }

  login = value;
  localStorage.setItem(STORAGE_KEY, login);

  closeModalAuth();
  checkAuth();
}

function logOut() {
  login = '';
  localStorage.removeItem(STORAGE_KEY);
  logInForm?.reset();
  clearLoginError();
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

loginInput?.addEventListener('input', () => {
  if (loginInput.value.trim()) {
    clearLoginError();
  }
});


modalAuth?.addEventListener('click', (event) => {
  if (event.target === modalAuth) {
    closeModalAuth();
  }
});

checkAuth();