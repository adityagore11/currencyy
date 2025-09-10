function convertCurrency() {
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const amount = document.getElementById("amount").value;
  const result = document.getElementById("result");

  if (!amount) {
    result.innerText = "Please enter an amount.";
    return;
  }

  // Simulate conversion
  let rate = 82.91; // Example: USD to INR
  let converted = (amount * rate).toFixed(2);
  result.innerText = `${amount} ${from} = ${converted} ${to}`;
}
