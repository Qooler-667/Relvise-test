const burgerBtn = document.querySelector(".burger__btn-wrapper");
const burgerMenuWrapper = document.querySelector(".burger__menu-wrapper");
const burgerMenu = document.querySelector(".burger__menu");
const burgerExit = document.querySelector(".burger__exit-wrapper");

burgerBtn.addEventListener("click", () => {
  burgerMenuWrapper.classList.add("active");
});

burgerExit.addEventListener("click", () => {
  burgerMenuWrapper.classList.remove("active");
});

burgerMenuWrapper.addEventListener("click", (e) => {
  if (!burgerMenu.contains(e.target)) {
    burgerMenuWrapper.classList.remove("active");
  }
});

// --------------------------------------
