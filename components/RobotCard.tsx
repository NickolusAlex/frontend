'use client';

interface Robot {
  id: number;
  name: string;
  status: string;
  battery: number;
}

const statusColor: Record<string, string> = {
  active: 'bg-green-500',
  charging: 'bg-yellow-500',
  maintenance: 'bg-red-500'
};

export default function RobotCard({ robot, onSelect }: { robot: Robot; onSelect: () => void }) {
  return (
    <div 
      onClick={onSelect}
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
    >
      <h3 className="font-bold text-lg">{robot.name}</h3>
      <div className="flex items-center gap-2 my-2">
        <div className={`w-3 h-3 rounded-full ${statusColor[robot.status] || 'bg-gray-500'}`}></div>
        <span className="text-sm capitalize">{robot.status}</span>
      </div>
      <div className="mt-2">
        <div className="text-sm text-gray-600 mb-1">Battery</div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-blue-600 rounded-full h-2.5 transition-all" 
            style={{ width: `${robot.battery}%` }}
          ></div>
        </div>
        <span className="text-xs text-gray-500 mt-1 inline-block">{robot.battery}%</span>
      </div>
    </div>
  );
}