import { useState, type FormEvent } from "react";
import { useAppDispatch } from "../../app/hooks";
import {
  addComment,
  deleteComment,
  toggleComments,
  type Post,
} from "./postsSlice";
import Button from "../../components/Button";

export default function CommentsSection({ post }: { post: Post }) {
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(
      addComment({
        postId: post.id,
        commentId: crypto.randomUUID(),
        text: trimmed,
      }),
    );
    setText("");
  };

  return (
    <section className="card comments-card" aria-label="Комментарии к посту">
      <p className="post-text">{post.text}</p>
      <hr className="divider" />
      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          className="pill-input comment-new-input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Новый комментарий ..."
          aria-label="Новый комментарий"
        />
        <Button type="submit">Добавить</Button>
      </form>
      {post.comments.map((comment) => (
        <div className="comment-row" key={comment.id}>
          <span className="comment-text">{comment.text}</span>
          <Button
            variant="danger"
            onClick={() =>
              dispatch(deleteComment({ postId: post.id, commentId: comment.id }))
            }
          >
            Удалить
          </Button>
        </div>
      ))}
      <Button
        className="btn-hide-comments"
        onClick={() => dispatch(toggleComments({ postId: post.id }))}
      >
        Спрятать
      </Button>
    </section>
  );
}
