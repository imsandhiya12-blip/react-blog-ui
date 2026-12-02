function BlogCard({ post }) {
  return (
    <div className="blog-card">
      <img src={post.image} alt={post.title} />
      <h2>{post.title}</h2>
      <p>{post.description}</p>
      <small>{post.category}</small>
    </div>
  );
}

export default BlogCard;