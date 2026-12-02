import { useState } from "react";
import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(posts.map(post => post.category))];

  // const filteredPosts = posts.filter(post =>
  //   post.title.toLowerCase().includes(search.toLowerCase()) &&
  //   (category === "All" || post.category === category)
  // );

  const filteredPosts = posts.filter(post => {
  const searchText = search.toLowerCase();

  const matchesSearch =
    post.title.toLowerCase().includes(searchText) ||
    post.description.toLowerCase().includes(searchText) ||
    post.category.toLowerCase().includes(searchText);

  const matchesCategory =
    category === "All" || post.category === category;

  return matchesSearch && matchesCategory;
});

  return (
    <div>
      <Header />

      <div className="controls">
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="blog-container">
        {filteredPosts.map(post => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default App;