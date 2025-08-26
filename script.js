const quoteText = document.getElementById('text');
const quoteAuthor = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');

// Function to fetch a new quote using JSONP
function fetchQuote() {
  const script = document.createElement('script');
  script.src = `https://api.forismatic.com/api/1.0/?method=getQuote&lang=en&format=jsonp&jsonp=handleQuote`;
  document.body.appendChild(script);
}

// Callback function for JSONP
function handleQuote(data) {
  const quote = data.quoteText;
  const author = data.quoteAuthor || 'Unknown';

  // Update the quote and author
  quoteText.textContent = `"${quote}"`;
  quoteAuthor.textContent = `- ${author}`;

  // Change background gradient
  document.body.style.background = getRandomGradient();
}

// Function to generate a random hex color
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Function to generate a random gradient
function getRandomGradient() {
  const c1 = getRandomColor();
  const c2 = getRandomColor();
  return `linear-gradient(135deg, ${c1}, ${c2})`;
}

// Event listener for the "New Quote" button
newQuoteBtn.addEventListener('click', fetchQuote);

// Fetch an initial quote on page load
fetchQuote();
