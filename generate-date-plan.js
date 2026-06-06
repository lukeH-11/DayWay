exports.handler = async (event) => {
  // Only accept POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  try {
    const { location, company, mood, food, distance, budget } = JSON.parse(event.body);

    // Get weather first
    const weatherResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.CLAUDE_API_KEY
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: `Search for current weather in ${location}. Tell me if it's good for outdoor activities or if we should plan indoor alternatives. Keep it brief - just weather conditions and recommendation.`
          }
        ],
        tools: [
          {
            type: "web_search_20250305",
            name: "web_search"
          }
        ]
      })
    });

    const weatherData = await weatherResponse.json();
    const weatherInfo = weatherData.content
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("\n");

    // Generate date plan with weather consideration
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.CLAUDE_API_KEY
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [
          {
            role: "user",
            content: `I need help planning a date in ${location}. Here are my preferences:
- Company: ${company}
- Mood: ${mood}
- Food preference: ${food}
- Willing to travel: ${distance} miles
- Budget per person: $${budget}

Current weather: ${weatherInfo}

Please search for real places and create a complete date itinerary with 2-3 activities/spots. Adjust recommendations based on the weather (suggest indoor alternatives if weather is bad). For each place, provide:
1. The exact name and address
2. What makes it perfect for this date
3. Approximate cost
4. Any special tips
5. The place's coordinates (latitude and longitude) if you can find them

Make it personal and exciting! Format each location clearly so I can parse it.`
          }
        ],
        tools: [
          {
            type: "web_search_20250305",
            name: "web_search"
          }
        ]
      })
    });

    const data = await response.json();
    
    // Extract all text responses
    const textContent = data.content
      .filter(item => item.type === "text")
      .map(item => item.text)
      .join("\n\n");

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        plan: textContent,
        weather: weatherInfo
      })
    };

  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    };
  }
};
