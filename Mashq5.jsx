import { useState, useEffect } from "react";

export default function Mashq5() {
  const [postId, setPostId] = useState(1);
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [postId]); 

  return (
    <div>
      <h2>Mashq 5 — Post qidirish</h2>

      <button onClick={() => setPostId((id) => Math.max(1, id - 1))}>⬅ Oldingi</button>
      <span style={{ margin: "0 12px" }}>Post #{postId}</span>
      <button onClick={() => setPostId((id) => Math.min(100, id + 1))}>Keyingi ➡</button>

      <input
        type="number"
        min={1}
        max={100}
        value={postId}
        onChange={(e) => setPostId(Number(e.target.value))}
        style={{ display: "block", margin: "10px 0" }}
      />

      {isLoading && <p>Yuklanmoqda...</p>}
      {error && <p>Xato: {error}</p>}
      {post && !isLoading && (
        <div style={{ border: "1px solid #ccc", padding: 12 }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}
