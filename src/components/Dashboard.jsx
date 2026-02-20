import HorizontalBarChart from "./Charts/HorizontalBarChart";
import CounterChart from "./Charts/CounterChart";
import TopPostCard from "./Charts/TopPostCard";
import LoadingSpinner from "../ui/LoadingSpinner";
import { useDashboardData } from "../hooks/useDashboardData";
import { useMemo } from "react";

function Dashboard() {
  const { topSites, data, loading, error } = useDashboardData();

  const totalLinksAdded = data.reduce((sum, item) => sum + item.total_links, 0);
  const topPost = useMemo(() => {
    if (!data.length) return null;

    return [...data].sort(
      (a, b) => b.total_links - a.total_links || b.id - a.id,
    )[0];
  }, [data]);

  if (error) {
    return <p>An error has ocurred</p>;
  }

  return (
    <>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div
          style={{
            display: "flex",
            marginBottom: "7rem",
            gap: "2rem",
          }}
        >
          <HorizontalBarChart
            data={topSites}
            height={200}
            title="Top 3 Sites by Links"
          />

          <div
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <CounterChart title="Total Links Added" value={totalLinksAdded} />
            <CounterChart title="Number of Posts" value={data.length} />
          </div>

          <TopPostCard post={topPost} />
        </div>
      )}
    </>
  );
}

export default Dashboard;
