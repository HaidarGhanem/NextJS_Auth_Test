"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  const [userCount, setUserCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/users");
        const data = await res.json();
        setUserCount(Array.isArray(data) ? data.length : 0);
      } catch (err) {
        console.error("Failed to fetch user count", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCount();
  }, []);

  return (
    
    <div className="p-6">
        <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Welcome Mr.Rani
        </h1>
        <p className="text-lg text-slate-500">
          It was a simple Next.JS test.
        </p>
      </div>
      <Card className="w-[250px] mt-10">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-slate-500">
            Total Users
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">
            {loading ? "..." : userCount}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}