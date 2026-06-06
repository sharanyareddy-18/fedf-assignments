function sendMessage(isInternetAvailable) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isInternetAvailable) {
        resolve("✅ Message delivered successfully on WhatsApp!");
      } else {
        reject("❌ Message failed: No internet connection.");
      }
    }, 2000);
  });
}

// Test cases
sendMessage(true)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));

sendMessage(false)
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));