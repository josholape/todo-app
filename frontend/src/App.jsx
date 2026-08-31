import { useState, useEffect } from 'react';
import './App.css';
import { Calendar, Pencil, X, RotateCcw, Trash2, LogOut } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';

const API_URL = 'http://localhost:5000/api/todos';
const AUTH_URL = 'http://localhost:5000/api/auth';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [todos, setTodos] = useState([]);
  const [trashedTodos, setTrashedTodos] = useState([]);
  const [showTrash, setShowTrash] = useState(false);
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const [category, setCategory] = useState('Other');
  const [editCategory, setEditCategory] = useState('Other');

  // On first load, check if we have a saved login
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setAuthLoading(false);
  }, []);

  // Fetch todos once we know who's logged in
  useEffect(() => {
    if (token) {
      fetchTodos();
    }
  }, [token]);

  const handleLoginSuccess = async (credentialResponse) => {
    const res = await fetch(`${AUTH_URL}/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: credentialResponse.credential }),
    });
    const data = await res.json();

    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    setTodos([]);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  });

  const fetchTodos = async () => {
    const res = await fetch(API_URL, { headers: authHeaders() });
    const data = await res.json();
    setTodos(data);
  };

  const fetchTrash = async () => {
    const res = await fetch(`${API_URL}/trash`, { headers: authHeaders() });
    const data = await res.json();
    setTrashedTodos(data);
  };

  const openTrash = () => {
    setShowTrash(true);
    fetchTrash();
  };

  const closeTrash = () => {
    setShowTrash(false);
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    await fetch(API_URL, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ text, dueDate: dueDate || null, category }),
    });

    setText('');
    setDueDate('');
    setCategory('Other');
    fetchTodos();
  };

  const toggleComplete = async (todo) => {
    await fetch(`${API_URL}/${todo._id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ completed: !todo.completed }),
    });

    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });

    fetchTodos();
  };

  const restoreTodo = async (id) => {
    await fetch(`${API_URL}/${id}/restore`, {
      method: 'PUT',
      headers: authHeaders(),
    });

    fetchTrash();
    fetchTodos();
  };

  const permanentlyDeleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}/permanent`, {
      method: 'DELETE',
      headers: authHeaders(),
    });

    fetchTrash();
  };

  const startEditing = (todo) => {
    setEditingId(todo._id);
    setEditText(todo.text);
    setEditDueDate(todo.dueDate ? todo.dueDate.split('T')[0] : '');
    setEditCategory(todo.category || 'Other');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
    setEditDueDate('');
    setEditCategory('Other');
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;

    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({
        text: editText,
        dueDate: editDueDate || null,
        category: editCategory,
      }),
    });

    setEditingId(null);
    setEditText('');
    setEditDueDate('');
    setEditCategory('Other');
    fetchTodos();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (authLoading) {
    return <div className="app"><p>Loading...</p></div>;
  }

  if (!user) {
    return (
      <div className="app login-screen">
        <h1>Todos</h1>
        <p className="login-subtitle">Sign in to manage your todos</p>
        <div className="login-button-wrapper">
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={() => console.log('Login Failed')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="header-row">
        <h1>Todos</h1>
        <div className="header-actions">
          <button className="trash-toggle" onClick={showTrash ? closeTrash : openTrash}>
            <Trash2 size={16} /> {showTrash ? 'Back to Todos' : 'Trash'}
          </button>
        </div>
      </div>

      <div className="user-bar">
        <img src={user.picture} alt={user.name} className="user-avatar" />
        <span className="user-name">{user.name}</span>
        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={14} /> Sign out
        </button>
      </div>

      {showTrash ? (
        <ul>
          {trashedTodos.length === 0 && <p className="empty-msg">Trash is empty.</p>}
          {trashedTodos.map((todo) => (
            <li key={todo._id}>
              <div className="todo-info">
                <span className="trashed-text">{todo.text}</span>
                <div className="meta-row">
                  {todo.dueDate && (
                    <span className="due-date">
                      <Calendar size={14} /> {formatDate(todo.dueDate)}
                    </span>
                  )}
                  <span className={`category-badge category-${todo.category}`}>
                    {todo.category}
                  </span>
                </div>
              </div>
              <div className="actions">
                <button onClick={() => restoreTodo(todo._id)} title="Restore">
                  <RotateCcw size={16} />
                </button>
                <button
                  className="delete-btn"
                  onClick={() => permanentlyDeleteTodo(todo._id)}
                  title="Delete permanently"
                >
                  <X size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <form onSubmit={addTodo} className="todo-form">
            <input
              type="text"
              placeholder="Add a new todo..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="text-input"
            />
            <div className="form-row">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Shopping">Shopping</option>
                <option value="Other">Other</option>
              </select>
              <button type="submit">Add</button>
            </div>
          </form>

          <ul>
            {todos.map((todo) => (
              <li key={todo._id} className={todo.completed ? 'completed' : ''}>
                {editingId === todo._id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      autoFocus
                      className="edit-text-input"
                    />
                    <div className="edit-row">
                      <input
                        type="date"
                        value={editDueDate}
                        onChange={(e) => setEditDueDate(e.target.value)}
                      />
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                      >
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="actions">
                        <button onClick={() => saveEdit(todo._id)}>Save</button>
                        <button onClick={cancelEditing}>Cancel</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="todo-info">
                      <span onClick={() => toggleComplete(todo)}>{todo.text}</span>
                      <div className="meta-row">
                        {todo.dueDate && (
                          <span className="due-date">
                            <Calendar size={14} /> {formatDate(todo.dueDate)}
                          </span>
                        )}
                        <span className={`category-badge category-${todo.category}`}>
                          {todo.category}
                        </span>
                      </div>
                    </div>
                    <div className="actions">
                      <button onClick={() => startEditing(todo)}>
                        <Pencil size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => deleteTodo(todo._id)}>
                        <X size={16} />
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;