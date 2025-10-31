
'use client';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import { useKanban } from '../../../hooks/useKanban';

const STATUSES = ['A Fazer', 'Em Andamento', 'Concluído'];

function SortableTask({ task, onEdit, onDelete, onChangeStatus }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task._id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className={`kanban-card ${isDragging ? 'dragging' : ''}`}>
      <div className="task-title">{task.title}</div>
      {task.description && <div className="task-desc">{task.description}</div>}
      {task.assignedTo && <div className="task-assigned">👤 {task.assignedTo.name}</div>}
      <div className="task-actions">
        <button onClick={(e) => { e.stopPropagation(); onEdit(task); }}>✏️ Editar</button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(task._id); }}>🗑️ Excluir</button>
        <select onChange={(e) => { e.stopPropagation(); onChangeStatus(task._id, e.target.value); }} value={task.status}>
          <option value="A Fazer">A Fazer</option>
          <option value="Em Andamento">Em Andamento</option>
          <option value="Concluído">Concluído</option>
        </select>
      </div>
    </div>
  );
}

function EditModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');

  const handleSave = () => {
    onSave(task._id, { title, description });
    onClose();
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Editar Tarefa</h3>
        <input type="text" placeholder="Título" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Descrição" value={description} onChange={(e) => setDescription(e.target.value)} rows="4" />
        <div className="modal-actions">
          <button onClick={onClose}>Cancelar</button>
          <button onClick={handleSave}>Salvar</button>
        </div>
      </div>
    </div>
  );
}

export default function Kanban() {
  const {
    tasks,
    projects,
    newTask,
    setNewTask,
    filterProject,
    setFilterProject,
    editingTask,
    setEditingTask,
    loading,
    createTask,
    updateTask,
    deleteTask,
    handleDragEnd,
    changeTaskStatus,
  } = useKanban();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  return (
    <div>
      <div className="kanban-header">
        <h2>Quadro Kanban</h2>
        <select className="filter-select" value={filterProject} onChange={(e) => setFilterProject(e.target.value)}>
          <option value="">Todos os Projetos</option>
          {projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
      </div>

      {loading && <p>Carregando...</p>}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {STATUSES.map(s => (
            <div key={s} className="kanban-column">
              <h3>{s}</h3>
              <SortableContext items={tasks.filter(t => t.status === s).map(t => t._id)} strategy={verticalListSortingStrategy}>
                {tasks.filter(t => t.status === s).map(t => (
                  <SortableTask key={t._id} task={t} onEdit={setEditingTask} onDelete={deleteTask} onChangeStatus={changeTaskStatus} />
                ))}
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>

      <div className="create-task-form">
        <h3>Criar Nova Tarefa</h3>
        <form onSubmit={createTask}>
          <input type="text" placeholder="Título" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} required />
          <textarea placeholder="Descrição (opcional)" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} rows="3" />
          <select value={newTask.status} onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}>
            <option value="A Fazer">A Fazer</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Concluído">Concluído</option>
          </select>
          <button type="submit" disabled={loading}>Criar Tarefa</button>
        </form>
      </div>

      {editingTask && <EditModal task={editingTask} onSave={updateTask} onClose={() => setEditingTask(null)} />}
    </div>
  );
}
