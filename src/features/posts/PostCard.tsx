import { useAppDispatch } from "../../app/hooks";
import { deletePost, toggleComments, type Post } from "./postsSlice";
import CommentsSection from "./CommentsSection";
import Button from "../../components/Button";

interface PostCardProps {
  post: Post;
  onEdit: (post: Post) => void;
}

export default function PostCard({ post, onEdit }: PostCardProps) {
  const dispatch = useAppDispatch();

  return (
    <>
      <article className="card post-card">
        <p className="post-text">{post.text}</p>
        <hr className="divider" />
        <div className="post-footer">
          <Button onClick={() => dispatch(toggleComments({ postId: post.id }))}>
            Комментарии
          </Button>
          <span className="comments-count">
            Количество комментарий - {post.comments.length}
          </span>
          <span className="footer-actions">
            <Button onClick={() => onEdit(post)}>Изменить</Button>
            <Button
              variant="danger"
              onClick={() => dispatch(deletePost({ postId: post.id }))}
            >
              Удалить
            </Button>
          </span>
        </div>
      </article>
      {post.commentsExpanded && <CommentsSection post={post} />}
    </>
  );
}
