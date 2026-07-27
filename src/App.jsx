import { useState } from "react";
import axios from "axios";

export default function App() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);

    try {
      const res = await axios.post(
        "https://lavishdabur-video-ranking.hf.space/rank",
        {
          query: query,
        },
      );
      setResult(res.data);
    } catch (err) {
      alert("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-200 text-gray-900 flex flex-col">
      {/* Header */}
      <div className="w-full px-6 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-semibold text-gray-700">Video Ranking</h1>
      </div>

      {/* Center Section */}
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        {/* Title */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">
          Video Ranking Engine
        </h2>

        {/* Search Box */}
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-md border flex items-center overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
          <input
            type="text"
            placeholder="Search videos..."
            className="flex-1 px-4 py-3 outline-none text-gray-700"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Results */}
        {result && result.success && (
          <div className="mt-10 w-full max-w-5xl space-y-8">
            {result.results.map((video, index) => {
              const thumbnail = `https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`;
              const videoUrl = `https://www.youtube.com/watch?v=${video.video_id}`;

              return (
                <div
                  key={index}
                  onClick={() => window.open(videoUrl, "_blank")}
                  className={`flex gap-6 bg-white p-6 rounded-xl border cursor-pointer hover:shadow-md transition ${
                    index === 0 ? "border-red-500 bg-red-50" : ""
                  }`}
                >
                  {/* Bigger Thumbnail */}
                  <img
                    src={thumbnail}
                    alt="thumbnail"
                    className="w-64 h-36 object-cover rounded-lg"
                  />

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 leading-snug">
                        {video.title}
                      </h3>

                      <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                        {video.description}
                      </p>
                    </div>

                    {/* Bottom Info */}
                    <div className="flex justify-between items-center mt-4 text-sm">
                      <span className="text-gray-500">Rank #{index + 1}</span>

                      <span className="text-green-600 font-medium">
                        Score: {video.score.toFixed(2)}
                      </span>
                    </div>

                    {/* Score Bar */}
                    <div className="mt-3 h-2 bg-gray-200 rounded">
                      <div
                        className="h-2 bg-red-500 rounded"
                        style={{ width: `${video.score * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
