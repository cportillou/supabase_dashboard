import { useEffect, useState } from "react";
import { fetchData, getTopWebsites } from "../services/postsTable";

// export function useDashboardData() {
//   const [topSites, setTopSites] = useState([]);
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const [sites, postsData] = await Promise.all([
//           getTopWebsites(),
//           fetchData(),
//         ]);
//         setTopSites(sites);
//         setPosts(postsData);
//       } catch (err) {
//         console.error("Error loading dashboard data:", err.message);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   return { topSites, posts, loading, error };
// }

export function useDashboardData() {
  const [topSites, setTopSites] = useState([]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [topWebsites, data] = await Promise.all([
          getTopWebsites(),
          fetchData(),
        ]);
        // const data = await fetchData();
        setTopSites(topWebsites);
        setData(data);
      } catch (err) {
        console.error("An error has occured", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { topSites, data, loading, error };
}
