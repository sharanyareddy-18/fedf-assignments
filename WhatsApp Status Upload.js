function uploadImage(fileName) {
  return new Promise((resolve, reject) => {
    console.log("📤 Uploading image...");

    setTimeout(() => {
      const success = true; // change to false to test failure

      if (success) {
        resolve(`${fileName} uploaded successfully to WhatsApp Status!`);
      } else {
        reject("❌ Upload failed due to network error.");
      }
    }, 3000);
  });
}

// Promise handling
uploadImage("college_event.jpg")
  .then((msg) => {
    console.log(msg);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("🔄 Upload process completed.");
  });