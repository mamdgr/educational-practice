import { useState } from "react";
import { useAppSelector } from "./app/hooks";
import AddPostForm from "./features/posts/AddPostForm";
import PostCard from "./features/posts/PostCard";
import EditPostModal from "./features/posts/EditPostModal";
import type { Post } from "./features/posts/postsSlice";
import "./App.css";

export default function App() {
  const posts = useAppSelector((state) => state.posts.posts);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const editingPost = posts.find((post) => post.id === editingPostId) ?? null;

  return (
    <main className="page">
      <div className="column">
        <AddPostForm />
        {posts.length === 0 ? (
          <p className="empty-state">Постов пока нет. Добавьте первый пост выше.</p>
        ) : (
          posts.map((post: Post) => (
            <PostCard
              key={post.id}
              post={post}
              onEdit={(edited) => setEditingPostId(edited.id)}
            />
          ))
        )}
      </div>
      {editingPost && (
        <EditPostModal post={editingPost} onClose={() => setEditingPostId(null)} />
      )}
    </main>
  );
}
