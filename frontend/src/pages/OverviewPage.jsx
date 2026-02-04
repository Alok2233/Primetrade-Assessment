import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskAPI } from '../services/api';
import { getUser } from '../utils/auth';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';

const OverviewPage = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    rate: 0
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const response = await taskAPI.getAll({});
      const tasks = response.data.data.tasks;
      
      const total = tasks.length;
      const completed = tasks.filter(t => t.status === 'completed').length;
      const pending = tasks.filter(t => t.status === 'pending').length;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
      
      setStats({ total, pending, completed, rate });
      setRecentTasks(tasks.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color, suffix = '' }) => (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className={`text-4xl font-bold ${color}`}>
        {value}{suffix}
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your task management</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="large" />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Total Tasks" 
                value={stats.total} 
                icon="📋" 
                color="text-primary"
              />
              <StatCard 
                title="Pending" 
                value={stats.pending} 
                icon="⏳" 
                color="text-warning"
              />
              <StatCard 
                title="Completed" 
                value={stats.completed} 
                icon="✓" 
                color="text-success"
              />
              <StatCard 
                title="Completion Rate" 
                value={stats.rate} 
                icon="📊" 
                color="text-primary"
                suffix="%"
              />
            </div>

            {/* Recent Activity */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">Recent Activity</h2>
                <button
                  onClick={() => navigate('/tasks')}
                  className="text-sm text-primary hover:underline font-medium"
                >
                  View all →
                </button>
              </div>

              {recentTasks.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No tasks yet</p>
                  <button
                    onClick={() => navigate('/tasks')}
                    className="btn-primary"
                  >
                    Create your first task
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentTasks.map((task) => (
                    <div
                      key={task._id}
                      onClick={() => navigate('/tasks')}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div className="flex-shrink-0">
                        {task.status === 'completed' ? (
                          <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center">
                            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full border-2 border-gray-300" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-medium ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="text-sm text-muted-foreground truncate">{task.description}</p>
                        )}
                      </div>
                      <span className={`status-badge flex-shrink-0 ${task.status === 'completed' ? 'status-completed' : 'status-pending'}`}>
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default OverviewPage;
