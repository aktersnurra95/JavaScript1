import { store } from './store.js';

if (store.userName && store.age) {
  document.body.innerHTML = `<h1>Hello ${store.userName}</h1>
  <p>${store.age} yrs</p>`;
} else {
  store.userName = prompt('Set username');
  store.age = prompt('Set your age');
  store.save();
  location.reload();
}