    const API_KEY = "AIzaSyB2-kxpvIJq1WaUVppdvEFE0ZvyL3W_KoE";
    const model = "gemini-1.5-flash";

    document.getElementById('myForm').addEventListener('submit', async (event) => {
      event.preventDefault();

      const userInput = document.getElementById('input').value;
      const outputDiv = document.getElementById('output');
      outputDiv.textContent = "⏳ Loading...";

      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: userInput }] }]
            })
          }
        );

        const data = await response.json();
        if (data.candidates && data.candidates.length > 0) {
          outputDiv.textContent = data.candidates[0].content.parts[0].text;
        } else {
          outputDiv.textContent = "⚠️ No response from API.";
        }
      } catch (error) {
        outputDiv.textContent = "❌ Error: " + error.message;
      }
    });