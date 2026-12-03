// https://jsonplaceholder.typicode.com/users
const container = document.querySelector(".container");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((show) => app(show));

function app(show) {
  show.forEach((element) => {
    console.log(element);
    container.innerHTML += `
    <div>
    <p>${element.name}</p>
    <a href=${element.website}>${element.website}</a>
    </div>
    `;
  });
}
