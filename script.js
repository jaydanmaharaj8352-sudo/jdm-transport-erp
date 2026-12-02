const menuToggle=document.getElementById('menuToggle');
const navigation=document.getElementById('navigation');
menuToggle.addEventListener('click',()=>navigation.classList.toggle('open'));
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navigation.classList.remove('open')));

let gujarati=false;
const languageToggle=document.getElementById('languageToggle');
languageToggle.addEventListener('click',()=>{
  gujarati=!gujarati;
  document.documentElement.lang=gujarati?'gu':'en';
  document.querySelectorAll('[data-en][data-gu]').forEach(el=>{
    el.textContent=gujarati?el.dataset.gu:el.dataset.en;
  });
  languageToggle.textContent=gujarati?'English':'ગુજરાતી';
});

const details={
  1:{title:'TRUCK 01 — HEAVY DUTY',capacity:'15 TON',text:'The first 15-ton owned vehicle in the Jay Dan Maharaj Transport fleet.'},
  2:{title:'TRUCK 02 — HEAVY DUTY',capacity:'15 TON',text:'The second 15-ton owned vehicle in the Jay Dan Maharaj Transport fleet.'},
  3:{title:'TRUCK 03 — VERSATILE HAULER',capacity:'08 TON',text:'The 8-ton owned vehicle in the Jay Dan Maharaj Transport fleet.'}
};
const dialog=document.getElementById('truckDialog');
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{
  const truck=details[button.dataset.open];
  document.getElementById('dialogTitle').textContent=truck.title;
  document.getElementById('dialogCapacity').textContent=truck.capacity;
  document.getElementById('dialogText').textContent=truck.text;
  dialog.showModal();
}));
document.getElementById('dialogClose').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.getElementById('year').textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

function openDeveloperPhoto() {
    document.getElementById("developerPopup")
        .classList.add("active");
}

function closeDeveloperPhoto() {
    document.getElementById("developerPopup")
        .classList.remove("active");
}

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeDeveloperPhoto();
});

const ownerDetails = {
    owner1: {
        image: "owner1.jpg",
        name: "Owner Name 1"
    },
    owner2: {
        image: "owner2.jpg",
        name: "Owner Name 2"
    },
    owner3: {
        image: "owner3.jpg",
        name: "Owner Name 3"
    }
};

function openOwnerPhoto(owner) {
    const details = ownerDetails[owner];

    document.getElementById("ownerPopupImage").src = details.image;
    document.getElementById("ownerPopupName").textContent = details.name;

    document.getElementById("ownerPopup").classList.add("active");
}

function closeOwnerPhoto() {
    document.getElementById("ownerPopup").classList.remove("active");
}

const logoBtn = document.getElementById("logoPreviewBtn");
const logoModal = document.getElementById("logoModal");
const logoClose = document.getElementById("logoClose");

logoBtn?.addEventListener("click", () => {
    logoModal.classList.add("active");
});

logoClose?.addEventListener("click", () => {
    logoModal.classList.remove("active");
});

logoModal?.addEventListener("click", (e) => {
    if (e.target === logoModal) {
        logoModal.classList.remove("active");
    }
});

