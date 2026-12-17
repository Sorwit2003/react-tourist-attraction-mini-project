import { useEffect, useState } from "react";
import { fetchTrips } from "../api/tripApi";

export function useTrips(searchText) {
  const [trips, setTrips] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetchTrips(searchText, controller.signal)
      .then((data) => {
        setTrips(data);
        setErrorMessage("");
      })
      .catch(() => {
        if (!controller.signal.aborted) setErrorMessage("โหลดข้อมูลไม่สำเร็จ");
      });

    // ยกเลิกคำขอเก่าเมื่อพิมพ์ใหม่
    return () => controller.abort();
  }, [searchText]);

  return { trips, errorMessage };
}