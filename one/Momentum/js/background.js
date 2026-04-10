const images = ["bgimg1.png", "bgimg2.jpg", "bgimg3.png"];

const bgimgNum = images[Math.floor(Math.random() * images.length)];

const bgImg = document.createElement("img"); //js에서 html에 요소를 만들어 낼 수 있게 함.

bgImg.className = "bgimg";

bgImg.src = `/img/${bgimgNum}`;

document.body.appendChild(bgImg); //js에서 만들어낸 요소를 body에 넣음
