"use client";

import { useEffect } from "react";
import { useAuth, useUser } from "@clerk/nextjs";
import { API_URL } from "@/lib/api";

export function AuthSyncProvider({ children }: { children: React.ReactNode }) {
  const { getToken, isLoaded } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) {
      console.log("⏳ Waiting for Clerk to load or user to sign in...");
      return;
    }

    console.log("🔄 Syncing user to database...");

    const syncUser = async () => {
      try {
        const token = await getToken();

        if (!token) {
          console.error("❌ No token available");
          return;
        }

        const response = await fetch(`${API_URL}/auth/sync`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            id: user.id,
            primaryEmailAddress: {
              emailAddress: user.primaryEmailAddress?.emailAddress || "",
            },
            firstName: user.firstName || "",
            lastName: user.lastName || "",
            imageUrl: user.imageUrl || "",
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          console.error("❌ Sync failed:", error);
          return;
        }

        const data = await response.json();
        console.log("✅ User synced successfully:", data);
      } catch (error) {
        console.error("❌ Error syncing user:", error);
      }
    };

    syncUser();
  }, [isLoaded, user, getToken]);

  return <>{children}</>;
}
