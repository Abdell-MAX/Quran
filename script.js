function generateReel(){

  const reciter = document.getElementById("reciter").value;
  const surah = document.getElementById("surah").value;
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  document.getElementById(
    "preview-surah"
  ).innerText = `${surah} ${start}-${end}`;

  document.getElementById(
    "preview-reciter"
  ).innerText = reciter;

  const success = document.getElementById("success-box");

  success.style.display = "block";

  success.scrollIntoView({
    behavior:"smooth"
  });

}

function changeBackground(type, button){

  const preview = document.getElementById("preview-bg");

  const images = {

    kaaba:
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?q=80&w=1200&auto=format&fit=crop",

    desert:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",

    rain:
      "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1200&auto=format&fit=crop",

    mosque:
      "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=1200&auto=format&fit=crop"

  };

  preview.src = images[type];

  document.querySelectorAll(".bg-card").forEach((card)=>{
    card.classList.remove("active");
  });

  button.classList.add("active");

}
