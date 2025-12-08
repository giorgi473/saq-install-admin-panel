"use client";

import { useEffect } from "react";
import { useAuth as useClerkAuth, useUser } from "@clerk/nextjs";
import { apiCall } from "@/lib/api";

export function useAuthSync() {
  const { getToken, isLoaded } = useClerkAuth();
  const { user } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;

    const syncUserToBackend = async () => {
      try {
        const token = await getToken();

        // Backend-ზე დაძახება
        await apiCall(
          "/auth/sync",
          {
            method: "POST",
            body: JSON.stringify({
              id: user.id,
              primaryEmailAddress: {
                emailAddress: user.primaryEmailAddress?.emailAddress || "",
              },
              firstName: user.firstName || "",
              lastName: user.lastName || "",
              imageUrl: user.imageUrl || "",
            }),
          },
          token as any
        );

        console.log("✅ User synced to database");
      } catch (error) {
        console.error("❌ Failed to sync user:", error);
      }
    };

    syncUserToBackend();
  }, [isLoaded, user, getToken]);
}
