"use client";

import { useAuth } from "@clerk/nextjs";
import { apiCall, ApiResponse, ApiError } from "@/lib/api";
import { useState } from "react";

export function useApi() {
  const { getToken } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async <T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T> | null> => {
    try {
      setLoading(true);
      setError(null);

      const token = await getToken();
      if (!token) {
        throw new ApiError(401, "Not authenticated");
      }

      const response = await apiCall<T>(endpoint, options, token);
      return response;
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Unknown error";
      setError(message);
      console.error("API Error:", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { request, loading, error };
}
