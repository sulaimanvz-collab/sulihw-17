import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosApi from "../api/axios-api";

const Posts = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axiosApi.get("/posts.json");

        if (response.data) {
          const fetchedPosts = Object.entries(response.data).map(
            ([id, post]: any) => ({
              id,
              ...post,
            }),
          );

          setPosts(fetchedPosts.reverse());
        }
      } catch (e) {
        console.error("Ошибка при получении постов:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <h2 className="text-center mt-4">Loading posts...</h2>;

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <h1 className="mb-4">Posts</h1>
      {posts.length === 0 ? (
        <p>No posts yet. Go to 'Add' to create one!</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="card mb-3 p-3 shadow-sm">
            <small className="text-muted">
              Created on: {new Date(post.createdAt).toLocaleString()}
            </small>
            <h3 className="mt-1">{post.title}</h3>
            <Link
              to={`/posts/${post.id}`}
              className="btn btn-link p-0 text-start mt-2"
            >
              Read more &gt;&gt;
            </Link>
          </div>
        ))
      )}
    </div>
  );
};

export default Posts;
