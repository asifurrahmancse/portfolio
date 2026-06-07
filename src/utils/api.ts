const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Helper to get headers with JWT token if present
const getHeaders = (contentType: string | null = 'application/json') => {
  const headers: HeadersInit = {};
  if (contentType) {
    headers['Content-Type'] = contentType;
  }
  
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('admin_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return headers;
};

// Generic request wrapper
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Merge default headers
  const isFormData = options.body instanceof FormData;
  const headers = getHeaders(isFormData ? null : 'application/json');
  
  const config = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export interface Profile {
  id: number;
  name: string;
  professional_name: string;
  title: string;
  headline: string;
  bio_summary: string;
  bio_details: string;
  email: string;
  phone: string;
  location: string;
  resume_url: string;
  github: string;
  linkedin: string;
  email_link: string;
  stat_experience?: string;
  stat_projects?: string;
  stat_education?: string;
  stat_company?: string;
}

export interface Skill {
  id: number;
  name: string;
  level: string;
  category: 'Front-End' | 'Back-End' | 'Database' | 'Security' | 'DevOps & Tools' | 'QA & Automation' | 'Engineering';
  sort_order?: number;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  desc: string; // Matches frontend model
  year: string;
  role: string;
  tech: string[];
  details: string[];
  live: string;
  repo: string;
  imageUrl?: string;
  problem?: string;
  value?: string;
  isFeatured?: boolean;
  sortOrder?: number;
}

export interface WorkExperience {
  id: number;
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  tech: string[];
  sort_order?: number;
}

export interface Education {
  id: number;
  title: string;
  location: string;
  year: string;
  desc: string; // Matches frontend model
  sortOrder?: number;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  featured: boolean;
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  status: 'unread' | 'read';
  created_at: string;
}

export interface BankingExpertise {
  id: string;
  title: string;
  description: string;
  impact: string;
  stack: string[];
  sortOrder?: number;
}

export interface Statistic {
  id: number;
  label: string;
  value: number;
  suffix: string;
  sortOrder?: number;
}

// API CLIENT MODULE
export const api = {
  // Auth
  async login(username: string, password: string): Promise<{ token: string; username: string }> {
    const res = await request<{ token: string; username: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    if (res.token) {
      localStorage.setItem('admin_token', res.token);
      localStorage.setItem('admin_user', res.username);
    }
    return res;
  },

  logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  },

  async verifyToken(): Promise<{ ok: boolean; user: any }> {
    return request<{ ok: boolean; user: any }>('/auth/verify');
  },

  // Profile
  async getProfile(): Promise<Profile> {
    return request<Profile>('/profile');
  },

  async updateProfile(data: Partial<Profile>): Promise<Profile> {
    return request<Profile>('/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Skills
  async getSkills(): Promise<Skill[]> {
    return request<Skill[]>('/skills');
  },

  async addSkill(data: Omit<Skill, 'id'>): Promise<Skill> {
    return request<Skill>('/skills', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateSkill(id: number, data: Partial<Skill>): Promise<Skill> {
    return request<Skill>(`/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteSkill(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/skills/${id}`, {
      method: 'DELETE',
    });
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    return request<Project[]>('/projects');
  },

  async addProject(data: Project): Promise<Project> {
    return request<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateProject(id: string, data: Partial<Project>): Promise<Project> {
    return request<Project>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteProject(id: string): Promise<{ message: string }> {
    return request<{ message: string }>(`/projects/${id}`, {
      method: 'DELETE',
    });
  },

  // Experience
  async getExperience(): Promise<WorkExperience[]> {
    return request<WorkExperience[]>('/experience');
  },

  async addExperience(data: Omit<WorkExperience, 'id'>): Promise<WorkExperience> {
    return request<WorkExperience>('/experience', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateExperience(id: number, data: Partial<WorkExperience>): Promise<WorkExperience> {
    return request<WorkExperience>(`/experience/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteExperience(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/experience/${id}`, {
      method: 'DELETE',
    });
  },

  // Education
  async getEducation(): Promise<Education[]> {
    return request<Education[]>('/education');
  },

  async addEducation(data: Omit<Education, 'id'>): Promise<Education> {
    return request<Education>('/education', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateEducation(id: number, data: Partial<Education>): Promise<Education> {
    return request<Education>(`/education/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteEducation(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/education/${id}`, {
      method: 'DELETE',
    });
  },

  // Blogs
  async getBlogs(): Promise<Blog[]> {
    return request<Blog[]>('/blogs');
  },

  async getBlogById(id: string): Promise<Blog> {
    return request<Blog>(`/blogs/${id}`);
  },

  async addBlog(data: Omit<Blog, 'createdAt'>): Promise<Blog> {
    return request<Blog>('/blogs', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateBlog(id: string, data: Partial<Blog>): Promise<Blog> {
    return request<Blog>(`/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteBlog(id: string): Promise<{ message: string }> {
    return request<{ message: string }>(`/blogs/${id}`, {
      method: 'DELETE',
    });
  },

  // Contact (Public submission)
  async sendContactMessage(name: string, email: string, message: string): Promise<{ ok: boolean; message: string }> {
    return request<{ ok: boolean; message: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify({ name, email, message }),
    });
  },

  // Contact messages manager (Admin)
  async getContactMessages(): Promise<ContactMessage[]> {
    return request<ContactMessage[]>('/messages');
  },

  async markMessageAsRead(id: number): Promise<ContactMessage> {
    return request<ContactMessage>(`/messages/${id}/read`, {
      method: 'PUT',
    });
  },

  async deleteMessage(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/messages/${id}`, {
      method: 'DELETE',
    });
  },

  // File Upload
  async uploadFile(file: File): Promise<{ fileUrl: string; originalName: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return request<{ fileUrl: string; originalName: string }>('/upload', {
      method: 'POST',
      body: formData,
    });
  },

  // Banking Expertise
  async getExpertise(): Promise<BankingExpertise[]> {
    return request<BankingExpertise[]>('/expertise');
  },

  async addExpertise(data: BankingExpertise): Promise<BankingExpertise> {
    return request<BankingExpertise>('/expertise', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateExpertise(id: string, data: Partial<BankingExpertise>): Promise<BankingExpertise> {
    return request<BankingExpertise>(`/expertise/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteExpertise(id: string): Promise<{ message: string }> {
    return request<{ message: string }>(`/expertise/${id}`, {
      method: 'DELETE',
    });
  },

  // Statistics
  async getStatistics(): Promise<Statistic[]> {
    return request<Statistic[]>('/statistics');
  },

  async addStatistic(data: Omit<Statistic, 'id'>): Promise<Statistic> {
    return request<Statistic>('/statistics', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateStatistic(id: number, data: Partial<Statistic>): Promise<Statistic> {
    return request<Statistic>(`/statistics/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteStatistic(id: number): Promise<{ message: string }> {
    return request<{ message: string }>(`/statistics/${id}`, {
      method: 'DELETE',
    });
  }
};
