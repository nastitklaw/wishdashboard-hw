const user = {
  name: "nastia",
  surname: "kresanova",
  userPhoto: "my-photo.jpg",
  qrQode: "qr-code.svg",
  dreams: [
    { src: "720x720-i5er.jpeg", alt: "get a car (BMW)" },
    { src: "5C5A7333_2048x.jpg", alt: "learn how to skateboard" },
    { src: "3134843_web1_240326-U-of-W-0041.webp", alt: "get into a university" },
  ],
};

// arr це середня місячна платня по рокам
const arr = [
  200,
  400,
  650,
  900,
  1000,
  1250,
  1400,
  1800,
  2000,
  2700,
  3000,
  3300,
];

const necessaryExpenses = 800;

const todo = [
  { month: "Червень", skill: "JavaScript" },
  { month: "Липень", skill: "Java" },
  { month: "Серпень", skill: "Python" },
  { month: "Вересень", skill: "Самостійність" },
  { month: "Жовтень", skill: "Гнучкість" },
  { month: "Листопад", skill: "Емоційний інтелект" },
  { month: "Грудень", skill: "Креативність" },
  { month: "Січень", skill: "Лідерство" },
  { month: "Лютий", skill: "Нетворкінг" },
  { month: "Березень", skill: "Особистий бренд" },
  { month: "Квітень", skill: "Управління фінансами" },
  { month: "Травень", skill: "Публічні виступи" },
];

export { user, arr, necessaryExpenses, todo };
