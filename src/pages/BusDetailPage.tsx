import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ApiError, getBusById } from "../api/busApi";
import type { Bus } from "../models/Bus";

type Status = "loading" | "success" | "not_found" | "error";

export const BusDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [status, setStatus] = useState<Status>("loading");
  const [bus, setBus] = useState<Bus | null>(null);

  useEffect(() => {
  
    let isMounted = true;

    const fetchBus = async () => {
      try {
        setStatus("loading");
        const data = await getBusById(Number(id));

        if (!isMounted) return;

        setBus(data);
        setStatus("success");
      } catch (error) {
        if (!isMounted) return;

        if (error instanceof ApiError && error.code === "BUS_NOT_FOUND") {
          setStatus("not_found");
        } else {
          setStatus("error");
        }
      }
    };

    fetchBus();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // -----------------------------
  // RENDER STATES (early returns)
  // -----------------------------


  if (status === "loading") {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" />
        <p className="mt-2 text-muted">Loading bus details...</p>
      </div>
    );
  }

  if (status === "not_found" || !id) {
    return (
      <div className="container mt-5 text-center">
        <h4>Bus not found</h4>
        <p className="text-muted">The requested bus does not exist.</p>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="container mt-5 text-center">
        <h4>Unexpected error</h4>
        <p className="text-muted">Please try again later.</p>
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
    );
  }

  // Aquí ya sabemos que bus EXISTE
  if (!bus) return null;

  // -----------------------------
  // SUCCESS UI
  // -----------------------------

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white d-flex justify-content-between">
          <h5 className="mb-0">Bus #{bus.busNumber}</h5>
          <button className="btn btn-sm btn-light" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>

        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <strong>Plate</strong>
              <p className="text-muted mb-0">{bus.plate}</p>
            </div>

            <div className="col-md-6">
              <strong>Brand</strong>
              <p className="text-muted mb-0">{bus.brand}</p>
            </div>

            <div className="col-12">
              <strong>Features</strong>
              <p className="text-muted">{bus.features}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};