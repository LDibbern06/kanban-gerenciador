import { useState, useEffect } from 'react';

export function useKanban() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'A Fazer' });
  const [filterProject, setFilterProject] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [changingStatusTask, setChangingStatusTask] = useState(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [tRes, pRes] = await Promise.all([fetch('/api/tasks'), fetch('/api/projects')]);
      setTasks(await tRes.json());
      setProjects(await pRes.json());
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function createTask(e) {
    e.preventDefault();
    if (!newTask.title) return alert('Preencha o título');
    setLoading(true);
    try {
      await fetch('/api/tasks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newTask) });
      setNewTask({ title: '', description: '', status: 'A Fazer' });
      load();
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
    }
  }

  async function updateTask(id, updates) {
    setLoading(true);
    try {
      await fetch('/api/tasks', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, updates }) });
      load();
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    }
  }

  async function deleteTask(id) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;
    setLoading(true);
    try {
      await fetch(`/api/tasks?id=${id}`, { method: 'DELETE' });
      load();
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error);
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    const taskId = active.id;
    const newStatus = over.id;
    if (newStatus !== tasks.find(t => t._id === taskId)?.status) {
      updateTask(taskId, { status: newStatus });
    }
  }

  const filteredTasks = filterProject ? tasks.filter(t => t.project._id === filterProject) : tasks;

  function changeTaskStatus(taskId, newStatus) {
    updateTask(taskId, { status: newStatus });
  }

  return {
    tasks: filteredTasks,
    projects,
    newTask,
    setNewTask,
    filterProject,
    setFilterProject,
    editingTask,
    setEditingTask,
    changingStatusTask,
    setChangingStatusTask,
    loading,
    createTask,
    updateTask,
    deleteTask,
    handleDragEnd,
    changeTaskStatus,
  };
}
