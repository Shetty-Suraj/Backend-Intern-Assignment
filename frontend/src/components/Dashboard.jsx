import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks`, { headers });
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    try {
      await axios.post(`${API_BASE_URL}/tasks`, newTask, { headers });
      setNewTask({ title: '', description: '' });
      fetchTasks();
    } catch (err) {
      setError('Failed to create task');
    } finally {
      setProcessing(false);
    }
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    try {
      await axios.put(`${API_BASE_URL}/tasks/${editingTask.id}`,
        { title: editingTask.title, description: editingTask.description },
        { headers }
      );
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setError('Failed to update task');
    } finally {
      setProcessing(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_BASE_URL}/tasks/${taskId}`, { headers });
        fetchTasks();
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600 border-r-transparent"></div>
          <p className="text-slate-500 font-bold animate-pulse">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Navbar */}
      <nav className="bg-white/70 backdrop-blur-xl sticky top-0 z-30 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 tracking-tight">
                PrimeTask
              </h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-bold text-slate-800">{user?.email}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-md mt-0.5">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 shadow-lg shadow-slate-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Sidebar: Form */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sticky top-32 transition-all duration-500">
              <div className="flex items-center gap-3 mb-8">
                <div className={`w-2 h-8 rounded-full ${editingTask ? 'bg-amber-500' : 'bg-indigo-600'}`}></div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {editingTask ? 'Edit Task' : 'New Task'}
                </h2>
              </div>

              <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2 ml-1">
                    Task Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingTask ? editingTask.title : newTask.title}
                    onChange={(e) => editingTask
                      ? setEditingTask({ ...editingTask, title: e.target.value })
                      : setNewTask({ ...newTask, title: e.target.value })
                    }
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all duration-200 placeholder:text-slate-300 font-medium"
                    placeholder="e.g. Design System Update"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.15em] mb-2 ml-1">
                    Description
                  </label>
                  <textarea
                    rows={5}
                    value={editingTask ? editingTask.description : newTask.description}
                    onChange={(e) => editingTask
                      ? setEditingTask({ ...editingTask, description: e.target.value })
                      : setNewTask({ ...newTask, description: e.target.value })
                    }
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all duration-200 placeholder:text-slate-300 font-medium resize-none"
                    placeholder="What are the details?"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={processing}
                    className={`flex-1 py-4 px-6 rounded-2xl text-lg font-black text-white transition-all active:scale-[0.98] shadow-xl ${editingTask
                        ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-100'
                        : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'
                      } disabled:opacity-50`}
                  >
                    {processing ? '...' : (editingTask ? 'Update' : 'Create')}
                  </button>

                  {editingTask && (
                    <button
                      type="button"
                      onClick={() => setEditingTask(null)}
                      className="px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl font-black transition-all"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Main Content: Task List */}
          <div className="lg:col-span-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
                  Your Workspace
                </h3>
                <p className="text-slate-500 font-medium">
                  Manage and track your daily objectives
                </p>
              </div>
              <div className="bg-white px-4 py-2 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-black text-slate-700">{tasks.length} Active</span>
              </div>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold animate-in fade-in slide-in-from-top-2">
                ⚠️ {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.length === 0 ? (
                <div className="col-span-full bg-white border-4 border-dashed border-slate-100 rounded-[2.5rem] p-20 text-center">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-black text-slate-400 mb-2">No tasks found</h4>
                  <p className="text-slate-300 font-medium">Start your journey by creating a new task</p>
                </div>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`group relative bg-white border border-slate-100 rounded-[2rem] p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-2 ${editingTask?.id === task.id ? 'ring-4 ring-amber-500/20 border-amber-200' : ''
                      }`}
                  >
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h4 className="text-xl font-black text-slate-900 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
                            {task.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                              {new Date(task.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </span>
                            {user?.role === 'admin' && task.user_id !== user.id && (
                              <span className="text-[10px] font-black uppercase tracking-widest text-violet-500 bg-violet-50 px-2 py-0.5 rounded-md">
                                Managed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3">
                        {task.description || 'No additional details provided for this objective.'}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
                        <div className="flex items-center -space-x-2">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-black text-indigo-600">
                            {user?.email[0].toUpperCase()}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingTask(task)}
                            className="p-3 bg-slate-50 text-slate-400 hover:bg-amber-50 hover:text-amber-600 rounded-xl transition-all duration-200"
                            title="Edit Task"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-3 bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200"
                            title="Delete Task"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
