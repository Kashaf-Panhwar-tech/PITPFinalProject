let newsDisplayed = 0;
const newsPerPage = 2;

async function loadData() {
  const res = await fetch("data.json");
  const data = await res.json();
  displayNews(data.news.slice(newsDisplayed, newsDisplayed + newsPerPage));
  newsDisplayed += newsPerPage;
  const upcoming = data.events.filter(e => e.type === "upcoming");
  const past = data.events.filter(e => e.type === "past");

  displayEvents(upcoming, "upcoming-events");
  displayEvents(past, "past-events");

  document.getElementById("loadMoreNews").addEventListener("click", () => {
    displayNews(data.news.slice(newsDisplayed, newsDisplayed + newsPerPage));
    newsDisplayed += newsPerPage;
    if (newsDisplayed >= data.news.length) {
      document.getElementById("loadMoreNews").style.display = "none";
    }
  });
}

function displayNews(newsList) {
  const container = document.getElementById("news-container");
  newsList.forEach(news => {
    container.innerHTML += `
      <div class="card">
        <img src="${news.image}" alt="${news.title}">
        <div class="card-content">
          <h4>${news.title}</h4>
          <p>${news.description}</p>
          <small>${news.date}</small>
        </div>
      </div>
    `;
  });
}

function displayEvents(events, containerId) {
  const container = document.getElementById(containerId);
  events.forEach(event => {
    container.innerHTML += `
      <div class="card">
        <img src="${event.image}" alt="${event.title}">
        <div class="card-content">
          <h4>${event.title}</h4>
          <p>${event.description}</p>
          <small>${event.date}</small>
        </div>
      </div>
    `;
  });
}

loadData();
