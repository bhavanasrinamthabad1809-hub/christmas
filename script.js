

const santa = document.querySelector("#santa");
const button = document.querySelector("#shake");
const gift = document.querySelector("#gift");
const giftImage = document.querySelector("#gift-image");
const message = document.querySelector("#message");
const required = { santa, button, gift, giftImage, message };
const missing = Object.keys(required).filter((name) => !required[name]);


if (missing.length) {
  console.error("Missing element(s) in index.html:", missing.join(", "));
}


const gifts = [
  { img: "images/ipad.jpg", alt: "artist", text: "ipad so that you can get into art." },
  { img: "images/3dprinter.jpg", alt: "spark", text: "so you can print your imagination." },
  { img: "images/books.jpg", alt: "knowledge", text: "alot books to read cause you gonna be the best ." },
  { img: "images/happiness.jpg", alt: "freedom", text: "lot's of happiness." },
  { img: "images/hangout.jpg", alt: "best frds", text: "lot's of time , with your school frds ." },
  { img: "images/camera.jpg", alt: "photos", text: "capture your daily photos." },
  { img: "images/fullsetup.jpg", alt: "video", text: "start that youtube channel." },
  { img: "images/bangles.jpg", alt: "happy", text: "giggle wearing them." },
  { img: "images/macbookair.jpg", alt: "laptop", text: "so  you can make endless creative projects." },
  { img: "images/Kerela backwaters.jpg", alt: "kerala", text: "a vacation one of most beautifull place in india." },
  { img: "images/newyork.jpg", alt: "newyork", text: "trip to a city that never sleeps ." },
  { img: "images/Y2K.jpg", alt: "Y2k", text: "cool old tech device ." },
  { img: "images/skate.jpg", alt: "skating", text: "cool hobbie ." },
  { img: "images/projects.jpg", alt: "projects", text: "awesome projects." },
  { img: "images/hardware parts .jpg", alt: "Y2k", text: "make awesome hardware projects." },
];


gifts.forEach((g) => {
  const preload = new Image();
  preload.src = g.img;
});

let lastIndex = -1;

if (!missing.length) {
  button.addEventListener("click", () => {
    
    santa.classList.remove("shaking");
    void santa.offsetWidth;
    santa.classList.add("shaking");
    setTimeout(() => santa.classList.remove("shaking"), 600);

    
    let pick;
    do {
      pick = Math.floor(Math.random() * gifts.length);
    } while (pick === lastIndex && gifts.length > 1);
    lastIndex = pick;

    
    gift.classList.remove("dropped");
    setTimeout(() => {
      giftImage.src = gifts[pick].img;
      giftImage.alt = gifts[pick].alt;
      message.textContent = gifts[pick].text;
      gift.classList.add("dropped");
    }, 400);
  });
}

