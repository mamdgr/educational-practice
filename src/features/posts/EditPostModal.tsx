import { useEffect, useState, type FormEvent } from "react";
import { useAppDispatch } from "../../app/hooks";
import { updatePost, type Post } from "./postsSlice";
import Button from "../../components/Button";

interface EditPostModalProps {
  post: Post;
  onClose: () => void;
}

export default function EditPostModal({ post, onClose }: EditPostModalProps) {
  const dispatch = useAppDispatch();
  const [text, setText] = useState(post.text);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(updatePost({ postId: post.id, text: trimmed }));
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Редактирование поста"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form className="modal-card" onSubmit={handleSubmit}>
        <textarea
          className="modal-textarea"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Текст поста"
          autoFocus
        />
        <div className="modal-actions">
          <Button type="submit">Подтвердить</Button>
          <Button variant="danger" onClick={onClose}>
            Закрыть
          </Button>
        </div>
      </form>
    </div>
  );
}
