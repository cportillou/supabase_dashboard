function TopPostCard({ post }) {
  if (!post) return null;

  return (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid #2a2a2a",
        borderRadius: 16,
        background: "#111",
        width: "100%",
        maxWidth: 500,
      }}
    >
      <h3>Top Links Post</h3>

      <div style={{ display: "grid", rowGap: "1rem" }}>
        <Row label="Website" value={post.website} />
        <Row label="Post URL" value={post.post_url} isLink />
        <Row label="Total Links" value={post.total_links} />
      </div>
    </div>
  );
}

function Row({ label, value, isLink }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px solid #222",
        paddingBottom: "0.5rem",
      }}
    >
      <span style={{ color: "#9CA3AF" }}>{label}</span>

      {isLink ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#f97316", textDecoration: "none" }}
        >
          {value.length > 30 ? value.slice(0, 30) + "..." : value}
        </a>
      ) : (
        <span style={{ fontWeight: 600 }}>
          {typeof value === "number" ? value.toLocaleString() : value}
        </span>
      )}
    </div>
  );
}

export default TopPostCard;
