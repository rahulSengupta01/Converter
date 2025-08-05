const currencies = ["USD", "EUR", "INR", "GBP", "JPY"];

const exchangeRates = {
  USD: 1,
  EUR: 0.85,
  INR: 75,
  GBP: 0.75,
  JPY: 110
};

function populateDropdown(id) {
  const select = document.getElementById(id);
  select.innerHTML = "";
  currencies.forEach(currency => {
    const option = document.createElement("option");
    option.value = currency;
    option.textContent = currency;
    select.appendChild(option);
  });
}

function updateDropdowns() {
  const inputVal = document.getElementById("inputCurrency").value;
  const outputSelect = document.getElementById("outputCurrency");

  Array.from(outputSelect.options).forEach(option => {
    option.disabled = option.value === inputVal;
  });
}

function init() {
  populateDropdown("inputCurrency");
  populateDropdown("outputCurrency");

  document.getElementById("inputCurrency").addEventListener("change", updateDropdowns);
  updateDropdowns(); // Initial call to disable matching option
}

function convert() {
  const from = document.getElementById("inputCurrency").value;
  const to = document.getElementById("outputCurrency").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (isNaN(amount)) {
    document.getElementById("result").textContent = "Please enter a valid amount.";
    return;
  }

  const usdAmount = amount / exchangeRates[from];
  const converted = usdAmount * exchangeRates[to];

  document.getElementById("result").textContent = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}

window.onload = init;
