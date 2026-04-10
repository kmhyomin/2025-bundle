const quotes = [
  {
    quote: "늦었다고 생각할때가 늦은거다. 그러니 지금 당장 시작해라",
    author: "박명수",
  },
  { quote: "티끌 모아 티끌", author: "박명수" },
  { quote: "시작은 반이 아니라 시작은 시작일 뿐이다.", author: "박명수" },
  {
    quote: "잘생긴 놈은 얼굴값하고 못생긴 놈은 꼴값을 한다.",
    author: "박명수",
  },
  { quote: "어려운 길은 길이 아니다", author: "박명수" },
  { quote: "포기하면 편하다", author: "박명수" },
  { quote: "가는 말이 고우면 얕본다.", author: "박명수" },
  {
    quote: "지금 공부 안하면 더울 때 더운데서 일하고 추울때 추운데서 일한다.",
    author: "박명수",
  },
  { quote: "즐길 수 없으면 피하라", author: "박명수" },
  { quote: "참을 인 세번이면 호구", author: "박명수" },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const randomQuotes = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = `${randomQuotes.quote}`;
author.innerText = `-${randomQuotes.author}-`;
