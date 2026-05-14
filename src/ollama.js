/**
 * Send a prompt to Ollama API and get a response
 * @param {string} url - Ollama API base URL (e.g., http://localhost:11434)
 * @param {string} model - Model name to use (e.g., llama3.2:3b)
 * @param {string} prompt - The prompt text to send to the model
 * @returns {Promise<string>} The model's response text
 * @throws {Error} If API call fails or model is not available
 */
export async function ask(url, model, prompt) {
  try {
    const response = await fetch(`${url}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, prompt, stream: false })
    });
    
    if (!response.ok) {
      const errorBody = await response.text();
      const message = response.status === 404 
        ? `Model '${model}' not found. Available models: pull from Ollama`
        : `Ollama API error (${response.status}): ${errorBody}`;
      throw new Error(message);
    }
    
    const data = await response.json();
    return data.response;
  } catch (error) {
    if (error.message.includes('fetch')) {
      throw new Error(`Cannot connect to Ollama at ${url}. Is it running?`);
    }
    throw error;
  }
}