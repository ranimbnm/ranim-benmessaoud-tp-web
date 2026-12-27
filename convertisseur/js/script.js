
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");
const result = document.querySelector(".result h3");

const units = {
    length: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        mile: 1609.344
    },
    mass: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        tonne: 1000,
        lb: 0.45359237
    },
    temperature: {
        Celsius: "C",
        Fahrenheit: "F",
        Kelvin: "K"
    }
};

function updateUnits() {
    const selectedCategory = category.value;
    const availableUnits = Object.keys(units[selectedCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    availableUnits.forEach((unit, index) => {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });

    toUnit.selectedIndex = 1;
    result.textContent = "0";
}

function convertTemperature(value, from, to) {
    let celsius;

    if (from === "Celsius") {
        celsius = value;
    } else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (to === "Celsius") {
        return celsius;
    }

    if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius + 273.15;
}

function convert() {
    const value = amount.value.trim();
    const number = Number(value);

    if (value === "" || !Number.isFinite(number)) {
        result.textContent = "Valeur invalide";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    let convertedValue;

    if (category.value === "temperature") {
        convertedValue = convertTemperature(number, from, to);
    } else {
        convertedValue = number * units[category.value][from] / units[category.value][to];
    }

    result.textContent = `${Number(convertedValue.toFixed(4))} ${to}`;
}

category.addEventListener("change", updateUnits);

convertBtn.addEventListener("click", convert);

swapBtn.addEventListener("click", () => {
    const previousFrom = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = previousFrom;
    convert();
});

amount.addEventListener("input", convert);

fromUnit.addEventListener("change", convert);
toUnit.addEventListener("change", convert);

updateUnits();
