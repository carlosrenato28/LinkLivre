
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "linear-gradient(135deg, #463131ee, #463131ee)";
document.body.style.color = "rgb(206, 205, 205)";
document.body.style.textAlign = "center";
document.body.style.padding = "40px";
document.body.style.margin = "0";

const img = document.createElement("img");
img.src = "cafefoto.avif";
img.alt = "Foto de Perfil";
img.style.width = "120px";
img.style.height = "120px";
img.style.borderRadius = "50%";
img.style.border = "3px solid rgb(73, 59, 59)";
img.style.marginBottom = "20px";
document.body.appendChild(img);

const h1 = document.createElement("h1");
h1.textContent = "Meus Links";
h1.style.marginBottom = "30px";
document.body.appendChild(h1);

const meusLinks = [
  { nome: "Instagram", url: "https://instagram.com" },
  { nome: "YouTube", url: "https://youtube.com" },
  { nome: "GitHub", url: "https://github.com" },
  { nome: "LinkedIn", url: "https://linkedin.com" },
  { nome: "Meu Site", url: "https://carfe-five.vercel.app/" }
];

meusLinks.forEach(link => {
  const a = document.createElement("a");
  a.textContent = link.nome;
  a.href = link.url;
  a.target = "_blank";
  
  
  a.style.display = "block";
  a.style.background = "#686054ff";
  a.style.color = "white";
  a.style.textDecoration = "none";
  a.style.padding = "15px";
  a.style.borderRadius = "8px";
  a.style.margin = "10px auto";
  a.style.width = "80%";
  a.style.maxWidth = "300px";
  a.style.fontWeight = "bold";
  a.style.transition = "background 0.3s";
  
  a.addEventListener("mouseover", () => a.style.background = "#794c08");
  a.addEventListener("mouseout", () => a.style.background = "#ff9800");
  
  document.body.appendChild(a);
});
