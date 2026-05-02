'use client';

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

export default function TelemetryChart({ robotId }: { robotId: number }) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const ws = new WebSocket(`ws://localhost:8000/ws/telemetry/${robotId}`);
    
    ws.onmessage = (event) => {
      const telemetry = JSON.parse(event.data);
      setData(prev => [...prev.slice(-19), {
        time: new Date().toLocaleTimeString(),
        battery: telemetry.battery,
        temperature: telemetry.temperature,
        cpu: telemetry.cpu_usage
      }]);
    };

    ws.onerror = (error) => {
      console.log('WebSocket error:', error);
    };

    return () => ws.close();
  }, [robotId]);

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="battery" stroke="#3B82F6" strokeWidth={2} />
          <Line type="monotone" dataKey="temperature" stroke="#EF4444" strokeWidth={2} />
          <Line type="monotone" dataKey="cpu" stroke="#10B981" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}