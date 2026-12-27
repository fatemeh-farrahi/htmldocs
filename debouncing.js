import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function Products() {
  const [params, setParams] = useSearchParams();

  const search = params.get("search") || "";
  const sort = params.get("sort") || "asc";
  const page = Number(params.get("page") || 1);

  const [draft, setDraft] = useState(search);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync input with URL
  useEffect(() => {
    setDraft(search);
  }, [search]);

  // Debounce
  useEffect(() => {
    if (draft === search) return;

    const timer = setTimeout(() => {
      setParams(prev => {
        const next = new URLSearchParams(prev);
        next.set("search", draft);
        next.set("page", "1");
        return next;
      }, { replace: true });
    }, 500);

    return () => clearTimeout(timer);
  }, [draft, search, setParams]);

  // Fetch data
  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const query = new URLSearchParams({
          search,
          sort,
          page: String(page)
        });

        const response = await fetch(
          `/api/products?${query}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const result = await response.json();

        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    // Cleanup
    return () => {
      active = false;
      controller.abort();
    };
  }, [search, sort, page]);

  function updateParams(values) {
    setParams(prev => {
      const next = new URLSearchParams(prev);

      Object.entries(values).forEach(([key, value]) => {
        next.set(key, String(value));
      });

      return next;
    });
  }

  return (
    <>
      <input
        value={draft}
        onChange={e => setDraft(e.target.value)}
        placeholder="Search products"
      />

      <select
        value={sort}
        onChange={e =>
          updateParams({
            sort: e.target.value,
            page: 1
          })
        }
      >
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}

      <button
        disabled={page <= 1}
        onClick={() => updateParams({ page: page - 1 })}
      >
        Previous
      </button>

      <span>{page}</span>

      <button
        onClick={() => updateParams({ page: page + 1 })}
      >
        Next
      </button>
    </>
  );
}
