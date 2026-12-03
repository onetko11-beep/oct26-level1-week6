
const activities = [
    "Rabbit, Run",
    "Dubliners",
    "The Gunslinger"
];

const initialLength = activities.length;
const firstActivity = activities[0];

console.log(`Initial length: ${initialLength}`);
console.log(`First activity: ${firstActivity}`);

const updatedLength = activities.push("The Shining");

console.log("After .push() -New length:", updatedLength);
console.log("First Activity Still (Index 0):", activities[0]);
console.log("Fourth Activity (Index 3):", activities[3]);
console.log("Full Activities Array:", activities);

const listElement = document.getElementById("item-list");
const statusElement = document.getElementById("status-message");

function renderTitles(items) {
    if (!listElement) {
        return;
    }
    listElement.innerHTML = '';

    for (const title of items) {
        const listItem = document.createElement("li");
        listItem.textContent = title;
        listElement.appendChild(listItem);
    }   

    if (statusElement) {
        statusElement.textContent = `Rendered ${items.length} titles.`;
    }   
    }

renderTitles(activities);
console.log("First render count:", listElement.children.length);

renderTitles(activities);
console.log("Repeated render count:", listElement.children.length);

const formElement = document.getElementById("book-form");
const titleInput = document.getElementById("book-title");

if (formElement && titleInput) {
  formElement.addEventListener("submit", (event) => {
    event.preventDefault();
    const newTitle = titleInput.value.trim();

    if (!newTitle) {
      return;
    }

    activities.push(newTitle);
    renderTitles(activities);
    titleInput.value = "";
    titleInput.focus();
  });
}