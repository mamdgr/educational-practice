import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Comment {
  id: string;
  text: string;
}

export interface Post {
  id: string;
  text: string;
  comments: Comment[];
  commentsExpanded: boolean;
}

export interface PostsState {
  posts: Post[];
}

const initialState: PostsState = {
  posts: [
    {
      id: "seed-post-1",
      text: "Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.",
      comments: [
        { id: "seed-comment-1", text: "Первый комментарий о выше сказанном посте ..." },
        { id: "seed-comment-2", text: "Второй комментарий о выше сказанном посте ..." },
      ],
      commentsExpanded: false,
    },
  ],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost(state, action: PayloadAction<{ id: string; text: string }>) {
      const text = action.payload.text.trim();
      if (!text) return;
      state.posts.push({
        id: action.payload.id,
        text,
        comments: [],
        commentsExpanded: false,
      });
    },
    deletePost(state, action: PayloadAction<{ postId: string }>) {
      state.posts = state.posts.filter((post) => post.id !== action.payload.postId);
    },
    updatePost(
      state,
      action: PayloadAction<{ postId: string; text: string }>,
    ) {
      const text = action.payload.text.trim();
      if (!text) return;
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) post.text = text;
    },
    toggleComments(state, action: PayloadAction<{ postId: string }>) {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) post.commentsExpanded = !post.commentsExpanded;
    },
    addComment(
      state,
      action: PayloadAction<{ postId: string; commentId: string; text: string }>,
    ) {
      const text = action.payload.text.trim();
      if (!text) return;
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) post.comments.push({ id: action.payload.commentId, text });
    },
    deleteComment(
      state,
      action: PayloadAction<{ postId: string; commentId: string }>,
    ) {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        post.comments = post.comments.filter(
          (comment) => comment.id !== action.payload.commentId,
        );
      }
    },
  },
});

export const {
  addPost,
  deletePost,
  updatePost,
  toggleComments,
  addComment,
  deleteComment,
} = postsSlice.actions;

export default postsSlice.reducer;
