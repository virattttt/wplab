function stepOne() {
  return new Promise(function(resolve) {
    setTimeout(function() {
      console.log("Step 1 completed");
      resolve("Data from step 1");
    }, 1000);
  });
}

function stepTwo(previousData) {
  return new Promise(function(resolve) {
    setTimeout(function() {
      console.log("Step 2 received:", previousData);
      resolve("Data from step 2");
    }, 1000);
  });
}

function stepThree(previousData) {
  return new Promise(function(resolve) {
    setTimeout(function() {
      console.log("Step 3 received:", previousData);
      resolve("Final result");
    }, 1000);
  });
}

stepOne()
  .then(function(result1) {
    return stepTwo(result1);
  })
  .then(function(result2) {
    return stepThree(result2);
  })
  .then(function(finalResult) {
    console.log("All steps done:", finalResult);
  })
  .catch(function(error) {
    console.error("Error:", error);
  });