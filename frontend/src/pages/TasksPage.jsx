import { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import DashboardLayout from '../components/DashboardLayout';
import TaskForm from '../components/TaskForm';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [alert, setAlert] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [searchTerm, statusFilter]);

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter) params.status = statusFilter;
      
      const response = await taskAPI.getAll(params);
      setTasks(response.data.data.tasks);
    } catch (error) {
      showAlert('error', 'Failed to load tasks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (formData) => {
    setIsSubmitting(true);
    try {
      const response = await taskAPI.create(formData);
      setTasks([response.data.data.task, ...tasks]);
      setShowForm(false);
      showAlert('success', 'Task created successfully!');
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Failed to create task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateTask = async (formData) => {
    setIsSubmitting(true);
    try {
      const response = await taskAPI.update(editingTask._id, formData);
      setTasks(tasks.map(t => t._id === editingTask._id ? response.data.data.task : t));
      setEditingTask(null);
      setShowForm(false);
      showAlert('success', 'Task updated successfully!');
    } catch (error) {
      showAlert('error', error.response?.data?.message || 'Failed to update task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await taskAPI.delete(taskId);
      setTasks(tasks.filter(t => t._id !== taskId));
      showAlert('success', 'Task deleted successfully!');
    } catch (error) {
      showAlert('error', 'Failed to delete task');
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const response = await taskAPI.update(task._id, { status: newStatus });
      setTasks(tasks.map(t => t._id === task._id ? response.data.data.task : t));
      showAlert('success', `Task marked as ${newStatus}!`);
    } catch (error) {
      showAlert('error', 'Failed to update task status');
    }
  };

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
            <p className="text-muted-foreground mt-1">Manage and track your tasks</p>
          </div>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + New Task
          </button>
        </div>

        <Alert type={alert?.type} message={alert?.message} onClose={() => setAlert(null)} />

        {/* Search and Filter */}
        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="🔍 Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="card overflow-hidden p-0">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="large" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 px-6">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No tasks found</h3>
              <p className="text-muted-foreground mb-6">
                {searchTerm || statusFilter ? 'Try adjusting your filters' : 'Create your first task to get started'}
              </p>
              {!searchTerm && !statusFilter && (
                <button onClick={() => setShowForm(true)} className="btn-primary">
                  + Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground w-12"></th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Title</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground hidden md:table-cell">Description</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-foreground hidden lg:table-cell">Created</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-foreground w-20"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tasks.map((task) => (
                    <tr key={task._id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(task)}
                          className="flex-shrink-0"
                        >
                          {task.status === 'completed' ? (
                            <div className="w-5 h-5 rounded-full bg-success flex items-center justify-center">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300 hover:border-primary transition-colors" />
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className={`font-medium ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {task.title}
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <div className="text-sm text-muted-foreground truncate max-w-xs">
                          {task.description || '-'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`status-badge ${task.status === 'completed' ? 'status-completed' : 'status-pending'}`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground hidden lg:table-cell">
                        {new Date(task.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleEdit(task)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors"
                            title="Edit task"
                          >
                            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task._id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete task"
                          >
                            <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Task Form Modal */}
      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCancelForm}
          isLoading={isSubmitting}
        />
      )}
    </DashboardLayout>
  );
};

export default TasksPage;
