// ApiLabPage — students build the API integration dashboard here (Exam 6).
// This page connects to the live Summit Code Swagger at:
//   https://remote-api.summitcode.studio
// By end of course: connectivity panel (/ping, /data), collection explorer
// (/projects, /businesses), filtering/search, loading/error/success states,
// and a response viewer panel.

function ApiLabPage() {
  return (
    <div className="page api-lab-page">
      <h1>API Lab</h1>
      <p className="api-lab-intro">
        This dashboard connects to the live Summit Code API at{' '}
        <code>https://remote-api.summitcode.studio</code>.
        Build it out across the APIs, Axios, and Postman courses.
      </p>

      {/* TODO: connectivity panel — /ping and /data (API course section 3) */}
      {/* TODO: collection explorer — /projects, /businesses (API course section 5-6) */}
      {/* TODO: loading / success / error states (Axios course section 2) */}
      {/* TODO: response viewer panel */}

      <p className="starter-note">API Lab built during the APIs and Axios courses.</p>
    </div>
  );
}

export default ApiLabPage;
