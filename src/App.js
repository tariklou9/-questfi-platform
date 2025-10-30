import React, { useState } from "react";
import {
  Zap,
  CheckCircle,
  ChevronRight,
  Twitter,
  MessageCircle,
  Mail,
  Share2,
  ExternalLink,
} from "lucide-react";

function App() {
  const [activeView, setActiveView] = useState("landing");
  const [activeQuest, setActiveQuest] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [userStats, setUserStats] = useState({
    points: 2450,
    level: 12,
    completedQuests: 18,
    rank: 847,
  });

  const quests = [
    {
      id: 1,
      project: "DeFiX Protocol",
      logo: "🔷",
      title: "Join Our Community",
      description: "Complete social tasks to earn 500 points",
      totalPoints: 500,
      difficulty: "Easy",
      endDate: "3 days left",
      tasks: [
        {
          id: "t1",
          type: "twitter",
          title: "Follow @DeFiX on Twitter",
          points: 100,
          link: "https://twitter.com",
        },
        {
          id: "t2",
          type: "twitter",
          title: "Retweet our announcement",
          points: 150,
          link: "https://twitter.com",
        },
        {
          id: "t3",
          type: "discord",
          title: "Join Discord Server",
          points: 150,
          link: "https://discord.com",
        },
        {
          id: "t4",
          type: "telegram",
          title: "Join Telegram Group",
          points: 100,
          link: "https://t.me",
        },
      ],
    },
    {
      id: 2,
      project: "NFT Marketplace",
      logo: "🎨",
      title: "Creator Campaign",
      description: "Complete NFT-related tasks",
      totalPoints: 750,
      difficulty: "Medium",
      endDate: "5 days left",
      tasks: [
        {
          id: "t5",
          type: "twitter",
          title: "Follow @NFTMarket",
          points: 100,
          link: "https://twitter.com",
        },
        {
          id: "t6",
          type: "web",
          title: "Visit our marketplace",
          points: 50,
          link: "https://example.com",
        },
        {
          id: "t7",
          type: "discord",
          title: "Join our Discord",
          points: 150,
          link: "https://discord.com",
        },
        {
          id: "t8",
          type: "twitter",
          title: "Tweet about us with #NFT",
          points: 200,
          link: "https://twitter.com",
        },
      ],
    },
    {
      id: 3,
      project: "Gaming DAO",
      logo: "🎮",
      title: "Gamer Quest",
      description: "Join the gaming revolution",
      totalPoints: 1000,
      difficulty: "Hard",
      endDate: "1 day left",
      tasks: [
        {
          id: "t10",
          type: "twitter",
          title: "Follow @GamingDAO",
          points: 100,
          link: "https://twitter.com",
        },
        {
          id: "t11",
          type: "discord",
          title: "Join Discord & verify",
          points: 200,
          link: "https://discord.com",
        },
        {
          id: "t12",
          type: "telegram",
          title: "Join Telegram",
          points: 100,
          link: "https://t.me",
        },
        {
          id: "t13",
          type: "twitter",
          title: "Quote tweet our post",
          points: 250,
          link: "https://twitter.com",
        },
      ],
    },
  ];

  const completeTask = (questId, taskId) => {
    const key = `${questId}-${taskId}`;
    if (!completedTasks.includes(key)) {
      setCompletedTasks([...completedTasks, key]);
      const quest = quests.find((q) => q.id === questId);
      const task = quest.tasks.find((t) => t.id === taskId);
      setUserStats((prev) => ({
        ...prev,
        points: prev.points + task.points,
      }));
    }
  };

  const isTaskCompleted = (questId, taskId) => {
    return completedTasks.includes(`${questId}-${taskId}`);
  };

  const getQuestProgress = (questId) => {
    const quest = quests.find((q) => q.id === questId);
    const completed = quest.tasks.filter((task) =>
      isTaskCompleted(questId, task.id)
    ).length;
    return Math.round((completed / quest.tasks.length) * 100);
  };

  if (activeView === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-violet-100">
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        </div>

        <nav className="relative z-50 border-b border-purple-100/50 bg-white/60 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent">
                QuestFi
              </span>
            </div>

            <button
              onClick={() => setActiveView("user")}
              className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-violet-700 text-white text-sm font-semibold rounded-lg hover:from-purple-700 hover:to-violet-800 transition-all shadow-lg shadow-purple-500/30"
            >
              Launch App
            </button>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-full mb-8">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-purple-700">
                Live on Ink Chain
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-purple-950 via-purple-800 to-violet-900 bg-clip-text text-transparent mb-6 leading-tight">
              Quest platform
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-violet-500 bg-clip-text text-transparent">
                that actually works
              </span>
            </h1>

            <p className="text-xl text-purple-700 mb-10 leading-relaxed">
              AI-verified users. Revenue sharing. On-chain reputation.
              <br />
              <span className="text-purple-900 font-semibold">
                Stop wasting money on bots.
              </span>
            </p>

            <button
              onClick={() => setActiveView("user")}
              className="px-6 py-3.5 bg-gradient-to-r from-purple-600 to-violet-700 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-violet-800 transition-all shadow-xl shadow-purple-500/30"
            >
              Start Earning
            </button>

            <div className="grid grid-cols-3 gap-8 pt-8 mt-16 border-t border-purple-200">
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-1">
                  52K+
                </div>
                <div className="text-sm text-purple-600">Active Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-1">
                  $2.8M
                </div>
                <div className="text-sm text-purple-600">Distributed</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-1">
                  94%
                </div>
                <div className="text-sm text-purple-600">Real Users</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-violet-100">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-purple-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setActiveView("landing")}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-violet-700 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent">
              QuestFi
            </span>
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Points", value: userStats.points.toLocaleString() },
            { label: "Level", value: userStats.level },
            { label: "Completed", value: userStats.completedQuests },
            { label: "Rank", value: `#${userStats.rank}` },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white/70 backdrop-blur-sm border border-purple-200 rounded-xl p-5 shadow-lg"
            >
              <div className="text-sm text-purple-600 mb-1">{stat.label}</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {quests.map((quest) => {
            const progress = getQuestProgress(quest.id);
            const isExpanded = activeQuest === quest.id;

            return (
              <div
                key={quest.id}
                className="bg-white/70 backdrop-blur-sm border border-purple-200 rounded-xl overflow-hidden hover:border-purple-300 hover:shadow-xl transition-all"
              >
                <button
                  onClick={() => setActiveQuest(isExpanded ? null : quest.id)}
                  className="w-full p-6 text-left"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-violet-100 border border-purple-200 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md">
                      {quest.logo}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-medium text-purple-600">
                          {quest.project}
                        </span>
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded border border-purple-200">
                          {quest.difficulty}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-2">
                        {quest.title}
                      </h3>
                      <p className="text-sm text-purple-700 mb-4">
                        {quest.description}
                      </p>

                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="h-1.5 bg-purple-100 rounded-full overflow-hidden border border-purple-200">
                            <div
                              className="h-full bg-gradient-to-r from-purple-600 to-violet-700 transition-all duration-500"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-purple-900">
                          {progress}%
                        </span>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-bold bg-gradient-to-r from-purple-900 to-violet-800 bg-clip-text text-transparent mb-1">
                        +{quest.totalPoints}
                      </div>
                      <div className="text-xs text-purple-600">points</div>
                      <div className="text-xs text-purple-500 mt-2">
                        {quest.endDate}
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-5 h-5 text-purple-400 flex-shrink-0 transition-transform ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-purple-200 p-6 space-y-3 bg-gradient-to-br from-purple-50/50 to-violet-50/50">
                    {quest.tasks.map((task) => {
                      const completed = isTaskCompleted(quest.id, task.id);
                      const Icon =
                        task.type === "twitter"
                          ? Twitter
                          : task.type === "discord"
                          ? MessageCircle
                          : task.type === "telegram"
                          ? Mail
                          : Share2;

                      return (
                        <div
                          key={task.id}
                          className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                            completed
                              ? "bg-green-50 border-green-300 shadow-sm"
                              : "bg-white border-purple-200 hover:border-purple-300 hover:shadow-md"
                          }`}
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div
                              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                completed
                                  ? "bg-green-100 border border-green-300"
                                  : "bg-purple-50 border border-purple-200"
                              }`}
                            >
                              <Icon
                                className={`w-5 h-5 ${
                                  completed
                                    ? "text-green-600"
                                    : "text-purple-600"
                                }`}
                              />
                            </div>

                            <div className="flex-1">
                              <div className="text-sm font-medium text-purple-900 mb-0.5">
                                {task.title}
                              </div>
                              <div className="text-xs text-purple-600">
                                +{task.points} points
                              </div>
                            </div>
                          </div>

                          {completed ? (
                            <div className="flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-medium text-green-700">
                                Done
                              </span>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                window.open(task.link, "_blank");
                                setTimeout(
                                  () => completeTask(quest.id, task.id),
                                  2000
                                );
                              }}
                              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-violet-700 text-white text-sm font-medium rounded-lg hover:from-purple-700 hover:to-violet-800 transition-all shadow-lg shadow-purple-500/30"
                            >
                              <span>Complete</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
