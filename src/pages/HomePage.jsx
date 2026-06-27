// HomePage — students build the movie catalog here.
// By the end of the React course this page will have:
//   - A movie grid rendering .movie-card elements
//   - Search (.movie-filter-search) and sort (.movie-sort-dropdown) controls
//   - A movie detail modal (.movie-modal) that opens on "View More"
//   - A review modal (.review-modal)
//   - Add-to-cart functionality wired to the NavigationBar badge

function HomePage() {
  return (
    <div className="page home-page">
      <h1>Now Showing</h1>
      <p className="page-subtitle">Browse our current lineup and grab your tickets.</p>

      {/* TODO: add search + sort controls here (section 36) */}
      {/* TODO: render movie grid here (section 34) */}
      {/* TODO: wire up movie detail modal (section 35) */}

      <p className="starter-note">
        Your movie catalog will appear here. Open <code>src/pages/HomePage.jsx</code> and
        start building — your instructor will walk you through each addition.
      </p>
    </div>
  );
}

export default HomePage;
