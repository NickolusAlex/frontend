"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import RobotCard from "@/components/RobotCard";
import TelemetryChart from "@/components/TelemetryChart";

interface Robot {
  id: number;
  name: string;
  status: string;
  battery: number;
  position: number[];
}

export default function Dashboard() {
  const [robots, setRobots] = useState<Robot[]>([]);
  const [selectedRobot, setSelectedRobot] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRobots();
    const interval = setInterval(fetchRobots, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchRobots = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/robots");
      setRobots(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching robots:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading robots...</div>
      </div>
    );
  }

  return (
    <main className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">
        🤖 Humanoid Robot Control Dashboard
      </h1>
      <div className="text-right text-gray-500 mb-4">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600 active:bg-red-700"
          onClick={() => setSelectedRobot(null)}
        >
          Clear Selection
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {robots.map((robot) => (
          <RobotCard
            key={robot.id}
            robot={robot}
            onSelect={() => setSelectedRobot(robot.id)}
          />
        ))}
      </div>

      {selectedRobot && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Live Telemetry — Robot {selectedRobot}
          </h2>
          <TelemetryChart robotId={selectedRobot} />
        </div>
      )}
    </main>
  );
}
