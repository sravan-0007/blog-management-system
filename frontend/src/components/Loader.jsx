import React from "react";

function Loader() {
    return (
        <div className="d-flex justify-content-center align-items-center my-4 w-100" style={{ minHeight: "100px" }}>
            <div className="spinner-border text-primary" role="status" style={{ width: "2.5rem", height: "2.5rem" }}>
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );
}

export default Loader;
