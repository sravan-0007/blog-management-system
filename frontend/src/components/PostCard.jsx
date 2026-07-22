import React from "react";
import CommentCard from "./CommentCard";

function PostCard({
    post,
    comments,
    commentInputs,
    setCommentInputs,
    editingId,
    setEditingId,
    editTitle,
    setEditTitle,
    editContent,
    setEditContent,
    loggedInUser,
    updatePost,
    deletePost,
    createComment,
    editingCommentId,
    setEditingCommentId,
    editCommentText,
    setEditCommentText,
    updateComment,
    deleteComment,
    isAdmin
}) {
    const isEditing = editingId === post.id;
    const postComments = comments.filter((comment) => comment.post === post.id);

    return (
        <div className="card shadow-sm border-0 mb-4 hover-card">
            <div className="card-body p-4">
                {isEditing ? (
                    <div>
                        <h5 className="text-primary mb-3 fw-semibold">Edit Post</h5>
                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Content</label>
                            <textarea
                                className="form-control"
                                rows="5"
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                            />
                        </div>
                        <div className="d-flex gap-2">
                            <button className="btn btn-success px-4" onClick={updatePost}>
                                Save
                            </button>
                            <button
                                className="btn btn-secondary px-4"
                                onClick={() => {
                                    setEditingId(null);
                                    setEditTitle("");
                                    setEditContent("");
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div>
                        <h3 className="card-title fw-bold text-dark mb-2">{post.title}</h3>
                        <p className="card-text text-secondary mb-3" style={{ whiteSpace: "pre-wrap" }}>
                            {post.content}
                        </p>

                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <small className="text-muted">
                                Author: <strong className="text-dark">{post.author}</strong>
                            </small>
                            {!isAdmin && loggedInUser === post.author && (
                                <div className="d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-outline-primary px-3"
                                        onClick={() => {
                                            setEditingId(post.id);
                                            setEditTitle(post.title);
                                            setEditContent(post.content);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-danger px-3"
                                        onClick={() => {
                                            if (window.confirm("Delete this post?")) {
                                                deletePost(post.id);
                                            }
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>

                        <hr className="my-4 text-muted" />

                        <h5 className="fw-semibold text-dark mb-3">Comments</h5>

                        {postComments.length === 0 ? (
                            <p className="text-muted small my-3 comment-box p-3 rounded">
                                {isAdmin ? "No comments yet." : "No comments yet. Write a comment below!"}
                            </p>
                        ) : (
                            <div className="mb-4">
                                {postComments.map((comment) => (
                                    <CommentCard
                                        key={comment.id}
                                        comment={comment}
                                        postId={post.id}
                                        loggedInUser={loggedInUser}
                                        editingCommentId={editingCommentId}
                                        setEditingCommentId={setEditingCommentId}
                                        editCommentText={editCommentText}
                                        setEditCommentText={setEditCommentText}
                                        updateComment={updateComment}
                                        deleteComment={deleteComment}
                                        isAdmin={isAdmin}
                                    />
                                ))}
                            </div>
                        )}

                        {!isAdmin && (
                            <div className="mt-3">
                                <h6 className="fw-semibold text-dark mb-2">Add Comment</h6>
                                <textarea
                                    className="form-control mb-2"
                                    rows="3"
                                    placeholder="Write a comment..."
                                    value={commentInputs[post.id] || ""}
                                    onChange={(e) =>
                                        setCommentInputs({
                                            ...commentInputs,
                                            [post.id]: e.target.value,
                                        })
                                    }
                                />
                                <button
                                    className="btn btn-sm btn-primary px-3"
                                    onClick={() => createComment(post.id)}
                                >
                                    Add Comment
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default PostCard;
