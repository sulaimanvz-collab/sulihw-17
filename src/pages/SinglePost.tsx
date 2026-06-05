import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axiosApi from "../api/axios-api";

const SinglePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await axiosApi.get(`/posts/${id}.json`);
        setPost(response.data);
      } catch (e) {
        console.error("Ошибка:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const deletePost = async () => {
    const confirmDelete = window.confirm("Вы точно хотите удалить этот пост?");

    if (confirmDelete) {
      try {
        await axiosApi.delete(`/posts/${id}.json`);
        navigate("/");
      } catch (e) {
        console.error("Ошибка при удалении:", e);
      }
    }
  };

  if (loading) return <h2>Загрузка...</h2>;
  if (!post) return <h2>Пост не найден!</h2>;

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <div className="card p-4 shadow-sm">
        <h1>{post.title}</h1>
        <p className="text-muted">
          Дата: {new Date(post.createdAt).toLocaleString()}
        </p>
        <hr />
        <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
        <hr />

        <div className="d-flex border-top pt-3">
          <button onClick={deletePost} className="btn btn-danger me-3">
            Удалить
          </button>
          <Link to={`/posts/${id}/edit`} className="btn btn-warning">
            Редактировать
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SinglePost;
