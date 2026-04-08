const BASE_URL = 'http://localhost:3000/api';

export const login = async (identifier: string, password: string) => {
    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ identifier, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('neo_admin_token');
    
    const headers = {
        ...options.headers,
    } as Record<string, string>;

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        localStorage.removeItem('neo_admin_token');
        localStorage.removeItem('neo_admin_role');
        window.location.href = '/login';
        throw new Error('Unauthorized');
    }

    return response;
};

// Marketing API
export const getMarketingDashboard = async () => {
    const res = await apiFetch('/marketing/dashboard');
    if (!res.ok) throw new Error('Failed to fetch marketing dashboard');
    return res.json();
};

export const getAllProjects = async () => {
    const res = await apiFetch('/marketing/');
    if (!res.ok) throw new Error('Failed to fetch projects');
    return res.json();
};

export const createProject = async (formData: FormData) => {
    const res = await apiFetch('/marketing/', {
        method: 'POST',
        body: formData,
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to create project');
    }
    return res.json();
};

export const updateProject = async (id: string, formData: FormData) => {
    const res = await apiFetch(`/marketing/${id}`, {
        method: 'PUT',
        body: formData,
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update project');
    }
    return res.json();
};

export const deleteProject = async (id: string) => {
    const res = await apiFetch(`/marketing/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete project');
    }
    // For 204 No Content, we don't call res.json()
    if (res.status === 204) return null;
    return res.json();
};

// PR API
export const getPRDashboard = async () => {
    const res = await apiFetch('/pr/dashboard');
    if (!res.ok) throw new Error('Failed to fetch PR dashboard');
    return res.json();
};

export const getAllNews = async () => {
    const res = await apiFetch('/pr/');
    if (!res.ok) throw new Error('Failed to fetch news');
    return res.json();
};

export const createNews = async (formData: FormData) => {
    const res = await apiFetch('/pr/', {
        method: 'POST',
        body: formData,
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to create news');
    }
    return res.json();
};

export const updateNews = async (id: string, formData: FormData) => {
    const res = await apiFetch(`/pr/${id}`, {
        method: 'PUT',
        body: formData,
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to update news');
    }
    return res.json();
};

export const deleteNews = async (id: string) => {
    const res = await apiFetch(`/pr/${id}`, {
        method: 'DELETE',
    });
    if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Failed to delete news');
    }
    // For 204 No Content, we don't call res.json()
    if (res.status === 204) return null;
    return res.json();
};

// Public API
export const getPublicProjects = async () => {
    const res = await fetch(`${BASE_URL}/public/projects`);
    if (!res.ok) throw new Error('Failed to fetch public projects');
    return res.json();
};

export const getPublicNews = async () => {
    const res = await fetch(`${BASE_URL}/public/news`);
    if (!res.ok) throw new Error('Failed to fetch public news');
    return res.json();
};
