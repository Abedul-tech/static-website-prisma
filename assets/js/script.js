// SERVICIOS - items and tabs
const items = document.querySelectorAll('.p-servicio-item');
const tabs = document.querySelectorAll('.p-servicio-tab');

items.forEach(item => {
  item.addEventListener('click', () => {
    // remove active styles
    items.forEach(i => i.classList.remove('p-servicio-item--active'));
    tabs.forEach(t => t.classList.remove('p-servicio-tab--active'));

    // activate selected tab
    item.classList.add('p-servicio-item--active');
    const target = document.getElementById(item.dataset.bsTarget); // get target tab by id
    target.classList.add('p-servicio-tab--active');

  });
});

// INICIO - Leer max button
const leerMasBtns = document.querySelectorAll('.btn-info');
leerMasBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // remove active styles
    items.forEach(i=>i.classList.remove('p-servicio-item--active'));
    tabs.forEach(t => t.classList.remove('p-servicio-tab--active'));

    // activate selected tab
    const itemTarget = btn.getAttribute("item-id");
    const itemSelected = document.querySelector(`.p-servicio-item[data-bs-target="${itemTarget}"]`);
    if (itemSelected) {
      itemSelected.classList.add('p-servicio-item--active');
      const tabTarget = document.getElementById(itemTarget);
      tabTarget.classList.add('p-servicio-tab--active');
    };

  });
});

// PARALLAX EFFECT
window.addEventListener("scroll", function () {
  const images = document.querySelectorAll(".p-nosotros__img");

  images.forEach((img) => {
    const rect = img.getBoundingClientRect();

    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const speed = 0.25; // adjust parallax speed
      const yOffset = rect.top * speed;
      img.style.transform = `translateY(${-yOffset}px)`; // move image
    }
  });
});

/* FADE IN LOGROS*/
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // trigger only once
    }
  });
});
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
document.querySelectorAll('.expand').forEach(el => observer.observe(el));
document.querySelectorAll('.contract').forEach(el => observer.observe(el));

/* POPUP */
/*
const openPopupButtons = document.querySelectorAll(".p-popup__open");
const popupMiembros = document.querySelectorAll(".p-popup__miembro");
const closePopup = document.querySelector(".p-popup__close");
const popup = document.getElementById("popup");

openPopupButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    popup.style.display = "flex";

    // removing visible class
    popupMiembros.forEach(m => m.classList.remove("visible"));

    //getting which content to show
    const content = btn.getAttribute("data-content");

    //Find and show the correct member
    const selected = document.querySelector(`.p-popup__miembro[data-id="${content}"]`);
    if (selected) selected.classList.add("visible");
  });
});

closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});
*/




