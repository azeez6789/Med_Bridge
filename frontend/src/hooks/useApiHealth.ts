import { useEffect, useState } from "react";

type ApiHealth = "checking" | "online" | "offline";

export function useApiHealth(): ApiHealth {
  const [status, setStatus] = useState<ApiHealth>("checking");

  useEffect(() => {
    let controller: AbortController | undefined;

    const checkHealth = () => {
      controller?.abort();
      controller = new AbortController();
      fetch("/api/health", { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error(`API returned ${response.status}`);
          setStatus("online");
        })
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          setStatus("offline");
        });
    };

    checkHealth();
    const interval = window.setInterval(checkHealth, 30_000);
    return () => {
      controller?.abort();
      window.clearInterval(interval);
    };
  }, []);

  return status;
}
