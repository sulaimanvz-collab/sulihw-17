import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosApi from "../../api/axios-api";

const PostForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchPostData = async () => {
        try {
          const response = await axiosApi.get(`/posts/${id}.json`);
          if (response.data) {
            setTitle(response.data.title);
            setContent(response.data.content);
            setCreatedAt(response.data.createdAt);
          }
        } catch (e) {
          console.error("Ошибка при получении данных поста:", e);
        }
      };
      fetchPostData();
    }
  }, [id]);

  const onFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return alert("Заполните все поля!");

    setLoading(true);
    try {
      if (id) {
        await axiosApi.put(`/posts/${id}.json`, {
          title,
          content,
          createdAt,
        });
        navigate(`/posts/${id}`);
      } else {
        await axiosApi.post("/posts.json", {
          title,
          content,
          createdAt: new Date().toISOString(),
        });
        navigate("/");
      }
    } catch (e) {
      console.error("Ошибка при отправке формы:", e);
    } finally {
      setLoading(false);
    }
  };

return (
  <div
    className="card p-4 shadow bg-secondary text-light"
    style={{ maxWidth: "600px", margin: "20px auto" }}
  >
    <h4 className="mb-3">
      {id ? "Редактировать пост" : "Добавить новый пост"}
    </h4>
    <form onSubmit={onFormSubmit}>
      <div className="mb-3">
        <label className="form-label">Заголовок</label>
        <input
          type="text"
          className="form-control bg-dark text-light border-secondary"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Текст</label>
        <textarea
          className="form-control bg-dark text-light border-secondary"
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="btn btn-info w-100 fw-bold"
        disabled={loading}
      >
        {loading ? "Сохранение..." : "Сохранить"}
      </button>
    </form>
  </div>
);
};

export default PostForm;
