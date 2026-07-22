import React from "react";

function CommentCard({
    comment,
    postId,
    loggedInUser,
    editingCommentId,
    setEditingCommentId,
    editCommentText,
    setEditCommentText,
    updateComment,
    deleteComment,
    isAdmin
}) {
    const isEditing = editingCommentId === comment.id;

    return (
        <div className="p-3 mb-2 rounded comment-box shadow-sm bg-white">
            {isEditing ? (
                <div>
                    <textarea
                        className="form-control mb-2"
                        rows="3"
                        value={editCommentText}
                        onChange={(e) => setEditCommentText(e.target.value)}
                    />
                    <div className="d-flex gap-2">
                        <button
                            className="btn btn-sm btn-success"
                            onClick={() => updateComment(comment.id, postId)}
                        >
                            Save
                        </button>
                        <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => {
                                setEditingCommentId(null);
                                setEditCommentText("");
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            ) : (
                <div>
                    <div className="d-flex align-items-center justify-content-between mb-1">
                        <strong className="text-dark small">{comment.author}</strong>
                        {!isAdmin && loggedInUser === comment.author && (
                            <div className="d-flex gap-1">
                                <button
                                    className="btn btn-link btn-sm text-primary p-0 text-decoration-none me-2"
                                    style={{ fontSize: "0.8rem" }}
                                    onClick={() => {
                                        setEditingCommentId(comment.id);
                                        setEditCommentText(comment.text);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-link btn-sm text-danger p-0 text-decoration-none"
                                    style={{ fontSize: "0.8rem" }}
                                    onClick={() => {
                                        if (window.confirm("Delete this comment?")) {
                                            deleteComment(comment.id);
                                        }
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        )}
                    </div>
                    <p className="mb-0 text-secondary small">{comment.text}</p>
                </div>
            )}
        </div>
    );
}

export default CommentCard;
