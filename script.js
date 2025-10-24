// Example: Load random ad or track views

const ads = [
  {
    image: "https://via.placeholder.com/728x90?text=Tech+Gadgets+Ad",
    link: "https://www.amazon.in/s?k=tech+gadgets",
  },
  {
    image: "https://via.placeholder.com/728x90?text=Online+Courses+Ad",
    link: "https://www.udemy.com/",
  },
  {
    image: "https://via.placeholder.com/728x90?text=Travel+Deals+Ad",
    link: "https://www.booking.com/",
  },
];

const adContainer = document.querySelector(".custom-ad");
const randomAd = ads[Math.floor(Math.random() * ads.length)];

adContainer.innerHTML = `
  <a href="${randomAd.link}" target="_blank">
    <img src="${randomAd.image}" alt="Ad" />
  </a>
`;
