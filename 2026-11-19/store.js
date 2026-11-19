// Initial read
try {
  window.store = JSON.parse(localStorage.store);
}
catch (e) {
  window.store = {};
}

window.store.save = function () {
  localStorage.store = JSON.stringify(this);
};

export const store = window.store;