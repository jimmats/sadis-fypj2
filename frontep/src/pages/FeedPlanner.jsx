import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import mealPlanLogo from '../assets/images/healthymeal.png';


function FeedPlanner() {
  const fixedPrompt = "plan for me my diet today for breakfast lunch and supper(i want ugandan foods)";
  const [generatedText, setGeneratedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post("/generate-text", { input: fixedPrompt });
      setGeneratedText(response.data); // Assuming response.data is Markdown formatted
    } catch (error) {
      console.error("Error generating text:", error);
      setError("Error generating text. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white shadow-md rounded-md">
    <div className="bg-white-500 mb-2 rounded-2xl flex justify-center">
            
                <img className="rounded-2xl object-cover aspect-square" src={mealPlanLogo} />
                
       
        </div>
      <form onSubmit={handleSubmit}>
        <div className="mb-4" style={{ display: 'none' }}>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">
            Prompt
          </label>
          <div
            id="prompt"
            className="mt-1 block w-full bg-gray-100 rounded-md p-2 shadow-sm"
          >
            {fixedPrompt}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Generated Meal Plan</label>
          <div className="mt-1 bg-white border border-gray-300 rounded-md p-4 markdown-content">
            {loading ? (
              <p className="text-gray-500">Generating text...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <ReactMarkdown>{generatedText}</ReactMarkdown>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Meal Plan"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FeedPlanner;
