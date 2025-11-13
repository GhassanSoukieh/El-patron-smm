"use client";
import { useEffect, useState } from "react";
import supabase from "../API/database";

export default function Home() {
  const [status, setStatus] = useState<string>("Testing connection...");
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data, error } = await supabase.from("users").select("*");

        if (error) {
          console.error("Error:", error);
          setStatus(`❌ Error: ${error.message}`);
          setConnected(false);
        } else {
          console.log("Data:", data);
          setStatus(`✅ Connected! Found ${data?.length || 0} users`);
          setConnected(true);
        }
      } catch (err) {
        console.error("Catch error:", err);
        setStatus("❌ Connection failed");
        setConnected(false);
      }
    };

    fetchData();
  }, []); // Add empty

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <main className="text-center">
        <h1 className="text-6xl font-bold mb-8">Video Scheduler</h1>
        <div
          className={`p-6 rounded-lg ${
            connected
              ? "bg-green-100"
              : connected === false
              ? "bg-red-100"
              : "bg-gray-100"
          }`}
        >
          <p className="text-lg font-medium">{status}</p>
        </div>
      </main>
    </div>
  );
}
