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
          <div key={post.id} className="col-12 mb-3">
            <div className="card shadow-sm p-3 bg-secondary text-light border-0">
              <small className="text-warning">
                Опубликовано: {new Date(post.createdAt).toLocaleString()}
              </small>
              <h3 className="h5 mt-2 fw-bold">{post.title}</h3>
              <Link
                to={`/posts/${post.id}`}
                className="btn btn-outline-info btn-sm mt-2"
                style={{ width: "max-content" }}
              >
                Читать далее &gt;&gt;
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Posts;
