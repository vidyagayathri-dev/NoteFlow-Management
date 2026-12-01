import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
  useLocation
} from "react-router-dom";
import "./App.css";

const initialNotes = [
  {
    id: "1",
    title: "React Learning Roadmap",
    content: "Learn React components, props, state, hooks and React Router.",
    category: "Learning",
    date: new Date().toISOString()
  },
  {
    id: "2",
    title: "Project Ideas",
    content: "Build a portfolio website, notes application and task manager.",
    category: "Projects",
    date: new Date().toISOString()
  },
  {
    id: "3",
    title: "Daily Goals",
    content: "Practice JavaScript, improve problem solving and learn new technologies.",
    category: "Personal",
    date: new Date().toISOString()
  }
];

function AppLayout() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("noteflow-notes");
      return saved ? JSON.parse(saved) : initialNotes;
    } catch {
      return initialNotes;
    }
  });

  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    localStorage.setItem("noteflow-notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content} ${note.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const deleteNote = (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes((previous) => previous.filter((note) => note.id !== id));
    }
  };

  const saveNote = (note) => {
    setNotes((previous) => {
      const exists = previous.some((item) => item.id === note.id);

      if (exists) {
        return previous.map((item) =>
          item.id === note.id ? note : item
        );
      }

      return [note, ...previous];
    });

    navigate("/");
  };

  const editingId = location.pathname.startsWith("/edit/")
    ? location.pathname.split("/").pop()
    : null;

  const selectedNote = notes.find((note) => note.id === editingId);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>NoteFlow<span className="brand-dot">.</span></span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }>
            <span>▦</span> All Notes
            <span className="nav-count">{notes.length}</span>
          </NavLink>

          <NavLink to="/create" className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }>
            <span>＋</span> Create Note
          </NavLink>
        </nav>

        <p className="menu-label category-label">CATEGORIES</p>

        <div className="category-list">
          <button onClick={() => setSearch("Learning")}>
            <span className="category-dot purple"></span>
            Learning
          </button>
          <button onClick={() => setSearch("Projects")}>
            <span className="category-dot green"></span>
            Projects
          </button>
          <button onClick={() => setSearch("Personal")}>
            <span className="category-dot orange"></span>
            Personal
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">U</div>
          <div>
            <h4>My Workspace</h4>
            <p>Personal Notes</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Notes</div>

          <div className="topbar-right">
            <span className="status-dot"></span>
            <span>All changes saved</span>
          </div>
        </header>

        <section className="dashboard">
          <div className="welcome-section">
            <div>
              <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
              <h1>Your ideas, <span>organized.</span></h1>
              <p className="welcome-description">
                Capture your thoughts, organize your ideas and stay productive.
              </p>
            </div>

            <button className="primary-button" onClick={() => navigate("/create")}>
              + Create Note
            </button>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple-bg">▤</div>
              <p>Total Notes</p>
              <h2>{notes.length}</h2>
              <span>Your saved notes</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green-bg">✧</div>
              <p>Categories</p>
              <h2>{new Set(notes.map((note) => note.category)).size}</h2>
              <span>Organized topics</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange-bg">◷</div>
              <p>Recently Added</p>
              <h2>
                {notes.filter((note) =>
                  Date.now() - new Date(note.date).getTime() < 86400000
                ).length}
              </h2>
              <span>Added in last 24 hours</span>
            </div>
          </div>

          <div className="notes-heading">
            <div>
              <h2>My Notes</h2>
              <p>Manage and organize your thoughts.</p>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search your notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")}>×</button>
              )}
            </div>
          </div>

          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <article className="note-card" key={note.id}>
                <div className="note-card-top">
                  <span className={`note-category ${note.category.toLowerCase()}`}>
                    {note.category}
                  </span>

                  <button
                    className="delete-button"
                    title="Delete note"
                    onClick={() => deleteNote(note.id)}
                  >
                    ×
                  </button>
                </div>

                <h3>{note.title}</h3>
                <p className="note-content">{note.content}</p>

                <div className="note-footer">
                  <span>{new Date(note.date).toLocaleDateString()}</span>

                  <button
                    className="edit-button"
                    onClick={() => navigate(`/edit/${note.id}`)}
                  >
                    Edit Note →
                  </button>
                </div>
              </article>
            ))}

            {filteredNotes.length === 0 && (
              <div className="empty-state">
                <div>✧</div>
                <h3>No notes found</h3>
                <p>Try another search or create a new note.</p>
                <button
                  className="primary-button"
                  onClick={() => navigate("/create")}
                >
                  Create Note
                </button>
              </div>
            )}
          </div>
        </section>

        <Routes>
          <Route
            path="/create"
            element={<NoteEditor onSave={saveNote} />}
          />
          <Route
            path="/edit/:id"
            element={
              <NoteEditor
                onSave={saveNote}
                existingNote={selectedNote}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function NoteEditor({ onSave, existingNote }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState(existingNote?.title || "");
  const [content, setContent] = useState(existingNote?.content || "");
  const [category, setCategory] = useState(existingNote?.category || "Personal");

  useEffect(() => {
    if (id && !existingNote) {
      navigate("/", { replace: true });
    }
  }, [id, existingNote, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    onSave({
      id: existingNote?.id || Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      category,
      date: existingNote?.date || new Date().toISOString()
    });
  };

  if (id && !existingNote) return null;

  return (
    <div className="modal-overlay" onMouseDown={(e) => {
      if (e.target === e.currentTarget) navigate("/");
    }}>
      <form className="editor-modal" onSubmit={handleSubmit}>
        <div className="editor-header">
          <div>
            <p className="eyebrow">NOTE EDITOR</p>
            <h2>{existingNote ? "Edit Note" : "Create New Note"}</h2>
          </div>
          <button type="button" className="close-button" onClick={() => navigate("/")}>
            ×
          </button>
        </div>

        <label>Note Title</label>
        <input
          className="editor-input"
          type="text"
          placeholder="Enter your note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <label>Category</label>
        <select
          className="editor-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Personal</option>
          <option>Learning</option>
          <option>Projects</option>
        </select>

        <label>Note Content</label>
        <textarea
          className="editor-input editor-textarea"
          placeholder="Write your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="editor-actions">
          <button type="button" className="cancel-button" onClick={() => navigate("/")}>
            Cancel
          </button>
          <button type="submit" className="primary-button">
            {existingNote ? "Save Changes" : "Save Note"}
          </button>
        </div>
      </form>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
