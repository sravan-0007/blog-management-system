import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";

function Posts() {
    // ================= POSTS =================

    const [posts, setPosts] = useState([]);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");

    // ================= COMMENTS =================

    const [comments, setComments] = useState([]);

    const [commentInputs, setCommentInputs] = useState({});

    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editCommentText, setEditCommentText] = useState("");

    // ================= LOADING STATE =================
    const [loading, setLoading] = useState(false);

    // ================= SEARCH STATE =================
    const [searchQuery, setSearchQuery] = useState("");

    const loggedInUser = localStorage.getItem("username");
    const isAdmin = localStorage.getItem("isAdmin") === "true";

    const filteredPosts = posts.filter((post) => {
        const query = searchQuery.toLowerCase().trim();
        return (
            (post.title || "").toLowerCase().includes(query) ||
            (post.content || "").toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        const loadInitialData = async () => {
            setLoading(true);
            try {
                await Promise.all([getPostsInternal(), getCommentsInternal()]);
            } catch (err) {
                console.error("Initial load failed", err);
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    // Internal fetch functions that do not toggle loading state individually
    const getPostsInternal = async () => {
        const res = await api.get("posts/");
        setPosts(res.data);
    };

    const getCommentsInternal = async () => {
        const res = await api.get("comments/");
        setComments(res.data);
    };

    // ================= GET POSTS =================

    const getPosts = async () => {
        setLoading(true);
        try {
            await getPostsInternal();
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    // ================= GET COMMENTS =================

    const getComments = async () => {
        setLoading(true);
        try {
            await getCommentsInternal();
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    // ================= CREATE POST =================

    const createPost = async () => {
        setLoading(true);
        try {
            await api.post(
                "posts/",
                {
                    title,
                    content,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "access"
                        )}`,
                    },
                }
            );

            toast.success("Post Created Successfully!");

            setTitle("");
            setContent("");

            await getPostsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to create post. Please check the fields.");
        } finally {
            setLoading(false);
        }
    };

    // ================= UPDATE POST =================

    const updatePost = async () => {
        setLoading(true);
        try {
            await api.put(
                `posts/${editingId}/`,
                {
                    title: editTitle,
                    content: editContent,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "access"
                        )}`,
                    },
                }
            );

            toast.success("Post Updated Successfully!");

            setEditingId(null);
            setEditTitle("");
            setEditContent("");

            await getPostsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to update post. Make sure you are the author.");
        } finally {
            setLoading(false);
        }
    };

    // ================= DELETE POST =================

    const deletePost = async (id) => {
        setLoading(true);
        try {
            await api.delete(`posts/${id}/`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "access"
                    )}`,
                },
            });

            toast.success("Post Deleted Successfully!");

            await getPostsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to delete post.");
        } finally {
            setLoading(false);
        }
    };

    // ================= CREATE COMMENT =================

    const createComment = async (postId) => {
        if (!(commentInputs[postId] || "").trim()) {
            toast.error("Please enter a comment.");
            return;
        }

        setLoading(true);
        try {
            await api.post(
                "comments/",
                {
                    post: postId,
                    text: commentInputs[postId],
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "access"
                        )}`,
                    },
                }
            );

            toast.success("Comment Added!");

            setCommentInputs({
                ...commentInputs,
                [postId]: "",
            });

            await getCommentsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to add comment.");
        } finally {
            setLoading(false);
        }
    };

    // ================= UPDATE COMMENT =================

    const updateComment = async (commentId, postId) => {
        setLoading(true);
        try {
            await api.put(
                `comments/${commentId}/`,
                {
                    post: postId,
                    text: editCommentText,
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem(
                            "access"
                        )}`,
                    },
                }
            );

            toast.success("Comment Updated!");

            setEditingCommentId(null);
            setEditCommentText("");

            await getCommentsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to update comment.");
        } finally {
            setLoading(false);
        }
    };

    // ================= DELETE COMMENT =================

    const deleteComment = async (commentId) => {
        setLoading(true);
        try {
            await api.delete(`comments/${commentId}/`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(
                        "access"
                    )}`,
                },
            });

            toast.success("Comment Deleted!");

            await getCommentsInternal();
        } catch (err) {
            console.log(err.response?.data);
            toast.error("Failed to delete comment.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />
            <div className="container my-4">
                <div className="row g-4">
                    {/* LEFT COLUMN: Create New Post Form */}
                    {!isAdmin && (
                        <div className="col-12 col-lg-4">
                            <div className="card shadow-sm border-0 sticky-lg-top" style={{ top: "20px", zIndex: 100 }}>
                                <div className="card-body">
                                    <h4 className="card-title mb-3 fw-bold text-primary">Create New Post</h4>
                                    <div className="mb-3">
                                        <label className="form-label">Title</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Title"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Content</label>
                                        <textarea
                                            className="form-control"
                                            placeholder="Enter Content"
                                            rows="5"
                                            value={content}
                                            onChange={(e) => setContent(e.target.value)}
                                        />
                                    </div>
                                    <button className="btn btn-primary w-100 fw-semibold" onClick={createPost}>
                                        Create Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* RIGHT COLUMN: Posts List */}
                    <div className={`col-12 ${isAdmin ? "" : "col-lg-8"}`}>
                        <h2 className="fw-bold mb-3">All Blog Posts</h2>

                        {/* Search Bar */}
                        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

                        {loading ? (
                            <Loader />
                        ) : posts.length === 0 ? (
                            <div className="card border-0 shadow-sm text-center py-5">
                                <div className="card-body">
                                    <p className="text-muted fs-5 mb-0">No posts available. Be the first to create one!</p>
                                </div>
                            </div>
                        ) : filteredPosts.length === 0 ? (
                            <div className="card border-0 shadow-sm text-center py-5">
                                <div className="card-body">
                                    <p className="text-muted fs-5 mb-0">No posts match your search query: "{searchQuery}"</p>
                                </div>
                            </div>
                        ) : (
                            filteredPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    comments={comments}
                                    commentInputs={commentInputs}
                                    setCommentInputs={setCommentInputs}
                                    editingId={editingId}
                                    setEditingId={setEditingId}
                                    editTitle={editTitle}
                                    setEditTitle={setEditTitle}
                                    editContent={editContent}
                                    setEditContent={setEditContent}
                                    loggedInUser={loggedInUser}
                                    updatePost={updatePost}
                                    deletePost={deletePost}
                                    createComment={createComment}
                                    editingCommentId={editingCommentId}
                                    setEditingCommentId={setEditingCommentId}
                                    editCommentText={editCommentText}
                                    setEditCommentText={setEditCommentText}
                                    updateComment={updateComment}
                                    deleteComment={deleteComment}
                                    isAdmin={isAdmin}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Posts;