import React, { useState } from 'react';
import { MoreHorizontal, Paperclip, Clock, CheckSquare } from 'lucide-react';

const mockTasks = [
  { id: 'T-100', status: 'todo', title: 'Inspect Silo 4 Temp Sensors', assignee: 'John D.', sops: [{ id: 1, text: 'Check wiring', done: false }, { id: 2, text: 'Calibrate dial', done: false }], hasImage: true },
  { id: 'T-101', status: 'progress', title: 'Administer B12 to Herd B', assignee: 'Jane S.', sops: [{ id: 1, text: 'Sort herd', done: true }, { id: 2, text: 'Log tags', done: false }], hasImage: false },
  { id: 'T-102', status: 'done', title: 'Repair Fence Section 9', assignee: 'Mike R.', sops: [{ id: 1, text: 'Dig posts', done: true }, { id: 2, text: 'String wire', done: true }], hasImage: true },
];

const KanbanColumn = ({ title, status, count }: { title: string, status: string, count: number }) => (
  <div className="flex flex-col bg-zinc-950/50 border border-zinc-800/50 rounded-xl overflow-hidden">
    <div className="p-4 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-900/50">
      <div className="flex items-center gap-2">
        <h3 className="font-medium text-zinc-100">{title}</h3>
        <span className="bg-zinc-800 text-zinc-300 text-xs px-2 py-0.5 rounded-full font-mono">{count}</span>
      </div>
      <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
        <MoreHorizontal size={18} />
      </button>
    </div>
    <div className="p-4 flex-1 space-y-4">
      {mockTasks.filter(t => t.status === status).map(task => (
        <div key={task.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 cursor-pointer hover:border-zinc-700 transition-colors shadow-sm group">
          <div className="flex items-start justify-between mb-3">
            <span className="text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">{task.id}</span>
            <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-medium text-zinc-300">
              {task.assignee.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <h4 className="text-zinc-100 font-medium mb-4 text-sm leading-snug">{task.title}</h4>
          
          {task.hasImage && (
            <div className="w-full h-24 bg-zinc-800 rounded-md mb-4 flex items-center justify-center border border-zinc-700/50 overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-zinc-800 to-zinc-700 opacity-50"></div>
               <Paperclip size={16} className="text-zinc-500 relative z-10" />
            </div>
          )}

          <div className="space-y-2 mb-4">
            {task.sops.map(sop => (
              <div key={sop.id} className="flex items-start gap-2">
                <button className={`mt-0.5 w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${sop.done ? 'bg-emerald-500 border-emerald-500' : 'bg-transparent border-zinc-600'}`}>
                  {sop.done && <CheckSquare size={10} className="text-zinc-950" />}
                </button>
                <span className={`text-xs ${sop.done ? 'text-zinc-500 line-through' : 'text-zinc-300'}`}>{sop.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5"><CheckSquare size={14} /> {task.sops.filter(s => s.done).length}/{task.sops.length}</span>
              {task.hasImage && <span className="flex items-center gap-1.5"><Paperclip size={14} /> 1</span>}
            </div>
            {status !== 'done' && <Clock size={14} className="text-amber-500/70" />}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const OperationsKanban = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
         <h2 className="text-2xl font-semibold tracking-tight">Operations Kanban</h2>
         <p className="text-zinc-400 text-sm mt-1">Manage active SOPs and daily tasks across the facility.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 items-start">
        <KanbanColumn title="To-Do" status="todo" count={1} />
        <KanbanColumn title="In Progress" status="progress" count={1} />
        <KanbanColumn title="Done" status="done" count={1} />
      </div>
    </div>
  );
};
