import React from "react";

function SearchBar({ searchQuery, setSearchQuery }) {
    return (
        <div className="mb-4">
            <input
                type="text"
                className="form-control"
                placeholder="Search posts by title or content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
