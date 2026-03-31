import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPRPage.css';
import logoNeo from '../../../assets/Neo-Telemetri-removebg-PUTIH 1.png';
import * as api from '../../../services/apiService';

interface News {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  coverImage: string | null;
  createdAt: string;
  updatedAt: string;
}

interface DashboardStats {
  totalNews: number;
  latestNews: News[];
}

const AdminPRPage: React.FC = () => {
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Data states
  const [news, setNews] = useState<News[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [editingNews, setEditingNews] = useState<News | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    shortDescription: '',
    content: '',
  });
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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
        const res = await api.getPRDashboard();
        const stats = res.data || res;
        setDashboardStats(stats);
      } else if (activeTab === 'catalogue') {
        const res = await api.getAllNews();
        const data = res.data || res;
        setNews(Array.isArray(data) ? data : []);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('shortDescription', formData.shortDescription);
      data.append('content', formData.content);
      if (coverFile) data.append('coverImage', coverFile);

      if (activeTab === 'edit' && editingNews) {
        await api.updateNews(editingNews.id, data);
        setSuccessMessage('Berita berhasil diperbarui!');
      } else {
        await api.createNews(data);
        setSuccessMessage('Berita berhasil dipublish!');
      }
      
      resetForm();
      setActiveTab('catalogue');
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal menyimpan berita');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      shortDescription: '',
      content: '',
    });
    setCoverFile(null);
    setPreviewUrl(null);
    setEditingNews(null);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteTargetId(id);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (deleteTargetId === null) return;
    
    setIsLoading(true);
    try {
      await api.deleteNews(deleteTargetId);
      setNews(news.filter(p => p.id !== deleteTargetId));
      setShowDeleteConfirm(false);
      setDeleteTargetId(null);
      setSuccessMessage('Berita berhasil dihapus dari sistem.');
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal menghapus berita');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = (item: News) => {
    setEditingNews(item);
    if (item.coverImage) {
      setPreviewUrl(item.coverImage.startsWith('http') ? item.coverImage : `http://localhost:3000${item.coverImage}`);
    }
    setFormData({
      title: item.title,
      shortDescription: item.shortDescription,
      content: item.content,
    });
    setActiveTab('edit');
  };

  const isNew = (dateString: string) => {
    const createdDate = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - createdDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  };

  // Logic for pagination
  const totalPages = Math.ceil(news.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentNews = news.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="admin-pr-layout">
      {/* Sidebar */}
      <aside className="admin-pr-sidebar">
        <div className="admin-pr-sidebar-logo">
          <img src={logoNeo} alt="Neo Telemetri" style={{ width: '140px', height: 'auto', display: 'block', margin: '0 auto' }} />
        </div>
        <nav className="admin-pr-sidebar-nav">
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
              News Catalogue
            </li>
            <li className={activeTab === 'add' ? 'active' : ''} onClick={() => setActiveTab('add')}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
              Add New News
            </li>
          </ul>
        </nav>
        <div className="admin-pr-sidebar-footer">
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

      {/* Main Container */}
      <div className="admin-pr-main-container">
        {/* Header */}
        <header className="admin-pr-header">
          <div className="header-title">
            {activeTab === 'dashboard' ? 'Dashboard' 
              : activeTab === 'catalogue' ? 'News Catalogue' 
              : 'Add New News'}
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

        <main className="admin-pr-content">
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
              <div className="pr-cards-container">
                <div className="pr-stat-card">
                  <div className="skeleton skeleton-circle"></div>
                  <div className="skeleton skeleton-text" style={{ marginTop: '1.5rem', width: '40%' }}></div>
                  <div className="skeleton skeleton-title" style={{ width: '20%' }}></div>
                </div>
                <div className="pr-stat-card">
                  <div className="skeleton skeleton-circle"></div>
                  <div className="skeleton skeleton-text" style={{ marginTop: '1.5rem', width: '40%' }}></div>
                  <div className="skeleton skeleton-title" style={{ width: '20%' }}></div>
                </div>
              </div>
              <div className="pr-news-table-container">
                <div className="pr-news-header">
                  <div className="skeleton skeleton-text" style={{ width: '15%', marginBottom: 0 }}></div>
                  <div className="skeleton skeleton-text" style={{ width: '5%', marginBottom: 0 }}></div>
                </div>
                <div className="skeleton skeleton-row" style={{ height: '40px', marginBottom: 0 }}></div>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="skeleton skeleton-row" style={{ height: '60px', marginBottom: 0, borderTop: '1px solid #edf2f7' }}></div>
                ))}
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
              <div className="pr-news-table-container">
                <div className="skeleton skeleton-row" style={{ height: '40px', marginBottom: 0 }}></div>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="skeleton skeleton-row" style={{ height: '60px', marginBottom: 0, borderTop: '1px solid #edf2f7' }}></div>
                ))}
              </div>
            </div>
          )}

          {!isLoading && activeTab === 'dashboard' && (
            <>
              <div className="dashboard-page-header">
                <h1>Public Relation Neo Telemetri</h1>
                <p>Upload berita terbaru dan detailnya lebih lanjut</p>
              </div>

              {/* Cards */}
              <div className="pr-cards-container">
                <div className="pr-stat-card">
                  <div className="pr-stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="9" y1="21" x2="9" y2="9"></line>
                    </svg>
                  </div>
                  <div className="pr-stat-title">Total Berita</div>
                  <div className="pr-stat-value">{dashboardStats?.totalNews || 0}</div>
                </div>
                
                <div className="pr-stat-card">
                  <div className="pr-stat-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polygon points="12 4 14.59 9.3 20 10.05 16 13.9 17.06 19.3 12 16.65 6.94 19.3 8 13.9 4 10.05 9.41 9.3 12 4"></polygon>
                    </svg>
                  </div>
                  <div className="pr-stat-title">Berita Terbaru</div>
                  <div className="pr-stat-value">{dashboardStats?.latestNews?.length || 0}</div>
                </div>
              </div>

              {/* Table */}
              <div className="pr-news-table-container">
                <div className="pr-news-header">
                  <h3>Berita Terkini</h3>
                  <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('catalogue'); }}>View All</a>
                </div>
                <table className="pr-news-table">
                  <thead>
                    <tr>
                      <th>NEWS TITLE</th>
                      <th>DESCRIPTION</th>
                      <th>CREATED DATE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardStats?.latestNews && dashboardStats.latestNews.length > 0 ? 
                      [...dashboardStats.latestNews]
                        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                        .map((item) => (
                      <tr key={item.id}>
                        <td className="pr-news-title">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            {item.title}
                            {isNew(item.createdAt) && <span className="new-badge">New</span>}
                          </div>
                        </td>
                        <td>{item.shortDescription}</td>
                        <td>{new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-edit" onClick={() => handleEditClick(item)}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                              </svg>
                            </button>
                            <button className="btn-delete" onClick={() => handleDeleteClick(item.id)}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>Tidak ada berita terbaru</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'catalogue' && (
            <div className="catalogue-container">
              <div className="catalogue-header">
                <div className="catalogue-header-text">
                  <h1>News Catalog</h1>
                  <p>Rekap berita yang pernah diupload</p>
                </div>
                <button className="add-project-btn" onClick={() => { resetForm(); setActiveTab('add'); }}>Add New News</button>
              </div>

              <div className="pr-news-table-container margin-top-2">
                <table className="pr-news-table">
                  <thead>
                    <tr>
                      <th>NO</th>
                      <th>NEWS TITLE</th>
                      <th>DESCRIPTION</th>
                      <th>CREATED DATE</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentNews.length > 0 ? currentNews.map((item, index) => (
                      <tr key={item.id}>
                        <td>{indexOfFirstItem + index + 1}</td>
                        <td className="pr-news-title">{item.title}</td>
                        <td>{item.shortDescription}</td>
                        <td>{new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-edit" onClick={() => handleEditClick(item)}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                              </svg>
                            </button>
                            <button className="btn-delete" onClick={() => handleDeleteClick(item.id)}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#718096' }}>Tidak ada berita ditemukan</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="pr-pagination">
                  <button 
                    className="page-btn-icon" 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    &lt;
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
                    className="page-btn-icon" 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    &gt;
                  </button>
                </div>
              )}
            </div>
          )}

          {(activeTab === 'add' || activeTab === 'edit') && (
            <form className="add-project-container" onSubmit={handlePublish}>
              <div className="dashboard-page-header">
                <h1>{activeTab === 'add' ? 'Add New News' : 'Edit News'}</h1>
                <p>{activeTab === 'add' ? 'Rekap berita yang pernah diupload' : 'Perbarui informasi berita yang sudah ada'}</p>
              </div>

              <div className="add-project-card pr-form-card">
                <div className="form-group">
                  <label>News Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="e.g., Open recruitment neo" className="form-input" required />
                </div>
                
                <div className="form-group">
                  <label>Short Description</label>
                  <input type="text" name="shortDescription" value={formData.shortDescription} onChange={handleInputChange} placeholder="acara perekrutan anggota baru" className="form-input" required />
                </div>
                
                <div className="form-group rich-text-container">
                  <div className="rte-toolbar">
                    <button type="button" className="rte-btn"><b>B</b></button>
                    <button type="button" className="rte-btn"><i>I</i></button>
                    <button type="button" className="rte-btn"><u>U</u></button>
                    <div className="rte-divider"></div>
                    <button type="button" className="rte-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg></button>
                    <div className="rte-divider"></div>
                    <button type="button" className="rte-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg></button>
                  </div>
                  <textarea name="content" value={formData.content} onChange={handleInputChange} placeholder="write the news here..." className="rte-textarea" rows={10} required></textarea>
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
                      <h4>{activeTab === 'add' ? 'Upload News Cover' : 'Update News Cover'}</h4>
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
                  {isLoading ? 'Processing...' : activeTab === 'add' ? 'Publish News' : 'Update News'}
                </button>
              </div>
            </form>
          )}
        </main>

        {/* Footer */}
        <footer className="admin-pr-footer">
          <div className="footer-left">© 2026 Neo Telemetri PR Panel. All rights reserved.</div>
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
              <button className="btn-publish" onClick={() => setSuccessMessage('')} style={{ backgroundColor: '#171b36', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: '24px', cursor: 'pointer' }}>Tutup</button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#1a202c', fontWeight: 700 }}>Konfirmasi Penghapusan</h3>
              <button className="close-modal-btn" onClick={() => setShowDeleteConfirm(false)} style={{ background: 'transparent', border: 'none', fontSize: '1.75rem', color: '#a0aec0', cursor: 'pointer' }}>×</button>
            </div>
            <div className="modal-body">
              <p style={{ color: '#4a5568', margin: '0 0 2rem 0', lineHeight: 1.6 }}>Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan dan akan terhapus dari sistem sepenuhnya.</p>
            </div>
            <div className="modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button className="btn-cancel" onClick={() => setShowDeleteConfirm(false)} style={{ backgroundColor: '#e2e8f0', color: '#4a5568', border: 'none', borderRadius: '24px', padding: '0.75rem 2rem', fontWeight: 600, cursor: 'pointer' }}>Batal</button>
              <button className="btn-delete-confirm" onClick={confirmDelete} style={{ backgroundColor: '#e53e3e', color: '#fff', border: 'none', borderRadius: '24px', padding: '0.75rem 2rem', fontWeight: 600, cursor: 'pointer' }}>Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPRPage;
