function addTransaction() {
  const title = document.getElementById("title").value.trim();
  const amount = Number(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  if (title === "" || amount <= 0) {
    alert("Please enter valid details");
    return;
  }

  let income = Number(
    document.getElementById("income").textContent.replace("₹", "")
  );

  let expenses = Number(
    document.getElementById("expenses").textContent.replace("₹", "")
  );

  if (type === "income") {
    income += amount;
  } else {
    expenses += amount;
  }

  document.getElementById("income").textContent = "₹" + income;
  document.getElementById("expenses").textContent = "₹" + expenses;
  document.getElementById("balance").textContent =
    "₹" + (income - expenses);

  const li = document.createElement("li");
  li.textContent = title + " - ₹" + amount + " (" + type + ")";
  document.getElementById("history").appendChild(li);

  document.getElementById("insight").textContent =
    expenses > income
      ? "Warning! Expenses exceed income."
      : "Good! Your spending is within your income.";

  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
}