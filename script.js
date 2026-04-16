const apiUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];

async function fetchData() {
  let res = await fetch(apiUrl);
  let data = await res.json();
  cryptoData = data;
  displayData(data);
}

function displayData(data) {
  let container = document.getElementById("crypto-list");
  container.innerHTML = "";

  data.forEach(coin => {
    let row = document.createElement("div");
    row.className = "crypto-row";

    row.innerHTML = `
      <div class="coin">
        <img src="${coin.image}">
        <span>${coin.name}</span>
      </div>
      <div>${coin.symbol.toUpperCase()}</div>
      <div>${coin.current_price}</div>
      <div>${coin.total_volume}</div>
      <div class="${coin.price_change_percentage_24h >= 0 ? 'green' : 'red'}">
        ${coin.price_change_percentage_24h.toFixed(2)}%
      </div>
      <div>Mkr Cap: ${coin.market_cap}</div>
    `;

    container.appendChild(row);
  });
}

document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();

  let filtered = cryptoData.filter(coin =>
    coin.name.toLowerCase().includes(value) ||
    coin.symbol.toLowerCase().includes(value)
  );

  displayData(filtered);
});

function sortByMarketCap() {
  let sorted = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
  displayData(sorted);
}

function sortByChange() {
  let sorted = [...cryptoData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  displayData(sorted);
}

fetchData();