// Day 27 TODO: create three fictional activity titles in an array.
const activities = [
    "Rabbit, Run",
    "Dubliners","
    "The Gunslinger"
]

// TODO: read/observe length and the first item; push a fourth title once.
const initialLength = activities.length;
const firstActivity = activities[0];

console.log(`Initial length: ${initialLength}`);
console.log(`First activity: ${firstActivity}`);

const updatedLength = activities.push("The Shining");

console.log("After .push() -New length:", updatedLength);
console.log("First Activity Still (Index 0):", activities[0]);
console.log("Fourth Actiivity (Index 3):", activities[3]);
console.log("Full Activities Array:", activities);

const statusParagraph = document.getElementById("status-message");
if (statusParagraph) {
    statusParagraph.textContent = 
    `Initial length: ${initialLength}, ` +
     `First activity: ${firstActivity}, New length after push: ${updatedLength}, ` +
    `Fourth activity: ${activities[3]}`;
}
// TODO: select the list and status elements.
// TODO: define renderTitles(items), clearing before a for...of loop.
// TODO: create each list item, set textContent, append it, and update the count.
// TODO: render and check a repeated render. No completed answer is supplied.
