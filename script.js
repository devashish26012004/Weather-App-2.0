const key = "d67e4fadf711a825c3c5ff5b55258fb4";

let cityName = document.querySelector("#city");
let btn = document.querySelector("#btn");

btn.addEventListener("click", (e) => {
  e.preventDefault();
  let city = cityName.value;
  console.log(city);
  if (city != "") {
    getData(city, key);
  } else {
    alert("ENTER CITY NAME");
  }
});

cityName.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    btn.click();
  }
});

async function getData(city, key) {
  try {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;
    let res = await fetch(url);
    let data = await res.json();
    console.log(data);
    updateUI(data);
  } catch (err) {
    console.error(err);
  }
}

function updateUI(data) {
  if (data.cod == 200) {
    let cityUI = document.querySelector(".city");
    cityUI.innerText = data.name;
    let tempUI = document.querySelector(".temp");
    tempUI.innerHTML = `${Math.round(data.main.temp)}&deg;C`;
    document.querySelector("#city").value = "";
  } else {
    alert("CITY NOT FOUND");
  }
}

getData("Pune", key);
