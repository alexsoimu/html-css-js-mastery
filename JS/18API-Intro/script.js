// https://jsonplaceholder.typicode.com/users
const container = document.querySelector(".container");
const ullAdress = "https://jsonplaceholder.typicode.com/users";

const getUser = async () => {
  try {
    const response = await fetch(ullAdress, {
      method: "GET",
    });
    console.log(response.ok);
    if (!response.ok) {
      console.log("Response on server: false");
    }
    await response.json().then((show) => app(show));
  } catch (error) {
    console.log("Error while getting data");
  }
};
getUser();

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
