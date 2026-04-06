import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getBuses } from "../api/busApi";
import { BusTable } from "../components/BusTable";
import type { Bus } from "../models/Bus";
import { Pagination } from "../shared/components/Pagination";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "../constants/Pagination";

export const BusListPage = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") ?? DEFAULT_PAGE);

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: newPage.toString() });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        const response = await getBuses(page, DEFAULT_PAGE_SIZE);
        setBuses(response.content);
        setTotalPages(response.totalPages);
      } catch {
        setError("Error loading buses");
      }
    };

    fetchData();
  }, [page]);

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-light">
          <h5 className="mb-0">🚌 Bus Management</h5>
        </div>

        <div className="card-body">
          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <BusTable
            buses={buses}
            onSelect={(id) => navigate(`/bus/${id}`)}
          />

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};