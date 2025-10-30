import React from "react";

const Leaderboard = ({ currentUser }) => {
  const leaderboard = [
    { id: 1, name: "Alice", points: 5200 },
    { id: 2, name: "Bob", points: 4900 },
    { id: 3, name: "Charlie", points: 4700 },
    { id: 4, name: "Tarik", points: 4500 },
    { id: 5, name: "Eve", points: 4200 },
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm border border-purple-200 rounded-xl p-6 mt-10 shadow-lg">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-6">
        🏆 Leaderboard
      </h2>
      <div className="space-y-3">
        {leaderboard.map((user, index) => (
          <div
            key={user.id}
            className={`flex justify-between items-center px-4 py-3 rounded-lg border ${
              user.name === currentUser
                ? "bg-purple-100 border-purple-400"
                : "bg-white border-purple-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-purple-600 font-semibold w-6 text-right">
                {index + 1}.
              </span>
              <span
                className={`font-medium ${
                  user.name === currentUser
                    ? "text-purple-900"
                    : "text-purple-700"
                }`}
              >
                {user.name}
              </span>
            </div>
            <div className="font-bold text-purple-800">
              {user.points.toLocaleString()} pts
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
