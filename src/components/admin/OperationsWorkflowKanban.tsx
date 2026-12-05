import React, { useState } from 'react';
import { 
  Zap, Clock, CheckCircle2, User, ChevronRight, ChevronLeft, 
  AlertCircle, Plus, CheckSquare, Square, Tag, ArrowRight
} from 'lucide-react';
import { StorageService } from '../../services/storageService';
import { WorkflowTask, WorkflowStage } from '../../types';
import { formatTime } from '../../utils/formatters';

export const OperationsWorkflowKanban: React.FC = () => {
  const [tasks, setTasks] = useState<WorkflowTask[]>(() => StorageService.getWorkflowTasks());
  const [selectedStaffFilter, setSelectedStaffFilter] = useState<string>('ALL');

  const refreshTasks = () => {
    setTasks([...StorageService.getWorkflowTasks()]);
  };

  const stages: { id: WorkflowStage; label: string; color: string; badge: string }[] = [
    { id: 'SCHEDULED', label: '1. Scheduled & Confirmed', color: 'border-slate-700 bg-slate-900/60', badge: 'bg-slate-800 text-slate-300' },
    { id: 'PREPARATION', label: '2. Site & Bay Preparation', color: 'border-amber-500/40 bg-amber-950/20', badge: 'bg-amber-500/20 text-amber-300' },
    { id: 'IN_PROGRESS', label: '3. Active In-Progress', color: 'border-blue-500/40 bg-blue-950/20', badge: 'bg-blue-500/20 text-blue-300' },
    { id: 'QUALITY_CHECK', label: '4. Quality & Review', color: 'border-purple-500/40 bg-purple-950/20', badge: 'bg-purple-500/20 text-purple-300' },
    { id: 'COMPLETED', label: '5. Completed & Invoiced', color: 'border-emerald-500/40 bg-emerald-950/20', badge: 'bg-emerald-500/20 text-emerald-300' },
  ];

  const handleMoveStage = (taskId: string, currentStage: WorkflowStage, direction: 'forward' | 'backward') => {
    const stageOrder: WorkflowStage[] = ['SCHEDULED', 'PREPARATION', 'IN_PROGRESS', 'QUALITY_CHECK', 'COMPLETED'];
    const currentIndex = stageOrder.indexOf(currentStage);
    const nextIndex = direction === 'forward' ? currentIndex + 1 : currentIndex - 1;

    if (nextIndex >= 0 && nextIndex < stageOrder.length) {
      StorageService.updateWorkflowStage(taskId, stageOrder[nextIndex]);
      refreshTasks();
    }
  };

  const handleToggleChecklist = (taskId: string, checklistId: string) => {
    StorageService.toggleTaskChecklist(taskId, checklistId);
    refreshTasks();
  };

  const filteredTasks = tasks.filter(t => 
    selectedStaffFilter === 'ALL' || t.assignedStaffId === selectedStaffFilter
  );

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-indigo-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Operations Engine
            </span>
            <span className="text-xs text-slate-400">Day-to-day Service Dispatch Pipeline</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
            Workflow & Task Dispatch Board
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-semibold">Filter Staff:</span>
          <select
            value={selectedStaffFilter}
            onChange={(e) => setSelectedStaffFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
          >
            <option value="ALL">All Assigned Staff</option>
            {StorageService.getStaff().map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stages.map((stg) => {
          const stageTasks = filteredTasks.filter(t => t.stage === stg.id);

          return (
            <div 
              key={stg.id} 
              className={`rounded-2xl border p-4 flex flex-col min-h-[500px] ${stg.color}`}
            >
              
              {/* Column Title */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
                <span className="text-xs font-bold text-white truncate">{stg.label}</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${stg.badge}`}>
                  {stageTasks.length}
                </span>
              </div>

              {/* Tasks List */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {stageTasks.length === 0 ? (
                  <div className="h-32 flex items-center justify-center text-[11px] text-slate-500 border border-dashed border-slate-800 rounded-xl">
                    No active tasks in this stage
                  </div>
                ) : (
                  stageTasks.map((task) => {
                    const completedChecks = task.checklist?.filter(c => c.completed).length || 0;
                    const totalChecks = task.checklist?.length || 0;
                    const progressPercent = totalChecks > 0 ? (completedChecks / totalChecks) * 100 : 0;

                    return (
                      <div 
                        key={task.id}
                        className="glass-card rounded-xl p-3.5 border border-slate-700/80 space-y-3 shadow-lg hover:border-indigo-500/50 transition-all"
                      >
                        
                        {/* Task Card Header */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-indigo-400 block">{task.bookingCode}</span>
                            <h4 className="text-xs font-bold text-white leading-tight">{task.customerName}</h4>
                          </div>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                            task.priority === 'HIGH' || task.priority === 'URGENT' 
                              ? 'bg-rose-500/20 text-rose-300' 
                              : 'bg-slate-700 text-slate-300'
                          }`}>
                            {task.priority}
                          </span>
                        </div>

                        <div className="text-[11px] text-indigo-200 font-medium">{task.serviceName}</div>

                        <div className="text-[10px] text-slate-400 space-y-1">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            <span>{task.time} ({task.durationMinutes}m)</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-500" />
                            <span>Staff: <strong className="text-slate-200">{task.assignedStaffName}</strong></span>
                          </div>
                        </div>

                        {/* Checklist Section */}
                        {task.checklist && task.checklist.length > 0 && (
                          <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                            <div className="flex items-center justify-between text-[10px] text-slate-400">
                              <span>Checklist:</span>
                              <span className="font-bold text-indigo-300">{completedChecks}/{totalChecks}</span>
                            </div>
                            
                            {/* Progress bar */}
                            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full transition-all" 
                                style={{ width: `${progressPercent}%` }} 
                              />
                            </div>

                            <div className="space-y-1 pt-1">
                              {task.checklist.map((chk) => (
                                <div
                                  key={chk.id}
                                  onClick={() => handleToggleChecklist(task.id, chk.id)}
                                  className="flex items-center gap-2 text-[10px] cursor-pointer hover:text-white transition-colors"
                                >
                                  {chk.completed ? (
                                    <CheckSquare className="w-3 h-3 text-emerald-400 shrink-0" />
                                  ) : (
                                    <Square className="w-3 h-3 text-slate-600 shrink-0" />
                                  )}
                                  <span className={chk.completed ? 'line-through text-slate-500' : 'text-slate-300'}>
                                    {chk.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Stage Progression Buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                          <button
                            onClick={() => handleMoveStage(task.id, task.stage, 'backward')}
                            disabled={stg.id === 'SCHEDULED'}
                            className="p-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300"
                            title="Move back"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Move Stage</span>
                          
                          <button
                            onClick={() => handleMoveStage(task.id, task.stage, 'forward')}
                            disabled={stg.id === 'COMPLETED'}
                            className="p-1 rounded bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed text-white"
                            title="Move forward"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
