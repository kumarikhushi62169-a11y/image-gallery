import axios from "axios";
import { useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";

const API_KEY = "jLTEx0toLAlQTW6vcjuFD518ufJsR0nZxGrOyKFEI3lUK5PPL8JcUAMq";

const option = {
  headers: {
    authorization: API_KEY,
  },
};
const App = () => {
  const [imageData, setImageData] = useState([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("nature");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      let { data } = await axios.get(
        `https://api.pexels.com/v1/search?query=${query}&page=${page}&per_page=12`,
        option
      );
      console.log(data);
      setImageData((prev) => [...prev, ...data.photos]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const searchBar = (e) => {
    e.preventDefault();
    const val = e.target[0].value.trim();
    setImageData([]);
    setQuery(val);
  };

  const loadMoreImage = () => {
    setPage(page + 1);
    console.log(page);
  };
  useEffect(() => {
    fetchData();
  }, [page, query]);

  return (
    <div className="min-h-screen bg-gray-200 py-8">
      <h1 className="text-4xl text-indigo-600 text-center font-bold">
        📸Image Gallery - Nature
      </h1>
      <form className="text-center mt-12 mb-8" onSubmit={searchBar}>
        <input
          placeholder="Image search here"
          className="p-3 bg-white rounded-l-xl w-[350px]"
        />

        <button
          type="submit"
          className=" bg-indigo-600 p-3 px-8 rounded-r-xl hover:scale-105 transition-transform duration-300 text-white font-bold"
        >
          Search
        </button>
      </form>

      <div className="w-full flex justify-center">
        {loading && (
          <i className="ri-loader-line inline-block text-8xl text-indigo-500 animate-spin"></i>
        )}
      </div>

      <div className="grid grid-cols-4 gap-12  px-8">
        {imageData.map((item, index) => (
          <div key={index} className="p-2 rounded-xl bg-white">
            <img
              src={item.src?.medium}
              alt=""
              className="rounded-xl h-[180px] w-full object-cover hover:scale-105 transition-transform duration-300"
            />
            <a href={item.url} download={item.url} target="_blank">
              <i className="ri-download-cloud-line mr-1"></i> Download
            </a>
          </div>
        ))}
      </div>

      <div className="w-full text-center mt-8">
        <button
          onClick={loadMoreImage}
          className="py-2 px-16 bg-rose-500 rounded-xl text-white cursor-pointer"
        >
          Load More
        </button>
      </div>
    </div>
  );
};

export default App;
