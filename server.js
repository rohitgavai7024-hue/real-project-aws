
const express = require("express");
const calculator = require("./calculator");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/health", (req, res) => {
    res.status(200).send("Calculator application is healthy");
});

app.post("/calculate", (req, res) => {
    const { num1, num2, operation } = req.body;

    if (
        typeof num1 !== "number" ||
        typeof num2 !== "number"
    ) {
        return res.status(400).json({
            error: "Please provide valid numbers"
        });
    }

    try {
        let result;

        switch (operation) {
            case "add":
                result = calculator.add(num1, num2);
                break;

            case "subtract":
                result = calculator.subtract(num1, num2);
                break;

            case "multiply":
                result = calculator.multiply(num1, num2);
                break;

            case "divide":
                result = calculator.divide(num1, num2);
                break;

            default:
                return res.status(400).json({
                    error: "Invalid operation"
                });
        }

        res.json({ result });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Calculator running on port ${PORT}`);
});
