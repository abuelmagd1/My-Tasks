const tipForm = document.getElementById("tipForm");
const billInput = document.getElementById("billAmount");
const errorMessage = document.getElementById("errorMessage");
const tipDisplay = document.getElementById("tipAmount");
const totalDisplay = document.getElementById("totalBill");

const tipRate = 0.15;

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(amount);
}

function showError(message) {
    errorMessage.textContent = message;
    tipDisplay.textContent = "$0.00";
    totalDisplay.textContent = "$0.00";
}

tipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const billAmount = Number(billInput.value);

    if (billInput.value.trim() === "") {
        showError("Please enter the bill amount.");
        return;
    }

    if (!Number.isFinite(billAmount) || billAmount < 0) {
        showError("Please enter a valid non-negative number.");
        return;
    }

    const tipAmount = billAmount * tipRate;
    const totalBill = billAmount + tipAmount;

    errorMessage.textContent = "";
    tipDisplay.textContent = formatCurrency(tipAmount);
    totalDisplay.textContent = formatCurrency(totalBill);
});

billInput.addEventListener("input", function () {
    if (errorMessage.textContent !== "") {
        errorMessage.textContent = "";
    }
});
