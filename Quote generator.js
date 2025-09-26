const result = document.getElementById('quote');

const quotes = [
    "The only limit to our realization of tomorrow is our doubts of today.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "In the end, we will remember not the words of our enemies, but the silence of our friends.",
    "The best way to predict the future is to create it.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "You miss 100% of the shots you don't take.",
    "Life is 10% what happens to us and 90% how we react to it.",
    "The only way to do great work is to love what you do.",
    "Your time is limited, so don't waste it living someone else's life.",
    "The purpose of our lives is to be happy."
];

function QuoteBtn() {
    const randomQuote = getRandomQuote();
    result.innerHTML = randomQuote;
};

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
};

function Reset() {
    result.innerHTML = '';
}
