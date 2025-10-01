// Get necessary DOM elements
const form = document.getElementById("moodForm"); // Get the form element
const input = document.getElementById("moodInput"); // Get the input element
const board = document.getElementById("moodBoard"); // Get the mood board container

// List of Manet painting URLs and descriptions
const manetPaintings = [
  {
    url: "https://d3d00swyhr67nd.cloudfront.net/w800h800/collection/CIA/CIA/CIA_CIA_P_1934_SC_234-001.jpg",
    description: "A Bar at the Folies-Bergère (1882) - One of Manet's most famous works, depicting a barmaid in a Parisian nightclub. It reflects Manet's skill in capturing the contemporary life and social commentary.",
    mood: "A sophisticated, Parisian night out mood."
  },
  {
    url: "https://www.artsandcollections.com/wp-content/uploads/2018/08/Claude-Monet-Discovering-Impressionism.jpg",
    description: "Woman with a Parasol (1873) - Depicts Manet's wife and son in an outdoor setting, showing the fleeting moments of life through vibrant brushwork.",
    mood: "A breezy, outdoor summer feeling."
  },
  {
    url: "https://boisestate.pressbooks.pub/app/uploads/sites/45/2020/06/image5-4.png",
    description: "Impression, Sunrise (1872) - This work is credited with giving the name to the Impressionist movement. It captures the port of Le Havre with its hazy, early-morning light.",
    mood: "A serene, foggy morning mood."
  }
];

// List of Manet quotes
const manetQuotes = [
  "I paint what I see and not what others like to see.",
  "There are no lines in nature, only areas of colour, one against another.",
  "Every new painting is like throwing myself into the water without knowing how to swim.",
  "It is not enough to know your craft - you have to have feeling. Science is all very well, but for us imagination is worth far more."
];

// Function to create a mood item (image with description or quote)
function addMoodItem(content, isQuote = false) {
  const moodItem = document.createElement("div"); // Creates a new mood item div
  moodItem.classList.add("moodItem"); // Adds the "moodItem" class for styling

  if (isQuote) {
    const quoteElement = document.createElement("p");
    quoteElement.textContent = `"${content}"`;// Adds the quote text
    moodItem.appendChild(quoteElement); // Adds the quote to the mood item
  } else {
    const imgElement = document.createElement("img"); // Creates an image element
    imgElement.src = content.url; // Sets the image URL
    imgElement.alt = "Manet Painting"; // Adds an alt attribute for the image

    const descriptionElement = document.createElement("p");
    descriptionElement.textContent = content.description;

    const moodElement = document.createElement("p"); 
    moodElement.textContent = content.mood; // Adds the mood text
    moodElement.style.fontStyle = "italic"; // Italicizes the mood text
    moodElement.style.fontWeight = "bold"; // Makes the mood text bold

    moodItem.appendChild(imgElement); // Appends the image
    moodItem.appendChild(descriptionElement); // Appends the description
    moodItem.appendChild(moodElement); // Appends the mood
  }

  const removeBtn = document.createElement("span"); // Creates a remove button
  removeBtn.classList.add("remove"); // Adds the "remove" class for styling
  removeBtn.textContent = "×"; // Sets the button's content to "×"

  removeBtn.addEventListener("click", () => moodItem.remove()); // Removes the mood item on click

  moodItem.appendChild(removeBtn); // Removes the mood item on click
  board.appendChild(moodItem); // Appends the mood item to the mood board
}

// Handle form submit
form.addEventListener("submit", (event) => {
  event.preventDefault();  // Prevents the default form submission
  const value = input.value.trim().toLowerCase();  // Gets the trimmed, lowercased input value

  // If the input contains "painting", show the Manet paintings
  if (value.includes("painting")) {
    manetPaintings.forEach(painting => {
      addMoodItem(painting); // Adds each painting to the mood board
    });
    input.value = ""; // Clear input after submission
  }
  // If the input contains "quotes", show the Manet quotes
  else if (value.includes("quotes")) {
    manetQuotes.forEach(quote => {
      addMoodItem(quote, true); // Adds each quote to the mood board
    });
    input.value = ""; // Clear input after submission
  } else {
    alert("Please type 'painting' to add Manet artworks or 'quotes' to add Manet quotes, or spacebar for emojis.");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    const emojis = ["🎨", "🖌️", "🖼️", "👨‍🎨", "🖋️", "🌈", "🖍️"];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)]; // Randomly selects an emoji

    // Add the emoji as a new mood item to the board
    addMoodItem(randomEmoji, true);

    // Prevent the default action (scrolling) when spacebar is pressed
    event.preventDefault(); // Prevents the default spacebar action (scrolling)
  }
});





