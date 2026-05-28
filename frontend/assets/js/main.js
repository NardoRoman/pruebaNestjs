const API_URL = 'http://localhost:3000/tasks';

// ============================================
// DOM Elements
// ============================================
const taskForm = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const descriptionInput = document.getElementById('task-description');
const tasksContainer = document.getElementById('tasks-container');
const loadingSkeleton = document.getElementById('loading-skeleton');
const emptyState = document.getElementById('empty-state');
const errorState = document.getElementById('error-state');
const statsTotal = document.getElementById('stats-total');
const statsCompleted = document.getElementById('stats-completed');
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const btnCreate = document.getElementById('btn-create');



// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-500/90 text-white',
        error: 'bg-red-500/90 text-white',
        info: 'bg-indigo-500/90 text-white',
    };
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
    };

    const toast = document.createElement('div');
    toast.className = `toast flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-lg backdrop-blur-sm ${colors[type]}`;
    toast.innerHTML = `<span class="text-base">${icons[type]}</span> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// API FUNCTIONS (Fetch)
// ============================================

// GET /tasks — Obtener todas las tareas
async function loadTasks() {
    loadingSkeleton.classList.remove('hidden');
    emptyState.classList.add('hidden');
    errorState.classList.add('hidden');

    try {
        const response = await fetch(API_URL);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const tasks = await response.json();
        renderTasks(tasks);
    } catch (error) {
        console.error('Error cargando tareas:', error);
        loadingSkeleton.classList.add('hidden');
        errorState.classList.remove('hidden');
        errorState.style.display = '';
    }
}

// POST /tasks — Crear una tarea
async function createTask(title, description) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return response.json();
}

// PUT /tasks/:id — Actualizar una tarea
async function updateTask(id, data) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return response.json();
}

// DELETE /tasks/:id — Eliminar una tarea
async function deleteTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return response.json();
}

// ============================================
// RENDER TASKS
// ============================================
function renderTasks(tasks) {
    loadingSkeleton.classList.add('hidden');
    errorState.classList.add('hidden');
    errorState.style.display = 'none';

    // Update stats
    statsTotal.textContent = `${tasks.length} tarea${tasks.length !== 1 ? 's' : ''}`;
    const completed = tasks.filter(t => t.completed).length;
    statsCompleted.textContent = `${completed} completada${completed !== 1 ? 's' : ''}`;

    if (tasks.length === 0) {
        tasksContainer.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    tasksContainer.innerHTML = tasks.map((task, index) => `
                <div 
                    class="glass-card rounded-2xl p-5 transition-all duration-300 group animate-fade-in-up" 
                    style="animation-delay: ${index * 0.05}s"
                    data-task-id="${task.id}"
                >
                    <div class="flex items-start gap-4">
                        <!-- Checkbox -->
                        <input 
                            type="checkbox" 
                            class="task-checkbox mt-0.5" 
                            ${task.completed ? 'checked' : ''} 
                            onchange="handleToggleComplete(${task.id}, this.checked)"
                            title="Marcar como ${task.completed ? 'pendiente' : 'completada'}"
                        >

                        <!-- Content -->
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-100'} transition-all duration-300">
                                ${escapeHtml(task.title)}
                            </h3>
                            ${task.description ? `
                                <p class="text-xs ${task.completed ? 'text-gray-600 line-through' : 'text-gray-400'} mt-1 transition-all duration-300">
                                    ${escapeHtml(task.description)}
                                </p>
                            ` : ''}
                            <div class="flex items-center gap-3 mt-2">
                                <span class="inline-flex items-center gap-1 text-[10px] ${task.completed ? 'text-emerald-400/60' : 'text-gray-600'}">
                                    ${task.completed
            ? '<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg> Completada'
            : '<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/></svg> Pendiente'
        }
                                </span>
                                <span class="text-[10px] text-gray-700">ID: ${task.id}</span>
                            </div>
                        </div>

                        <!-- Actions -->
                        <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <button 
                                onclick="openEditModal(${task.id}, '${escapeHtml(task.title).replace(/'/g, "\\'")}', '${escapeHtml(task.description || '').replace(/'/g, "\\'")}')"
                                class="p-2 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-violet-400 transition-all duration-200"
                                title="Editar tarea"
                            >
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                            </button>
                            <button 
                                onclick="handleDelete(${task.id})"
                                class="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all duration-200"
                                title="Eliminar tarea"
                            >
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
}

// ============================================
// EVENT HANDLERS
// ============================================

// Crear tarea
taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();

    if (!title) return;

    btnCreate.disabled = true;
    btnCreate.textContent = 'Creando...';

    try {
        await createTask(title, description);
        titleInput.value = '';
        descriptionInput.value = '';
        titleInput.focus();
        showToast('Tarea creada correctamente');
        await loadTasks();
    } catch (error) {
        showToast('Error al crear la tarea', 'error');
        console.error(error);
    } finally {
        btnCreate.disabled = false;
        btnCreate.textContent = 'Crear Tarea';
    }
});

// Toggle completada
async function handleToggleComplete(id, completed) {
    try {
        await updateTask(id, { completed });
        showToast(completed ? 'Tarea completada ✓' : 'Tarea marcada como pendiente', 'info');
        await loadTasks();
    } catch (error) {
        showToast('Error al actualizar', 'error');
        console.error(error);
    }
}

// Eliminar tarea
async function handleDelete(id) {
    if (!confirm('¿Eliminar esta tarea?')) return;

    // Animate out
    const taskEl = document.querySelector(`[data-task-id="${id}"]`);
    if (taskEl) {
        taskEl.classList.add('animate-fade-out-down');
        await new Promise(r => setTimeout(r, 300));
    }

    try {
        await deleteTask(id);
        showToast('Tarea eliminada');
        await loadTasks();
    } catch (error) {
        showToast('Error al eliminar', 'error');
        console.error(error);
        await loadTasks();
    }
}

// Modal de edición
function openEditModal(id, title, description) {
    document.getElementById('edit-id').value = id;
    document.getElementById('edit-title').value = title;
    document.getElementById('edit-description').value = description;
    editModal.style.display = 'flex';
}

function closeEditModal() {
    editModal.style.display = 'none';
}

editModal.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
});

editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const title = document.getElementById('edit-title').value.trim();
    const description = document.getElementById('edit-description').value.trim();

    try {
        await updateTask(id, { title, description });
        closeEditModal();
        showToast('Tarea actualizada');
        await loadTasks();
    } catch (error) {
        showToast('Error al actualizar', 'error');
        console.error(error);
    }
});

// Cerrar modal con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEditModal();
});

// ============================================
// UTILS
// ============================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// INIT — Cargar tareas al abrir la página
// ============================================
loadTasks();