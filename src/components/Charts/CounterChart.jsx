function CounterChart({ title, value }) {
  return (
    <div
      style={{ padding: "2rem", border: "1px solid #2a2a2a", borderRadius: 10 }}
    >
      <h4>{title}</h4>
      <h2 style={{ margin: 0 }}>{value.toLocaleString()}</h2>
    </div>
  );
}

export default CounterChart;
