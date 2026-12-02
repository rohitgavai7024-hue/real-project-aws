
async function calculate(operation) {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const message = document.getElementById("message");
    const result = document.getElementById("result");

    message.textContent = "";

    if (
        document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === ""
    ) {
        message.textContent = "Please enter both numbers";
        return;
    }

    try {
        const response = await fetch("/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                num1,
                num2,
                operation
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        result.textContent = "Result: " + data.result;

    } catch (error) {
        message.textContent = error.message;
    }
}
