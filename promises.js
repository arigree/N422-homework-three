function fetchQuotes() {
  return new Promise((resolve, reject) => {
    fetch("https://motivational-spark-api.vercel.app/api/quotes/random/10")
      .then((response) => {
        if (!response.ok) {
          reject(new Error("Failed to fetch data"));
        }
        return response.json();
      })
      .then((data) => resolve(data))
      .catch(() => reject(new Error("Failed to fetch data")));
  });
}

async function displayQuotes() {
  const quotesContainer = document.getElementById("quotes");
  const errorContainer = document.getElementById("error");
  try {
    const data = await fetchQuotes();
    quotesContainer.innerHTML = "";
    errorContainer.textContent = "";
    data.forEach((quoteObj) => {
      const div = document.createElement("div");
      div.classList.add("quote");
      div.innerHTML = `
            "${quoteObj.quote}"
            <span>- ${quoteObj.author}</span>`;
      quotesContainer.appendChild(div);
    });
  } catch (error) {
    console.error(error.message);
    errorContainer.textContent = error.message;
  }
}

displayQuotes();
