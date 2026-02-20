import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function HorizontalBarChart({ data, title, height = 400 }) {
  return (
    <div
      style={{ padding: "2rem", border: "1px solid #2a2a2a", borderRadius: 10 }}
    >
      <h4>{title}</h4>
      <div
        style={{
          width: "40rem",
          height: height,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, "dataMax * 1.05"]} />
            <YAxis
              dataKey="website"
              type="category"
              width={150}
              tick={{ fill: "#ffffff" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "#9CA3AF" }} // Removes website name when hovering on the bars
              itemStyle={{ color: "#ffffff" }}
            />
            <Bar dataKey="total_links" name="Total Links" fill="#f8f8f8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default HorizontalBarChart;
