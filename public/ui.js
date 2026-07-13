export function createMessagePresenter(element, timeout = 3000) {
  let clearTimer;

  return function showMessage(text) {
    clearTimeout(clearTimer);
    element.textContent = text;
    clearTimer = setTimeout(() => {
      element.textContent = '';
    }, timeout);
  };
}
