import { useState, useEffect } from "react";
import { type Photo } from "../types/apiResponseType";

export default function usePhotosHook(url: string) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch photos!!!");
        }

        const data: Photo[] = await response.json();

        setPhotos(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, [url]);

  return { photos, loading, error };
}
