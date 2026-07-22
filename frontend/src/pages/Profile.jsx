import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

function Profile() {
    const [loading, setLoading] = useState(true);
    const [userPosts, setUserPosts] = useState([]);
    const [userCommentsCount, setUserCommentsCount] = useState(0);
    const loggedInUser = localStorage.getItem("username");

    useEffect(() => {
        const fetchProfileData = async () => {
            setLoading(true);
            try {
                // Fetch all posts and comments
                const [postsRes, commentsRes] = await Promise.all([
                    api.get("posts/"),
                    api.get("comments/")
                ]);

                // Filter posts by user
                const filteredPosts = postsRes.data.filter(
                    (post) => post.author === loggedInUser
                );
                setUserPosts(filteredPosts);

                // Count comments by user
                const filteredComments = commentsRes.data.filter(
                    (comment) => comment.author === loggedInUser
                );
                setUserCommentsCount(filteredComments.length);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load profile data.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, [loggedInUser]);

    return (
        <div>
            <Navbar />
            <div className="container my-4">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-10 col-lg-8">
                        <div className="card shadow-sm border-0 mb-4">
                            <div className="card-body p-4">
                                <h2 className="fw-bold mb-3 text-primary text-center text-sm-start">User Profile</h2>
                                <hr />
                                
                                {loading ? (
                                    <Loader />
                                ) : (
                                    <div>
                                        {/* Profile Stats Cards */}
                                        <div className="row g-3 mb-4">
                                            <div className="col-12 col-sm-4">
                                                <div className="p-3 bg-light rounded text-center border">
                                                    <span className="text-muted d-block small mb-1">Username</span>
                                                    <strong className="fs-5">{loggedInUser || "N/A"}</strong>
                                                </div>
                                            </div>
                                            <div className="col-12 col-sm-4">
                                                <div className="p-3 bg-light rounded text-center border">
                                                    <span className="text-muted d-block small mb-1">Total Posts</span>
                                                    <strong className="fs-3 text-primary">{userPosts.length}</strong>
                                                </div>
                                            </div>
                                            <div className="col-12 col-sm-4">
                                                <div className="p-3 bg-light rounded text-center border">
                                                    <span className="text-muted d-block small mb-1">Total Comments</span>
                                                    <strong className="fs-3 text-success">{userCommentsCount}</strong>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Recent Posts Section */}
                                        <h4 className="fw-semibold mb-3">Your Recent Posts</h4>
                                        {userPosts.length === 0 ? (
                                            <p className="text-muted bg-light p-3 rounded border">
                                                You have not created any posts yet.
                                            </p>
                                        ) : (
                                            <div className="list-group">
                                                {userPosts.slice(0, 5).map((post) => (
                                                    <div key={post.id} className="list-group-item list-group-item-action border-0 shadow-sm p-3 mb-2 rounded bg-white">
                                                        <h5 className="mb-1 fw-bold text-dark">{post.title}</h5>
                                                        <p className="mb-2 text-secondary text-truncate">{post.content}</p>
                                                        <small className="text-muted">
                                                            Created on: {new Date(post.created_at).toLocaleDateString()}
                                                        </small>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
