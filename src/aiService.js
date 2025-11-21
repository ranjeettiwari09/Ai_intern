const API_KEY = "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"; 

export const getRecommendations = async (userQuery, allProducts) => {
  const endpoint = "https://api.groq.com/openai/v1/chat/completions";

  console.log("Calling Groq AI with:", userQuery);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", 
        messages: [
          {
            role: "system",
            content: "You are a helpful shopping assistant. You must return ONLY a JSON array of product IDs based on the user's request. Do not add any explanation or text outside the array."
          },
          {
            role: "user",
            content: `
              Product Catalog: ${JSON.stringify(allProducts)}
              User Request: "${userQuery}"
              
              Return the IDs of products that match.
              Example Output: [1, 4]
            `
          }
        ],
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      console.error("Groq API Error:", err);
      alert("AI Error: " + (err.error?.message || "Check Console"));
      return [];
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    console.log("AI Raw Response:", content);
    const cleanContent = content.replace(/```json|```/g, '').trim();

    return JSON.parse(cleanContent);

  } catch (error) {
    console.error("AI Request Failed:", error);
    return [];
  }
};
