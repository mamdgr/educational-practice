import { useState, type FormEvent } from "react";
import { useAppDispatch } from "../../app/hooks";
import { addPost } from "./postsSlice";
import Button from "../../components/Button";

export default function AddPostForm() {
  const dispatch = useAppDispatch();
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(addPost({ id: crypto.randomUUID(), text: trimmed }));
    setText("");
  };

  return (
    <form className="card add-post-form" onSubmit={handleSubmit}>
      <input
        className="pill-input add-post-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новый пост ..."
        aria-label="Новый пост"
      />
      <Button type="submit" className="btn-add">
        Добавить
      </Button>
    </form>
  );
}
