const workshops = [
  {
    title: "Beginner Painting",
    topic: "Painting",
    location: "Blue Harbor Studio",
    instructor: "Mira Willow"
  },
  {
    title: "Clay Sculpting",
    topic: "Pottery",
    location: "Riverfront Arts Room",
    instructor: "Rowan Finch"
  },
  {
    title: "Digital Photography",
    topic: "Photography",
    location: "Sunset Learning Center",
    instructor: "Theo Lantern"
  }
];

const searchInput = document.querySelector("#search-input");
const results = document.querySelector("#search-results");
const searchForm = document.querySelector("#search-form");
const searchStatus = document.querySelector("#search-status");
const showAllButton = document.querySelector("#show-all-button");

function renderWorkshops(workshopList) {
  results.replaceChildren();

  for (const workshop of workshopList) {
    const card = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = workshop.title;

    const details = document.createElement("p");
    details.textContent =
      workshop.topic + " · " +
      workshop.location + " · Instructor: " +
      workshop.instructor;

    card.append(title, details);
    results.append(card);
  }

  searchStatus.textContent =
    "Showing " + workshopList.length + " of " + workshops.length + " workshops.";
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const searchText = searchInput.value.trim().toLowerCase();

  if (searchText === "") {
    renderWorkshops(workshops);
    return;
  }

  const matches = workshops.filter(function (workshop) {
    const searchableText =
      workshop.title + " " +
      workshop.topic + " " +
      workshop.location + " " +
      workshop.instructor;

    return searchableText.toLowerCase().includes(searchText);
  });

  renderWorkshops(matches);

  if (matches.length === 0) {
    searchStatus.textContent = "No workshops found for \"" + searchInput.value.trim() + "\".";
  }
});

showAllButton.addEventListener("click", function () {
  searchInput.value = "";
  renderWorkshops(workshops);
});

renderWorkshops(workshops);