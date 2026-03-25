function step1() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Step 1: Downloading data...");
            resolve("Data downloaded");
        }, 1000);
    });
}

function step2(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Step 2: Processing data...");
            resolve(message + " → Processed");
        }, 1000);
    });
}

function step3(message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Step 3: Saving data...");
            resolve(message + " → Saved");
        }, 1000);
    });
}

step1()
    .then(result1 => {
        return step2(result1);
    })
    .then(result2 => {
        return step3(result2);
    })
    .then(finalResult => {
        console.log("Done:", finalResult);
    })
    .catch(error => {
        console.error("Error:", error);
    });

