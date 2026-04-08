import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminMarketingPage.css';
import logoNeo from '../../../assets/Neo-Telemetri-removebg-PUTIH 1.png';
import * as api from '../../../services/apiService';

interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string | null;
  division: 'Programming' | 'Multimedia' | 'SKJ';
  category: 'Web' | 'Mobile' | 'ThreeD' | 'UI_UX' | 'VideoEditing' | 'ProxmoxVE' | 'Docker' | 'Nextcloud';
  projectLink: string | null;
  creationDate: string;
  createdAt: string;
  updatedAt: string;
}

interface DashboardStats {
  totalProjects: number;
  divisionStats: {
    Programming: number;
    Multimedia: number;
    SKJ: number;
  };
}

const AdminMarketingPage: React.FC = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Filter & Pagination states
  const [filterDivision, setFilterDivision] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    creationDate: '',
    projectLink: '',
    division: 'Programming',
    category: 'Web',
    description: '',
  });
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (editingProject && editingProject.coverImage) {
      setPreviewUrl(editingProject.coverImage.startsWith('http') ? editingProject.coverImage : `http://localhost:3000${editingProject.coverImage}`);
    }
  }, [editingProject]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCoverFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const removeFile = () => {
    setCoverFile(null);
    setPreviewUrl(null);
    const input = document.getElementById('coverUpload') as HTMLInputElement;
    if (input) input.value = '';
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    fetchInitialData();
  }, [activeTab]);

  const fetchInitialData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'dashboard') {
        const res = await api.getMarketingDashboard();
        const data = res.data || res;
        
        // Use 'divisions' or 'divisionStats' from backend
        const rawStats = data.divisions || data.divisionStats;
        const normalizedStats = { Programming: 0, Multimedia: 0, SKJ: 0 };
        
        if (rawStats) {
          if (Array.isArray(rawStats)) {
            rawStats.forEach((item: any) => {
              const name = (item.division || item.name || item.type || "").toString().trim().toLowerCase();
              const count = Number(item._count?.division || item._count?.id || item.count || item._count || 0);
              
              if (name === 'programming') normalizedStats.Programming = count;
              else if (name === 'multimedia') normalizedStats.Multimedia = count;
              else if (name === 'skj') normalizedStats.SKJ = count;
            });
          } else if (typeof rawStats === 'object') {
            Object.keys(rawStats).forEach(key => {
              const count = Number(rawStats[key] || 0);
              const lowerKey = key.toLowerCase();
              
              if (lowerKey === 'programming') normalizedStats.Programming = count;
              else if (lowerKey === 'multimedia') normalizedStats.Multimedia = count;
              else if (lowerKey === 'skj') normalizedStats.SKJ = count;
            });
          }
        }
        
        data.divisionStats = normalizedStats;
        setDashboardStats(data);
      } else if (activeTab === 'catalogue') {
        const res = await api.getAllProjects();
        const data = res.data || res;
        setProjects(Array.isArray(data) ? data : []);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal memuat data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('neo_admin_token');
    localStorage.removeItem('neo_admin_role');
    navigate('/login');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'division') {
      let defaultCategory: any = 'Web';
      if (value === 'Multimedia') defaultCategory = 'ThreeD';
      else if (value === 'SKJ') defaultCategory = 'ProxmoxVE';
      
      setFormData(prev => ({ 
        ...prev, 
        division: value as any,
        category: defaultCategory
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const renderCategoryOptions = () => {
    switch (formData.division) {
      case 'Programming':
        return (
          <>
            <option value="Web">Web</option>
            <option value="Mobile">Mobile</option>
          </>
        );
      case 'Multimedia':
        return (
          <>
            <option value="ThreeD">3D</option>
            <option value="UI_UX">UI/UX</option>
            <option value="VideoEditing">Video Editing</option>
          </>
        );
      case 'SKJ':
        return (
          <>
            <option value="ProxmoxVE">Proxmox VE</option>
            <option value="Docker">Docker</option>
            <option value="Nextcloud">Nextcloud</option>
          </>
        );
      default:
        return null;
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('division', formData.division);
      data.append('category', formData.category);
      data.append('creationDate', new Date(formData.creationDate).toISOString());
      if (formData.projectLink) data.append('projectLink', formData.projectLink);
      if (coverFile) data.append('coverImage', coverFile);

      if (activeTab === 'edit' && editingProject) {
        await api.updateProject(editingProject.id, data);
        setSuccessMessage('Project berhasil diperbarui!');
      } else {
        await api.createProject(data);
        setSuccessMessage('Project berhasil dipublish!');
      }
      
      resetForm();
      setActiveTab('catalogue');
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal menyimpan project');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      creationDate: '',
      projectLink: '',
      division: 'Programming',
      category: 'Web',
      description: '',
    });
    setCoverFile(null);
    setEditingProject(null);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteTargetId(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (deleteTargetId === null) return;
    
    setIsLoading(true);
    try {
      await api.deleteProject(deleteTargetId);
      setProjects(projects.filter(p => p.id !== deleteTargetId));
      setShowDeleteConfirm(false);
      setDeleteTargetId(null);
      setSuccessMessage('Project berhasil dihapus dari sistem.');
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal menghapus project');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      creationDate: project.creationDate.split('T')[0],
      projectLink: project.projectLink || '',
      division: project.division,
      category: project.category,
      description: project.description,
    });
    setActiveTab('edit');
  };

  const getPillClass = (division: string) => {
    switch (division) {
      case 'Programming': return 'pill-programming';
      case 'Multimedia': return 'pill-multimedia';
      case 'SKJ': return 'pill-skj';
      default: return '';
    }
  };

  const getPercent = (count: number) => {
    if (!dashboardStats || dashboardStats.totalProjects === 0) return 0;
    return Math.round((count / dashboardStats.totalProjects) * 100);
  };

  // Logic for filtering and pagination
  const filteredProjects = projects.filter((project) => {
    const matchesDivision = filterDivision === 'All' || project.division === filterDivision;
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesDivision && matchesSearch;
  });

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleFilterChange = (division: string) => {
    setFilterDivision(division);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  return (
    <div className="admin-neo-layout">
      {/* Sidebar */}
      <aside className="admin-neo-sidebar">
        <div className="admin-neo-sidebar-logo">
          <img src={logoNeo} alt="Neo Telemetri" style={{ width: '140px', height: 'auto', display: 'block', margin: '0 auto' }} />
        </div>
        <nav className="admin-neo-sidebar-nav">
          <ul>
            <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              Dashboard
            </li>
            <li className={activeTab === 'catalogue' ? 'active' : ''} onClick={() => setActiveTab('catalogue')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              Project Catalogue
            </li>
            <li className={activeTab === 'add' ? 'active' : ''} onClick={() => setActiveTab('add')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
              Add New Project
            </li>
          </ul>
        </nav>
        <div className="admin-neo-sidebar-footer">
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-neo-main-container">
        {/* Header */}
        <header className="admin-neo-header">
          <div className="header-title">
            {activeTab === 'dashboard' ? 'Dashboard' 
              : activeTab === 'catalogue' ? 'Katalog Project' 
              : activeTab === 'edit' ? 'Edit Project' 
              : 'Add New Project'}
          </div>
          <div className="header-profile-container" ref={dropdownRef}>
            <div className="header-profile" onClick={() => setShowProfileDropdown(!showProfileDropdown)} style={{ cursor: 'pointer' }}>
              <div className="profile-avatar">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            </div>
            {showProfileDropdown && (
              <div className="profile-dropdown">
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="admin-neo-content">
          {errorMessage && (
            <div className="error-alert" style={{ backgroundColor: '#fff5f5', color: '#e53e3e', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #feb2b2' }}>
              {errorMessage}
              <button onClick={() => setErrorMessage('')} style={{ float: 'right', background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer', fontWeight: 'bold' }}>×</button>
            </div>
          )}

          {isLoading && activeTab === 'dashboard' && (
            <div className="skeleton-dashboard">
              <div className="skeleton skeleton-title"></div>
              <div className="skeleton skeleton-subtitle"></div>
              <div className="dashboard-cards-container">
                <div className="card total-projects-card">
                  <div className="skeleton skeleton-circle"></div>
                  <div className="skeleton skeleton-text" style={{ marginTop: '1rem', width: '60%' }}></div>
                  <div className="dark-inner-card" style={{ background: '#edf2f7' }}>
                    <div className="skeleton skeleton-title" style={{ width: '40%', height: '60px' }}></div>
                    <div className="skeleton skeleton-text" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div className="card division-projects-card">
                  <div className="skeleton skeleton-title" style={{ width: '30%', marginBottom: '2.5rem' }}></div>
                  <div className="progress-list">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="progress-item">
                        <div className="progress-item-header">
                          <div className="skeleton skeleton-pill"></div>
                          <div className="skeleton skeleton-text" style={{ width: '20%' }}></div>
                        </div>
                        <div className="skeleton skeleton-bar"></div>
                        <div className="skeleton skeleton-text" style={{ width: '15%', marginTop: '0.5rem' }}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {isLoading && activeTab === 'catalogue' && (
            <div className="skeleton-catalogue">
              <div className="catalogue-header">
                <div className="catalogue-header-text">
                  <div className="skeleton skeleton-title"></div>
                  <div className="skeleton skeleton-subtitle"></div>
                </div>
                <div className="skeleton skeleton-button"></div>
              </div>
              <div className="catalogue-filters">
                <div className="skeleton skeleton-pill" style={{ width: '300px', height: '44px' }}></div>
                <div className="skeleton skeleton-button" style={{ width: '300px' }}></div>
              </div>
              <div className="table-container">
                <div className="skeleton skeleton-row" style={{ height: '50px', marginBottom: '0' }}></div>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="skeleton skeleton-row" style={{ borderTop: '1px solid #edf2f7', marginBottom: '0', height: '60px' }}></div>
                ))}
              </div>
            </div>
          )}

          {!isLoading && activeTab === 'dashboard' && (
            <>
              <div className="dashboard-page-header">
                <h1>Marketing Neo Telemetri</h1>
                <p>Monitoring peforma marketing dan project</p>
              </div>

              <div className="dashboard-cards-container">
                {/* Left Card: Total Projects */}
                <div className="card total-projects-card">
                  <div className="card-header-icon">
                    <div className="star-icon-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    </div>
                  </div>
                  <h3 className="card-top-title">Total Projects</h3>
                  <div className="dark-inner-card">
                    <div className="big-number">{dashboardStats?.totalProjects || 0}</div>
                    <div className="big-label">Projects</div>
                  </div>
                </div>

                {/* Right Card: Projects by Division */}
                <div className="card division-projects-card">
                  <h3 className="card-internal-title">Projects by Division</h3>
                  
                  <div className="progress-list">
                    {/* Programming */}
                    <div className="progress-item">
                      <div className="progress-item-header">
                        <span className="pill pill-programming">Programming</span>
                        <span className="project-count">{dashboardStats?.divisionStats?.Programming || 0} Projects</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar bg-blue" style={{ width: `${getPercent(dashboardStats?.divisionStats?.Programming || 0)}%` }}></div>
                      </div>
                      <div className="progress-percent">{getPercent(dashboardStats?.divisionStats?.Programming || 0)}% of total</div>
                    </div>

                    {/* Multimedia */}
                    <div className="progress-item">
                      <div className="progress-item-header">
                        <span className="pill pill-multimedia">Multimedia</span>
                        <span className="project-count">{dashboardStats?.divisionStats?.Multimedia || 0} Projects</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar bg-red" style={{ width: `${getPercent(dashboardStats?.divisionStats?.Multimedia || 0)}%` }}></div>
                      </div>
                      <div className="progress-percent">{getPercent(dashboardStats?.divisionStats?.Multimedia || 0)}% of total</div>
                    </div>

                    {/* SKJ */}
                    <div className="progress-item">
                      <div className="progress-item-header">
                        <span className="pill pill-skj">SKJ</span>
                        <span className="project-count">{dashboardStats?.divisionStats?.SKJ || 0} Projects</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar bg-green" style={{ width: `${getPercent(dashboardStats?.divisionStats?.SKJ || 0)}%` }}></div>
                      </div>
                      <div className="progress-percent">{getPercent(dashboardStats?.divisionStats?.SKJ || 0)}% of total</div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'catalogue' && (
            <div className="catalogue-container">
              <div className="catalogue-header">
                <div className="catalogue-header-text">
                  <h1>Project Catalog</h1>
                  <p>Menampilkan total <strong>{filteredProjects.length}</strong> project</p>
                </div>
                <button className="add-project-btn" onClick={() => { resetForm(); setActiveTab('add'); }}>
                  <svg style={{width:'18px', height:'18px', marginRight:'8px'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  Add Project
                </button>
              </div>

              <div className="catalogue-filters">
                <div className="filter-pills">
                  {['All', 'Programming', 'Multimedia', 'SKJ'].map(division => (
                    <button 
                      key={division}
                      className={`filter-pill ${filterDivision === division ? 'active' : ''}`}
                      onClick={() => handleFilterChange(division)}
                    >
                      {division}
                    </button>
                  ))}
                </div>
                <div className="search-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input 
                    type="text" 
                    placeholder="Cari project..." 
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>
              </div>

              <div className="table-container">
                <table className="catalogue-table">
                  <thead>
                    <tr>
                      <th style={{width: '60px'}}>#</th>
                      <th>NAMA PROJECT</th>
                      <th>DIVISI</th>
                      <th>TANGGAL RILIS</th>
                      <th style={{width: '120px', textAlign: 'center'}}>AKSI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentProjects.length > 0 ? (
                      currentProjects.map((project, index) => (
                        <tr key={project.id}>
                          <td>{indexOfFirstItem + index + 1}</td>
                          <td className="font-medium">{project.name}</td>
                          <td>
                            <span className={`pill ${getPillClass(project.division)}`}>
                              {project.division}
                            </span>
                          </td>
                          <td>
                            {new Date(project.creationDate).toLocaleDateString('id-ID', { 
                              day: '2-digit', 
                              month: 'long', 
                              year: 'numeric' 
                            })}
                          </td>
                          <td>
                            <div className="action-buttons" style={{justifyContent: 'center'}}>
                              <button 
                                className="btn-edit" 
                                title="Edit"
                                onClick={() => handleEditClick(project)}
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                              </button>
                              <button 
                                className="btn-delete" 
                                title="Hapus"
                                onClick={() => handleDeleteClick(project.id)}
                              >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                          <div style={{color: '#94a3b8', fontSize: '0.95rem'}}>
                            <svg style={{width: '48px', height: '48px', margin: '0 auto 1rem', opacity: 0.2}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                            Tidak ada project yang sesuai dengan filter/pencarian Anda.
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="catalogue-footer">
                <div className="catalogue-info">
                  {filteredProjects.length > 0 ? (
                    <>Showing <strong>{indexOfFirstItem + 1}</strong> to <strong>{Math.min(indexOfLastItem, filteredProjects.length)}</strong> of <strong>{filteredProjects.length}</strong> projects</>
                  ) : (
                    <>Showing <strong>0</strong> projects</>
                  )}
                </div>
                {totalPages > 1 && (
                  <div className="pagination">
                    <button 
                      className="page-btn" 
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      title="Previous Page"
                    >
                      &larr;
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button 
                        key={i + 1}
                        className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                        onClick={() => handlePageChange(i + 1)}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button 
                      className="page-btn" 
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      title="Next Page"
                    >
                      &rarr;
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {(activeTab === 'add' || activeTab === 'edit') && (
            <form className="add-project-container" onSubmit={handlePublish}>
              <div className="dashboard-page-header">
                <h1>{activeTab === 'add' ? 'Add New Project' : 'Edit Project'}</h1>
                <p>{activeTab === 'add' ? 'Rekap project yang pernah dikerjakan' : 'Perbarui informasi detail project'}</p>
              </div>

              <div className="add-project-card">
                <div className="form-group">
                  <label>Project Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., Web Bakti Unand" className="form-input" required />
                </div>
                
                <div className="form-group">
                  <label>Project Creation Date</label>
                  <input type="date" name="creationDate" value={formData.creationDate} onChange={handleInputChange} className="form-input" required />
                </div>
                
                <div className="form-group">
                  <label>Link Project</label>
                  <input type="url" name="projectLink" value={formData.projectLink} onChange={handleInputChange} placeholder="https...." className="form-input" />
                </div>
                
                <div className="form-group">
                  <label>Division</label>
                  <select name="division" value={formData.division} onChange={handleInputChange} className="form-select" required>
                    <option value="Multimedia">Multimedia dan Design</option>
                    <option value="SKJ">Sistem Komputer dan Jaringan</option>
                    <option value="Programming">Programming</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="form-select" required>
                    {renderCategoryOptions()}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Project Description</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Describe the project..." className="form-textarea" rows={4} required></textarea>
                </div>

                <div className="upload-dropzone" style={{ position: 'relative' }}>
                  {previewUrl ? (
                    <div className="preview-container" style={{ width: '100%', height: '100%', position: 'relative' }}>
                      <img src={previewUrl} alt="Preview" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
                      <button 
                        type="button" 
                        onClick={removeFile}
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          background: 'rgba(255, 0, 0, 0.7)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '50%',
                          width: '24px',
                          height: '24px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold'
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="upload-content">
                      <h4>{activeTab === 'add' ? 'Upload Project Cover' : 'Update Project Cover'}</h4>
                      <p>Drag and drop or click to upload</p>
                      <input type="file" id="coverUpload" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
                      <button type="button" className="upload-btn" onClick={() => document.getElementById('coverUpload')?.click()}>
                        Upload
                      </button>
                    </div>
                  )}
                  <input type="file" id="coverUpload" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
                </div>
              </div>

              <div className="add-project-actions">
                <button type="button" className="btn-cancel" onClick={() => { resetForm(); setActiveTab(activeTab === 'edit' ? 'catalogue' : 'dashboard'); }}>Batalkan</button>
                <button type="submit" className="btn-publish" disabled={isLoading}>
                  {isLoading ? 'Processing...' : activeTab === 'add' ? 'Publish Project' : 'Update Project'}
                </button>
              </div>
            </form>
          )}
        </main>

        {/* Footer */}
        <footer className="admin-neo-footer">
          <div className="footer-left">© 2026 Neo Telemetri Marketing Panel. All rights reserved.</div>
          <div className="footer-right">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </footer>
      </div>

      {/* MODALS */}
      {successMessage !== '' && (
        <div className="modal-overlay">
          <div className="modal-content text-center">
            <div className="modal-icon success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3>Berhasil!</h3>
            <p>{successMessage}</p>
            <div className="modal-actions center-actions">
              <button className="btn-publish" onClick={() => setSuccessMessage('')}>Tutup</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Konfirmasi Penghapusan</h3>
              <button className="close-modal-btn" onClick={() => setShowDeleteConfirm(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Apakah Anda yakin ingin menghapus project ini? Tindakan ini tidak dapat dibatalkan dan akan terhapus dari sistem sepenuhnya.</p>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowDeleteConfirm(false)}>Batal</button>
              <button className="btn-delete-confirm" onClick={confirmDelete}>Hapus</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminMarketingPage;
