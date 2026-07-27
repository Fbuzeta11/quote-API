const express = require('express');
const cors = require('cors');
const app = express();

const { quotes } = require('./data');
const { getRandomElement } = require('./utils');

app.use(cors());
app.use(express.static('public'));

app.get('/api/quotes/random', (req, res) => {
  const quote = getRandomElement(quotes);
  res.send({ quote });
});

app.get('/api/quotes', (req, res) => {
  const { person } = req.query;

  if (person) {
    const filteredQuotes = quotes.filter(quote => quote.person === person);
    return res.send({ quotes: filteredQuotes });
  }

  res.send({ quotes });
});

app.post('/api/quotes', (req, res) => {
  const { quote, person } = req.query;

  if (!quote || !person) {
    return res.status(400).send();
  }

  const newQuote = { quote, person };
  quotes.push(newQuote);
  res.send({ quote: newQuote });
});

// export app for use in main.js and for testing
module.exports = {
  app
};

