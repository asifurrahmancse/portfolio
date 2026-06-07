'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, LogOut, User, Cpu, Briefcase, FileCode, BookOpen, Mail,
  Plus, Edit2, Trash2, Check, X, Eye, CheckCircle, Save, ExternalLink,
  AlertCircle, BarChart2, Award
} from 'lucide-react';
import { api, Profile, Skill, Project, WorkExperience, Education, Blog, ContactMessage, BankingExpertise, Statistic } from '@/utils/api';
import { usePortfolio } from '@/context/PortfolioContext';

type Tab = 'overview' | 'profile' | 'skills' | 'projects' | 'experience' | 'blogs' | 'messages' | 'expertise' | 'statistics';

export default function AdminDashboard() {
  const router = useRouter();
  const { refreshData } = usePortfolio();
  
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [isAuthVerified, setIsAuthVerified] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  
  // Datasets from API (Direct API calls for admin view to always get latest)
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<WorkExperience[]>([]);
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [expertiseList, setExpertiseList] = useState<BankingExpertise[]>([]);
  const [statisticsList, setStatisticsList] = useState<Statistic[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Authentication & Initial Fetching
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const user = localStorage.getItem('admin_user');
    
    if (!token) {
      router.push('/admin/login');
      return;
    }

    setAdminUser(user || 'Admin');

    // Verify token validity
    api.verifyToken()
      .then(() => {
        setIsAuthVerified(true);
        loadAllData();
      })
      .catch((err) => {
        console.error('Session expired:', err);
        api.logout();
        router.push('/admin/login');
      });
  }, [router]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [
        profileData, skillsData, projectsData, 
        expData, eduData, blogsData, msgData,
        expList, statsList
      ] = await Promise.all([
        api.getProfile().catch(() => null),
        api.getSkills().catch(() => []),
        api.getProjects().catch(() => []),
        api.getExperience().catch(() => []),
        api.getEducation().catch(() => []),
        api.getBlogs().catch(() => []),
        api.getContactMessages().catch(() => []),
        api.getExpertise().catch(() => []),
        api.getStatistics().catch(() => []),
      ]);

      setProfile(profileData);
      setSkills(skillsData);
      setProjects(projectsData);
      setExperiences(expData);
      setEducationList(eduData);
      setBlogs(blogsData);
      setMessages(msgData);
      setExpertiseList(expList);
      setStatisticsList(statsList);
    } catch (error) {
      showNotice('error', 'Failed to retrieve datasets.');
    } finally {
      setLoading(false);
    }
  };

  const showNotice = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleLogout = () => {
    api.logout();
    router.push('/admin/login');
  };

  // Sync Frontend Context
  const syncFrontend = () => {
    refreshData().catch(err => console.error('Frontend sync failed:', err));
  };

  // ==========================================
  // STATE MANAGEMENT & CRUD OPERATIONS
  // ==========================================

  // 1. Profile Editing State
  const [profileForm, setProfileForm] = useState<Partial<Profile>>({});
  useEffect(() => {
    if (profile) setProfileForm(profile);
  }, [profile]);

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      const updated = await api.updateProfile(profileForm);
      setProfile(updated);
      showNotice('success', 'Profile information updated successfully!');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to update profile.');
    } finally {
      setActionLoading(false);
    }
  };

  // 2. Skills Add/Edit State
  const [skillForm, setSkillForm] = useState({ name: '', level: '85%', category: 'Back-End' as any, id: null as number | null });
  const [showSkillForm, setShowSkillForm] = useState(false);

  const handleEditSkill = (skill: Skill) => {
    setSkillForm({ name: skill.name, level: skill.level, category: skill.category, id: skill.id });
    setShowSkillForm(true);
  };

  const saveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      if (skillForm.id) {
        // Edit Mode
        const updated = await api.updateSkill(skillForm.id, {
          name: skillForm.name,
          level: skillForm.level,
          category: skillForm.category
        });
        setSkills(prev => prev.map(s => s.id === skillForm.id ? updated : s));
        showNotice('success', 'Skill modified successfully!');
      } else {
        // Add Mode
        const created = await api.addSkill({
          name: skillForm.name,
          level: skillForm.level,
          category: skillForm.category,
          sort_order: skills.length
        });
        setSkills(prev => [...prev, created]);
        showNotice('success', 'New skill added successfully!');
      }
      setSkillForm({ name: '', level: '85%', category: 'Back-End', id: null });
      setShowSkillForm(false);
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save skill.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteSkill = async (id: number) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    setActionLoading(true);
    try {
      await api.deleteSkill(id);
      setSkills(prev => prev.filter(s => s.id !== id));
      showNotice('success', 'Skill deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 3. Projects Add/Edit State
  const [projectForm, setProjectForm] = useState({
    id: '', title: '', tag: 'FinTech / Banking', desc: '', year: '', role: '',
    techString: '', detailsString: '', live: '', repo: '', problem: '', value: '',
    isFeatured: false, isEdit: false
  });
  const [showProjectForm, setShowProjectForm] = useState(false);

  const handleAddProjectBtn = () => {
    setProjectForm({
      id: '', title: '', tag: 'FinTech / Banking', desc: '', year: '', role: '',
      techString: '', detailsString: '', live: '', repo: '', problem: '', value: '',
      isFeatured: false, isEdit: false
    });
    setShowProjectForm(true);
  };

  const handleEditProject = (p: Project) => {
    setProjectForm({
      id: p.id, title: p.title, tag: p.tag, desc: p.desc, year: p.year, role: p.role,
      techString: p.tech.join(', '),
      detailsString: p.details.join('\n'),
      live: p.live || '',
      repo: p.repo || '',
      problem: p.problem || '',
      value: p.value || '',
      isFeatured: p.isFeatured || (p as any).is_featured || false,
      isEdit: true
    });
    setShowProjectForm(true);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const techArray = projectForm.techString.split(',').map(s => s.trim()).filter(s => s !== '');
    const detailsArray = projectForm.detailsString.split('\n').map(s => s.trim()).filter(s => s !== '');

    const projectPayload: Project = {
      id: projectForm.id,
      title: projectForm.title,
      tag: projectForm.tag,
      desc: projectForm.desc,
      year: projectForm.year,
      role: projectForm.role,
      tech: techArray,
      details: detailsArray,
      live: projectForm.live,
      repo: projectForm.repo,
      problem: projectForm.problem,
      value: projectForm.value,
      isFeatured: projectForm.isFeatured,
      sortOrder: projects.length
    };

    try {
      if (projectForm.isEdit) {
        // Edit Mode
        const updated = await api.updateProject(projectForm.id, projectPayload);
        loadAllData(); // Reload all projects to get mapped objects
        showNotice('success', 'Project updated successfully!');
      } else {
        // Add Mode
        const created = await api.addProject(projectPayload);
        loadAllData(); // Reload projects
        showNotice('success', 'New project cataloged!');
      }
      setShowProjectForm(false);
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save project.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    setActionLoading(true);
    try {
      await api.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      showNotice('success', 'Project deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 4. Experience Add/Edit State
  const [expForm, setExpForm] = useState({
    id: null as number | null, role: '', company: '', duration: '',
    responsibilitiesString: '', techString: ''
  });
  const [showExpForm, setShowExpForm] = useState(false);

  const handleAddExpBtn = () => {
    setExpForm({ id: null, role: '', company: '', duration: '', responsibilitiesString: '', techString: '' });
    setShowExpForm(true);
  };

  const handleEditExp = (e: WorkExperience) => {
    setExpForm({
      id: e.id, role: e.role, company: e.company, duration: e.duration,
      responsibilitiesString: e.responsibilities.join('\n'),
      techString: e.tech.join(', ')
    });
    setShowExpForm(true);
  };

  const saveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const respArray = expForm.responsibilitiesString.split('\n').map(s => s.trim()).filter(s => s !== '');
    const techArray = expForm.techString.split(',').map(s => s.trim()).filter(s => s !== '');

    const payload = {
      role: expForm.role,
      company: expForm.company,
      duration: expForm.duration,
      responsibilities: respArray,
      tech: techArray,
      sort_order: experiences.length
    };

    try {
      if (expForm.id) {
        await api.updateExperience(expForm.id, payload);
        showNotice('success', 'Experience updated.');
      } else {
        await api.addExperience(payload);
        showNotice('success', 'Experience timeline item added.');
      }
      setShowExpForm(false);
      loadAllData();
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save experience.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteExperience = async (id: number) => {
    if (!confirm('Are you sure you want to delete this experience timeline item?')) return;
    setActionLoading(true);
    try {
      await api.deleteExperience(id);
      setExperiences(prev => prev.filter(e => e.id !== id));
      showNotice('success', 'Experience timeline item deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 5. Education Add/Edit State
  const [eduForm, setEduForm] = useState({ id: null as number | null, title: '', location: '', year: '', desc: '' });
  const [showEduForm, setShowEduForm] = useState(false);

  const handleAddEduBtn = () => {
    setEduForm({ id: null, title: '', location: '', year: '', desc: '' });
    setShowEduForm(true);
  };

  const handleEditEdu = (e: Education) => {
    setEduForm({ id: e.id, title: e.title, location: e.location, year: e.year, desc: e.desc });
    setShowEduForm(true);
  };

  const saveEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const payload = {
      title: eduForm.title,
      location: eduForm.location,
      year: eduForm.year,
      desc: eduForm.desc,
      sortOrder: educationList.length
    };

    try {
      if (eduForm.id) {
        await api.updateEducation(eduForm.id, payload);
        showNotice('success', 'Education details modified.');
      } else {
        await api.addEducation(payload);
        showNotice('success', 'Education item cataloged.');
      }
      setShowEduForm(false);
      loadAllData();
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save education details.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteEducation = async (id: number) => {
    if (!confirm('Are you sure to delete this education record?')) return;
    setActionLoading(true);
    try {
      await api.deleteEducation(id);
      setEducationList(prev => prev.filter(e => e.id !== id));
      showNotice('success', 'Education record removed.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 6. Blogs Add/Edit State
  const [blogForm, setBlogForm] = useState({
    id: '', title: '', category: 'FinTech / Engineering', readTime: '5 min read',
    excerpt: '', content: '', featured: false, isEdit: false
  });
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [previewMarkdown, setPreviewMarkdown] = useState(false);

  const handleAddBlogBtn = () => {
    setBlogForm({
      id: '', title: '', category: 'FinTech / Engineering', readTime: '5 min read',
      excerpt: '', content: '', featured: false, isEdit: false
    });
    setPreviewMarkdown(false);
    setShowBlogForm(true);
  };

  const handleEditBlog = (b: Blog) => {
    setBlogForm({
      id: b.id, title: b.title, category: b.category, readTime: b.readTime,
      excerpt: b.excerpt, content: b.content, featured: b.featured, isEdit: true
    });
    setPreviewMarkdown(false);
    setShowBlogForm(true);
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      if (blogForm.isEdit) {
        const updated = await api.updateBlog(blogForm.id, blogForm);
        setBlogs(prev => prev.map(b => b.id === blogForm.id ? updated : b));
        showNotice('success', 'Blog post updated successfully.');
      } else {
        const created = await api.addBlog(blogForm);
        setBlogs(prev => [created, ...prev]);
        showNotice('success', 'New blog article published!');
      }
      setShowBlogForm(false);
      loadAllData();
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save blog post.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    setActionLoading(true);
    try {
      await api.deleteBlog(id);
      setBlogs(prev => prev.filter(b => b.id !== id));
      showNotice('success', 'Blog article deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 7. Messages manager
  const markMessageAsRead = async (id: number) => {
    try {
      const updated = await api.markMessageAsRead(id);
      setMessages(prev => prev.map(m => m.id === id ? updated : m));
      showNotice('success', 'Message marked as read.');
    } catch (err: any) {
      showNotice('error', 'Failed to update message status.');
    }
  };

  const deleteMessage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await api.deleteMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
      showNotice('success', 'Message deleted.');
    } catch (err: any) {
      showNotice('error', 'Failed to delete message.');
    }
  };

  // 8. Banking Expertise state and handlers
  const [expertiseForm, setExpertiseForm] = useState({
    id: '', title: '', description: '', impact: '', stackString: '', sortOrder: 0, isEdit: false
  });
  const [showExpertiseForm, setShowExpertiseForm] = useState(false);

  const handleAddExpertiseBtn = () => {
    setExpertiseForm({
      id: '', title: '', description: '', impact: '', stackString: '', sortOrder: expertiseList.length, isEdit: false
    });
    setShowExpertiseForm(true);
  };

  const handleEditExpertise = (exp: BankingExpertise) => {
    setExpertiseForm({
      id: exp.id,
      title: exp.title,
      description: exp.description,
      impact: exp.impact,
      stackString: exp.stack.join(', '),
      sortOrder: exp.sortOrder || 0,
      isEdit: true
    });
    setShowExpertiseForm(true);
  };

  const saveExpertise = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const stackArray = expertiseForm.stackString.split(',').map(s => s.trim()).filter(s => s !== '');

    const payload: BankingExpertise = {
      id: expertiseForm.id,
      title: expertiseForm.title,
      description: expertiseForm.description,
      impact: expertiseForm.impact,
      stack: stackArray,
      sortOrder: expertiseForm.sortOrder
    };

    try {
      if (expertiseForm.isEdit) {
        await api.updateExpertise(expertiseForm.id, payload);
        showNotice('success', 'Domain expertise updated successfully!');
      } else {
        await api.addExpertise(payload);
        showNotice('success', 'New domain expertise registered!');
      }
      setShowExpertiseForm(false);
      loadAllData();
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save expertise.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteExpertise = async (id: string) => {
    if (!confirm('Are you sure you want to delete this expertise card?')) return;
    setActionLoading(true);
    try {
      await api.deleteExpertise(id);
      setExpertiseList(prev => prev.filter(e => e.id !== id));
      showNotice('success', 'Domain expertise deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // 9. Statistics state and handlers
  const [statForm, setStatForm] = useState({
    id: null as number | null, label: '', value: 0, suffix: '+', sortOrder: 0
  });
  const [showStatForm, setShowStatForm] = useState(false);

  const handleAddStatBtn = () => {
    setStatForm({
      id: null, label: '', value: 0, suffix: '+', sortOrder: statisticsList.length
    });
    setShowStatForm(true);
  };

  const handleEditStat = (stat: Statistic) => {
    setStatForm({
      id: stat.id,
      label: stat.label,
      value: stat.value,
      suffix: stat.suffix,
      sortOrder: stat.sortOrder || 0
    });
    setShowStatForm(true);
  };

  const saveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const payload = {
      label: statForm.label,
      value: Number(statForm.value),
      suffix: statForm.suffix,
      sortOrder: statForm.sortOrder
    };

    try {
      if (statForm.id !== null) {
        await api.updateStatistic(statForm.id, payload);
        showNotice('success', 'Statistic counter updated successfully!');
      } else {
        await api.addStatistic(payload);
        showNotice('success', 'New statistic counter registered!');
      }
      setShowStatForm(false);
      loadAllData();
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Failed to save statistic.');
    } finally {
      setActionLoading(false);
    }
  };

  const deleteStat = async (id: number) => {
    if (!confirm('Are you sure you want to delete this statistic counter?')) return;
    setActionLoading(true);
    try {
      await api.deleteStatistic(id);
      setStatisticsList(prev => prev.filter(s => s.id !== id));
      showNotice('success', 'Statistic deleted.');
      syncFrontend();
    } catch (err: any) {
      showNotice('error', err.message || 'Deletion failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // File Upload Helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'resume_url' | 'image_url') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setActionLoading(true);
    try {
      const res = await api.uploadFile(files[0]);
      if (field === 'resume_url') {
        setProfileForm(prev => ({ ...prev, resume_url: res.fileUrl }));
      }
      showNotice('success', 'File uploaded successfully!');
    } catch (err: any) {
      showNotice('error', err.message || 'File upload failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // Render Loader
  if (loading || !isAuthVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020817]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin" />
          <p className="font-heading text-sm text-cyan-400 font-bold tracking-widest uppercase animate-pulse">
            LOADING PORTAL...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020817] flex flex-col md:flex-row relative overflow-hidden">
      
      {/* Dynamic Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className={`fixed top-28 left-1/2 z-50 px-6 py-4 rounded-2xl border font-sans text-sm font-bold flex items-center gap-3 shadow-2xl backdrop-blur-md ${
              notification.type === 'success' 
                ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 shadow-emerald-950/20' 
                : 'bg-red-500/10 border-red-500/25 text-red-400 shadow-red-950/20'
            }`}
          >
            {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT SIDEBAR PANEL */}
      <div className="w-full md:w-64 bg-[#0a1020] border-r border-card-border p-6 flex flex-col justify-between pt-32 md:pt-32 relative z-20">
        <div className="flex flex-col gap-8">
          {/* User profile capsule */}
          <div className="flex items-center gap-3 bg-[#020817] border border-slate-800 p-4 rounded-2xl">
            <div className="w-10 h-10 bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 rounded-xl flex items-center justify-center font-heading font-black text-sm uppercase">
              {adminUser.slice(0, 2)}
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="text-white text-sm font-bold font-sans">Active User</span>
              <span className="text-slate-400 text-xs font-sans">{adminUser}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {[
              { id: 'overview', name: 'Overview', icon: Shield },
              { id: 'profile', name: 'Profile Info', icon: User },
              { id: 'skills', name: 'My Skills', icon: Cpu },
              { id: 'projects', name: 'Projects', icon: FileCode },
              { id: 'experience', name: 'Experiences', icon: Briefcase },
              { id: 'expertise', name: 'Banking Expertise', icon: Award },
              { id: 'statistics', name: 'Stats Counters', icon: BarChart2 },
              { id: 'blogs', name: 'Blogs', icon: BookOpen },
              { id: 'messages', name: 'Messages', icon: Mail, badge: messages.filter(m => m.status === 'unread').length }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                      : 'text-text-muted hover:text-white hover:bg-slate-800/20 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} />
                    {item.name}
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-red-950">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3.5 border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 hover:border-red-500/40 text-red-400 rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all cursor-pointer mt-6"
        >
          <LogOut size={16} />
          LOG OUT
        </button>
      </div>

      {/* RIGHT CONTENT WORKSPACE */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen pt-32 md:pt-32 relative z-10 flex flex-col gap-6">
        
        {/* TAB WORKSPACE */}
        <div className="max-w-4xl w-full mx-auto">
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-3xl font-black text-white">System Dashboard</h2>
              <p className="font-sans text-sm text-text-muted">Welcome back. Select tabs to make changes or check notifications below.</p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { title: 'Skills Catalog', value: skills.length, icon: Cpu, desc: 'Interactive tools' },
                  { title: 'Cataloged Projects', value: projects.length, icon: FileCode, desc: 'Featured and sandbox' },
                  { title: 'Career Timelines', value: experiences.length, icon: Briefcase, desc: 'Roles and contracts' },
                  { title: 'Technical Blogs', value: blogs.length, icon: BookOpen, desc: 'Published articles' },
                  { title: 'Contact Submissions', value: messages.length, icon: Mail, desc: 'All incoming feedback' },
                  { title: 'Unread Messages', value: messages.filter(m => m.status === 'unread').length, icon: Mail, desc: 'Needs review', accent: true }
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className={`glass p-6 rounded-3xl border border-card-border relative overflow-hidden group ${stat.accent && stat.value > 0 ? 'border-cyan-500/30' : ''}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-2xl ${stat.accent && stat.value > 0 ? 'bg-red-500/10 text-red-400' : 'bg-cyan-500/10 text-cyan-400'}`}>
                          <Icon size={20} />
                        </div>
                      </div>
                      <h4 className="text-foreground text-xs font-bold font-sans tracking-wide uppercase text-text-muted">{stat.title}</h4>
                      <p className="text-3xl font-black text-white font-heading mt-2 mb-1">{stat.value}</p>
                      <span className="text-[10px] text-text-muted font-sans font-medium">{stat.desc}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'profile' && profile && (
            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-3xl font-black text-white">Profile Information</h2>
              <form onSubmit={saveProfile} className="glass p-8 rounded-3xl border border-card-border flex flex-col gap-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      value={profileForm.name || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, name: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Professional Name</label>
                    <input 
                      type="text" 
                      value={profileForm.professional_name || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, professional_name: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Job Title</label>
                    <input 
                      type="text" 
                      value={profileForm.title || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, title: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Headline</label>
                    <input 
                      type="text" 
                      value={profileForm.headline || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, headline: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Bio Summary</label>
                  <textarea 
                    value={profileForm.bio_summary || ''} 
                    onChange={e => setProfileForm(p => ({ ...p, bio_summary: e.target.value }))}
                    required 
                    rows={2}
                    className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm resize-none focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Detailed Bio (About Me Section)</label>
                  <textarea 
                    value={profileForm.bio_details || ''} 
                    onChange={e => setProfileForm(p => ({ ...p, bio_details: e.target.value }))}
                    required 
                    rows={6}
                    className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm resize-y focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      value={profileForm.email || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, email: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Phone</label>
                    <input 
                      type="text" 
                      value={profileForm.phone || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, phone: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Location</label>
                    <input 
                      type="text" 
                      value={profileForm.location || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, location: e.target.value }))}
                      required 
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">GitHub Link</label>
                    <input 
                      type="url" 
                      value={profileForm.github || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, github: e.target.value }))}
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">LinkedIn Link</label>
                    <input 
                      type="url" 
                      value={profileForm.linkedin || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, linkedin: e.target.value }))}
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Email Mailto URL</label>
                    <input 
                      type="text" 
                      value={profileForm.email_link || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, email_link: e.target.value }))}
                      placeholder="mailto:asifurrahmancmt@gmail.com"
                      className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                {/* Hero Stats counters inside Profile */}
                <div className="flex flex-col gap-4 p-5 bg-[#020817] border border-slate-800 rounded-2xl">
                  <h3 className="font-heading text-sm font-bold text-white uppercase tracking-wider">Hero Stats Counters</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider">Experience Stat</label>
                      <input 
                        type="text" 
                        value={profileForm.stat_experience || ''} 
                        onChange={e => setProfileForm(p => ({ ...p, stat_experience: e.target.value }))}
                        placeholder="e.g. 4+ Years"
                        className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider">Projects Stat</label>
                      <input 
                        type="text" 
                        value={profileForm.stat_projects || ''} 
                        onChange={e => setProfileForm(p => ({ ...p, stat_projects: e.target.value }))}
                        placeholder="e.g. 8+ Total"
                        className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider">Education Stat</label>
                      <input 
                        type="text" 
                        value={profileForm.stat_education || ''} 
                        onChange={e => setProfileForm(p => ({ ...p, stat_education: e.target.value }))}
                        placeholder="e.g. B.Sc CSE"
                        className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider">Company Stat</label>
                      <input 
                        type="text" 
                        value={profileForm.stat_company || ''} 
                        onChange={e => setProfileForm(p => ({ ...p, stat_company: e.target.value }))}
                        placeholder="e.g. Naztech Inc."
                        className="px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Resume Upload section */}
                <div className="flex flex-col gap-2 p-5 bg-[#020817] border border-slate-800 rounded-2xl">
                  <label className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">Resume / Curriculum Vitae PDF</label>
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    <input 
                      type="text" 
                      value={profileForm.resume_url || ''} 
                      onChange={e => setProfileForm(p => ({ ...p, resume_url: e.target.value }))}
                      className="flex-1 px-4 py-3 rounded-xl border border-card-border bg-background/50 text-white font-sans text-sm focus:outline-none focus:border-accent"
                    />
                    <div className="relative">
                      <input 
                        type="file" 
                        accept=".pdf"
                        onChange={e => handleFileUpload(e, 'resume_url')}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <button type="button" className="px-5 py-3 bg-slate-850 border border-card-border hover:bg-slate-800 text-white rounded-xl text-xs font-bold tracking-wider font-heading transition-all">
                        UPLOAD FILE
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={actionLoading}
                  className="self-end px-8 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-600/50 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Save size={14} />
                  {actionLoading ? 'SAVING...' : 'SAVE PROFILE'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-3xl font-black text-white">Skills Index</h2>
                <button
                  onClick={() => {
                    setSkillForm({ name: '', level: '85%', category: 'Back-End', id: null });
                    setShowSkillForm(true);
                  }}
                  className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Plus size={14} /> ADD NEW SKILL
                </button>
              </div>

              {/* Add/Edit Modal (Embedded Inline) */}
              <AnimatePresence>
                {showSkillForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={saveSkill}
                    className="glass p-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">
                      {skillForm.id ? 'Modify Skill' : 'Register New Skill'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Skill Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Java, Docker"
                          value={skillForm.name}
                          onChange={e => setSkillForm(s => ({ ...s, name: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Level (%)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 90%"
                          value={skillForm.level}
                          onChange={e => setSkillForm(s => ({ ...s, level: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Category</label>
                        <select 
                          value={skillForm.category}
                          onChange={e => setSkillForm(s => ({ ...s, category: e.target.value as any }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        >
                          {['Front-End', 'Back-End', 'Database', 'Security', 'DevOps & Tools', 'QA & Automation', 'Engineering'].map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowSkillForm(false)}
                        className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-2"
                      >
                        {actionLoading ? 'SAVING...' : 'SAVE SKILL'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Skills Table List */}
              <div className="glass rounded-3xl border border-card-border overflow-hidden">
                <table className="w-full text-left font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-card-border bg-[#0a1020]/50 text-xs text-text-muted font-bold uppercase tracking-wider">
                      <th className="p-4">Skill Name</th>
                      <th className="p-4">Proficiency</th>
                      <th className="p-4">Category</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skills.map(skill => (
                      <tr key={skill.id} className="border-b border-card-border/50 hover:bg-[#0a1020]/20 text-sm transition-colors text-white">
                        <td className="p-4 font-bold">{skill.name}</td>
                        <td className="p-4 text-cyan-400 font-semibold">{skill.level}</td>
                        <td className="p-4 text-slate-400">{skill.category}</td>
                        <td className="p-4 text-right flex items-center justify-end gap-2.5">
                          <button
                            onClick={() => handleEditSkill(skill)}
                            className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => deleteSkill(skill.id)}
                            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-3xl font-black text-white">Projects Repository</h2>
                <button
                  onClick={handleAddProjectBtn}
                  className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Plus size={14} /> CATALOG NEW PROJECT
                </button>
              </div>

              {/* Add/Edit Form */}
              <AnimatePresence>
                {showProjectForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={saveProject}
                    className="glass p-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">
                      {projectForm.isEdit ? 'Modify Project Catalog' : 'Catalog New Project'}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Project ID (unique, slug format)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. smart-billing"
                          value={projectForm.id}
                          onChange={e => setProjectForm(p => ({ ...p, id: e.target.value }))}
                          required
                          disabled={projectForm.isEdit}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none disabled:opacity-50"
                        />
                      </div>
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Project Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Utility Automated Invoicing Engine"
                          value={projectForm.title}
                          onChange={e => setProjectForm(p => ({ ...p, title: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Tag (Category)</label>
                        <input 
                          type="text"
                          placeholder="e.g. GovTech / Utilities"
                          value={projectForm.tag}
                          onChange={e => setProjectForm(p => ({ ...p, tag: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Year</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 2025"
                          value={projectForm.year}
                          onChange={e => setProjectForm(p => ({ ...p, year: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Role</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Lead Developer"
                          value={projectForm.role}
                          onChange={e => setProjectForm(p => ({ ...p, role: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-3 mt-8 pl-2">
                        <input 
                          type="checkbox"
                          id="isFeatured"
                          checked={projectForm.isFeatured}
                          onChange={e => setProjectForm(p => ({ ...p, isFeatured: e.target.checked }))}
                          className="w-4 h-4 rounded border-slate-700 text-cyan-600 bg-black/40"
                        />
                        <label htmlFor="isFeatured" className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider cursor-pointer">Featured Project</label>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Short Description</label>
                      <textarea 
                        rows={2}
                        placeholder="Core brief for grids..."
                        value={projectForm.desc}
                        onChange={e => setProjectForm(p => ({ ...p, desc: e.target.value }))}
                        required
                        className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                      />
                    </div>

                    {/* Featured Details Fields (Conditional visual aids) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-black/20 border border-slate-800 rounded-2xl">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-cyan-400 uppercase tracking-wider">The Problem Statement (Featured Section)</label>
                        <textarea 
                          rows={3}
                          placeholder="What was the bottleneck/manual effort?"
                          value={projectForm.problem}
                          onChange={e => setProjectForm(p => ({ ...p, problem: e.target.value }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Business Value / Outcomes (Featured Section)</label>
                        <textarea 
                          rows={3}
                          placeholder="What efficiency/business outcomes were delivered?"
                          value={projectForm.value}
                          onChange={e => setProjectForm(p => ({ ...p, value: e.target.value }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Tech Stack (comma separated)</label>
                        <input 
                          type="text" 
                          placeholder="Spring Boot, Next.js, Oracle"
                          value={projectForm.techString}
                          onChange={e => setProjectForm(p => ({ ...p, techString: e.target.value }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Live & Repo Links</label>
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            placeholder="Live Link URL"
                            value={projectForm.live}
                            onChange={e => setProjectForm(p => ({ ...p, live: e.target.value }))}
                            className="px-3 py-2 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-xs focus:outline-none"
                          />
                          <input 
                            type="text" 
                            placeholder="GitHub Repo URL"
                            value={projectForm.repo}
                            onChange={e => setProjectForm(p => ({ ...p, repo: e.target.value }))}
                            className="px-3 py-2 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Detailed Features / Responsibilities (One item per line)</label>
                      <textarea 
                        rows={4}
                        placeholder="Contributed to core database schema optimizations...&#10;Integrated REST API routers..."
                        value={projectForm.detailsString}
                        onChange={e => setProjectForm(p => ({ ...p, detailsString: e.target.value }))}
                        className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-y focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-3 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowProjectForm(false)}
                        className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-2"
                      >
                        {actionLoading ? 'CATALOGING...' : 'SAVE CATALOG'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Projects Grid list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map(p => (
                  <div key={p.id} className="glass p-6 rounded-3xl border border-card-border flex flex-col justify-between group">
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full">
                          {p.tag}
                        </span>
                        <span className="text-xs text-text-muted font-bold">{p.year}</span>
                      </div>
                      <h4 className="font-heading text-lg font-bold text-white leading-tight mt-1">{p.title}</h4>
                      <p className="font-sans text-xs text-text-muted leading-relaxed line-clamp-3">{p.desc}</p>
                      
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {p.tech.map(t => (
                          <span key={t} className="text-[10px] font-semibold text-slate-300 bg-[#020817] border border-slate-800 px-2 py-0.5 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-card-border/50 pt-4 mt-6">
                      <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
                        {p.isFeatured || (p as any).is_featured ? '⭐ FEATURED' : 'SANDBOX'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleEditProject(p)}
                          className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="flex flex-col gap-6">
              
              {/* 1. Experiences Section */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-heading text-2xl font-black text-white">Experience Timeline</h2>
                  <button
                    onClick={handleAddExpBtn}
                    className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Plus size={14} /> ADD CAREER ROLE
                  </button>
                </div>

                {/* Experience form modal */}
                <AnimatePresence>
                  {showExpForm && (
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      onSubmit={saveExperience}
                      className="glass p-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden"
                    >
                      <h3 className="font-heading text-lg font-bold text-white">Experience Details</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Role Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Software Engineer"
                            value={expForm.role}
                            onChange={e => setExpForm(ex => ({ ...ex, role: e.target.value }))}
                            required
                            className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Company / Location</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Naztech Inc. • Dhaka"
                            value={expForm.company}
                            onChange={e => setExpForm(ex => ({ ...ex, company: e.target.value }))}
                            required
                            className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Duration Date Range</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Apr 2024 — Present"
                            value={expForm.duration}
                            onChange={e => setExpForm(ex => ({ ...ex, duration: e.target.value }))}
                            required
                            className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Tech Stack (comma separated)</label>
                        <input 
                          type="text" 
                          placeholder="Spring Boot, Ext JS, SQL Server"
                          value={expForm.techString}
                          onChange={e => setExpForm(ex => ({ ...ex, techString: e.target.value }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Responsibilities (one statement per line)</label>
                        <textarea 
                          rows={4}
                          placeholder="Developing and maintaining utility billing calculation engines..."
                          value={expForm.responsibilitiesString}
                          onChange={e => setExpForm(ex => ({ ...ex, responsibilitiesString: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-y focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-3 justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => setShowExpForm(false)}
                          className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                        >
                          CANCEL
                        </button>
                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all"
                        >
                          {actionLoading ? 'SAVING...' : 'SAVE ROLE'}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Experiences List */}
                <div className="flex flex-col gap-4">
                  {experiences.map(exp => (
                    <div key={exp.id} className="glass p-6 rounded-2xl border border-card-border flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex-1 text-left">
                        <h4 className="font-heading text-lg font-bold text-white">{exp.role}</h4>
                        <span className="text-cyan-400 text-xs font-bold font-sans block mt-1">{exp.company}</span>
                        <span className="text-slate-400 text-xs font-sans font-medium block mt-1.5">{exp.duration}</span>
                        <ul className="list-disc pl-4 mt-3 space-y-1 text-xs text-text-muted font-sans leading-relaxed">
                          {exp.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                        </ul>
                      </div>
                      <div className="flex flex-row md:flex-col justify-end items-end gap-2 shrink-0 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                        <button
                          onClick={() => handleEditExp(exp)}
                          className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => deleteExperience(exp.id)}
                          className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-card-border/60 my-6" />

              {/* 2. Education Section */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-heading text-2xl font-black text-white">Education History</h2>
                  <button
                    onClick={handleAddEduBtn}
                    className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Plus size={14} /> ADD EDUCATION
                  </button>
                </div>

                {/* Education Form Modal */}
                <AnimatePresence>
                  {showEduForm && (
                    <motion.form
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      onSubmit={saveEducation}
                      className="glass p-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden"
                    >
                      <h3 className="font-heading text-lg font-bold text-white">Education Details</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-2 col-span-2">
                          <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Degree / Course Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. BSc in Computer Science & Engineering"
                            value={eduForm.title}
                            onChange={e => setEduForm(ed => ({ ...ed, title: e.target.value }))}
                            required
                            className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Year/Duration</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Completed, 2020-2024"
                            value={eduForm.year}
                            onChange={e => setEduForm(ed => ({ ...ed, year: e.target.value }))}
                            required
                            className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Institute Name & Location</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Northern University Bangladesh"
                          value={eduForm.location}
                          onChange={e => setEduForm(ed => ({ ...ed, location: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Short description/Honors</label>
                        <textarea 
                          rows={2}
                          placeholder="Academic performance, key learning paths..."
                          value={eduForm.desc}
                          onChange={e => setEduForm(ed => ({ ...ed, desc: e.target.value }))}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-3 justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => setShowEduForm(false)}
                          className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                        >
                          CANCEL
                        </button>
                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all"
                        >
                          {actionLoading ? 'SAVING...' : 'SAVE RECORD'}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Education List */}
                <div className="grid grid-cols-1 gap-4">
                  {educationList.map(edu => (
                    <div key={edu.id} className="glass p-5 rounded-2xl border border-card-border flex justify-between items-center">
                      <div className="text-left">
                        <h4 className="font-heading text-base font-bold text-white leading-tight">{edu.title}</h4>
                        <span className="text-xs text-cyan-400 font-sans block mt-1">{edu.location}</span>
                        <span className="text-xs text-slate-400 font-sans font-medium block mt-1">{edu.year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEditEdu(edu)}
                          className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => deleteEducation(edu.id)}
                          className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'blogs' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-3xl font-black text-white">Technical Blogs</h2>
                <button
                  onClick={handleAddBlogBtn}
                  className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Plus size={14} /> PUBLISH NEW ARTICLE
                </button>
              </div>

              {/* Blog Form */}
              <AnimatePresence>
                {showBlogForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={saveBlog}
                    className="glass p-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">
                      {blogForm.isEdit ? 'Edit Published Article' : 'Draft New Article'}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Blog Slug (unique, lowercase)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. hashi-vault-spring"
                          value={blogForm.id}
                          onChange={e => setBlogForm(b => ({ ...b, id: e.target.value }))}
                          required
                          disabled={blogForm.isEdit}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none disabled:opacity-50"
                        />
                      </div>
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Article Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Implementing HashiCorp Vault in Spring Boot"
                          value={blogForm.title}
                          onChange={e => setBlogForm(b => ({ ...b, title: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Category</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Banking / Security"
                          value={blogForm.category}
                          onChange={e => setBlogForm(b => ({ ...b, category: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Read Time</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 5 min read"
                          value={blogForm.readTime}
                          onChange={e => setBlogForm(b => ({ ...b, readTime: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-3 mt-8 pl-2">
                        <input 
                          type="checkbox"
                          id="blogFeatured"
                          checked={blogForm.featured}
                          onChange={e => setBlogForm(b => ({ ...b, featured: e.target.checked }))}
                          className="w-4 h-4 rounded border-slate-700 text-cyan-600 bg-black/40"
                        />
                        <label htmlFor="blogFeatured" className="font-sans text-xs font-bold text-slate-300 uppercase tracking-wider cursor-pointer">Featured Article</label>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Excerpt (Article snippet/meta details)</label>
                      <textarea 
                        rows={2}
                        placeholder="Provide a short summary snippet of this blog post..."
                        value={blogForm.excerpt}
                        onChange={e => setBlogForm(b => ({ ...b, excerpt: e.target.value }))}
                        required
                        className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                      />
                    </div>

                    {/* Markdown Editor / Preview Tab headers */}
                    <div className="flex gap-2.5 border-b border-card-border pb-2">
                      <button
                        type="button"
                        onClick={() => setPreviewMarkdown(false)}
                        className={`px-4 py-1.5 rounded-t-xl font-heading text-[10px] font-bold tracking-wider uppercase border-t border-x ${
                          !previewMarkdown 
                            ? 'bg-[#020817] border-card-border text-cyan-400' 
                            : 'border-transparent text-text-muted hover:text-white'
                        }`}
                      >
                        WRITE (MARKDOWN)
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMarkdown(true)}
                        className={`px-4 py-1.5 rounded-t-xl font-heading text-[10px] font-bold tracking-wider uppercase border-t border-x ${
                          previewMarkdown 
                            ? 'bg-[#020817] border-card-border text-cyan-400' 
                            : 'border-transparent text-text-muted hover:text-white'
                        }`}
                      >
                        PREVIEW
                      </button>
                    </div>

                    {/* Content Section Editor or Preview */}
                    {!previewMarkdown ? (
                      <div className="flex flex-col gap-2">
                        <textarea 
                          rows={12}
                          placeholder="Write article content using standard Markdown syntax..."
                          value={blogForm.content}
                          onChange={e => setBlogForm(b => ({ ...b, content: e.target.value }))}
                          required
                          className="px-4 py-3 rounded-xl border border-card-border bg-[#020817] text-white font-mono text-sm resize-y focus:outline-none"
                        />
                      </div>
                    ) : (
                      <div className="px-4 py-4 rounded-xl border border-slate-800 bg-black/30 min-h-[200px] max-h-[300px] overflow-y-auto font-sans text-slate-300 text-sm leading-relaxed prose dark:prose-invert max-w-none text-left">
                        {blogForm.content ? (
                          blogForm.content.split('\n\n').map((block, idx) => {
                            if (block.startsWith('## ')) return <h3 key={idx} className="font-heading text-lg font-bold text-white mt-4 mb-2">{block.replace('## ', '')}</h3>;
                            if (block.startsWith('### ')) return <h4 key={idx} className="font-heading text-base font-bold text-white mt-3 mb-1">{block.replace('### ', '')}</h4>;
                            if (block.startsWith('- ') || block.startsWith('* ')) {
                              return (
                                <ul key={idx} className="list-disc pl-5 my-2 flex flex-col gap-1">
                                  {block.split('\n').map((item, subIdx) => (
                                    <li key={subIdx}>{item.replace(/^[-*]\s+/, '')}</li>
                                  ))}
                                </ul>
                              );
                            }
                            return <p key={idx} className="mb-3">{block}</p>;
                          })
                        ) : (
                          <span className="italic text-text-muted">Nothing written yet.</span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-3 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowBlogForm(false)}
                        className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        {actionLoading ? 'PUBLISHING...' : 'PUBLISH ARTICLE'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Published Blogs list */}
              <div className="flex flex-col gap-4">
                {blogs.map(blog => (
                  <div key={blog.id} className="glass p-5 rounded-2xl border border-card-border flex justify-between items-center text-left">
                    <div className="flex-1 pr-6">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-bold tracking-wide text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-full uppercase">
                          {blog.category}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">{blog.readTime}</span>
                        {blog.featured && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 rounded-full uppercase">
                            ⭐ FEATURED
                          </span>
                        )}
                      </div>
                      <h4 className="font-heading text-base font-bold text-white leading-tight">{blog.title}</h4>
                      <p className="font-sans text-xs text-text-muted mt-1.5 line-clamp-2">{blog.excerpt}</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEditBlog(blog)}
                        className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => deleteBlog(blog.id)}
                        className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="flex flex-col gap-6 text-left">
              <h2 className="font-heading text-3xl font-black text-white">Contact Submissions</h2>
              <p className="font-sans text-sm text-text-muted">Review messages received from portfolio readers and clients.</p>

              {messages.length === 0 ? (
                <div className="glass py-16 text-center rounded-3xl border border-card-border">
                  <Mail size={32} className="text-slate-600 mx-auto mb-3" />
                  <p className="font-sans text-text-muted italic text-sm">No contact messages received yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {messages.map(msg => {
                    const isUnread = msg.status === 'unread';
                    return (
                      <div key={msg.id} className={`glass p-6 rounded-3xl border transition-all ${isUnread ? 'bg-cyan-500/5 border-cyan-500/20 shadow-md shadow-cyan-950/10' : 'border-card-border'}`}>
                        
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <h4 className="font-sans text-sm font-bold text-white">{msg.name}</h4>
                              {isUnread && (
                                <span className="text-[9px] font-black tracking-widest text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full uppercase">
                                  NEW
                                </span>
                              )}
                            </div>
                            <a href={`mailto:${msg.email}`} className="font-sans text-xs text-cyan-400 hover:underline flex items-center gap-1.5 mt-1">
                              {msg.email} <ExternalLink size={10} />
                            </a>
                          </div>
                          <span className="text-[10px] text-text-muted font-sans font-medium">
                            {new Date(msg.created_at).toLocaleString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>

                        <p className="font-sans text-slate-300 text-sm leading-relaxed whitespace-pre-wrap mt-2 p-3 bg-black/25 rounded-2xl border border-slate-900">
                          {msg.message}
                        </p>

                        <div className="flex justify-end gap-3 mt-4 border-t border-card-border/50 pt-4">
                          {isUnread && (
                            <button
                              onClick={() => markMessageAsRead(msg.id)}
                              className="px-4 py-2 bg-cyan-600/10 hover:bg-cyan-600 border border-cyan-500/20 text-cyan-400 hover:text-white rounded-xl text-xs font-bold tracking-wider font-heading transition-all cursor-pointer flex items-center gap-1.5"
                            >
                              <Check size={13} /> MARK READ
                            </button>
                          )}
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="px-4 py-2 bg-red-500/5 border border-red-500/20 hover:bg-red-500/15 text-red-400 rounded-xl text-xs font-bold tracking-wider font-heading transition-all cursor-pointer flex items-center gap-1.5"
                          >
                            <Trash2 size={13} /> DELETE
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'expertise' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-3xl font-black text-white">Domain Banking Expertise</h2>
                <button
                  onClick={handleAddExpertiseBtn}
                  className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Plus size={14} /> ADD EXPERTISE CARD
                </button>
              </div>

              {/* Expertise Form Modal (Embedded Inline) */}
              <AnimatePresence>
                {showExpertiseForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={saveExpertise}
                    className="glass p-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden text-left"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">
                      {expertiseForm.isEdit ? 'Modify Expertise Card' : 'Register New Expertise'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Expertise ID/Slug (unique, lowercase)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. core-banking"
                          value={expertiseForm.id}
                          onChange={e => setExpertiseForm(s => ({ ...s, id: e.target.value }))}
                          required
                          disabled={expertiseForm.isEdit}
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none disabled:opacity-50"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Core Banking System Integration"
                          value={expertiseForm.title}
                          onChange={e => setExpertiseForm(s => ({ ...s, title: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Description</label>
                      <textarea 
                        rows={3}
                        placeholder="Detailed explanation of this domain specialization..."
                        value={expertiseForm.description}
                        onChange={e => setExpertiseForm(s => ({ ...s, description: e.target.value }))}
                        required
                        className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm resize-none focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Business Impact / Case Result</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Reconciled $1B+ switch ledgers automatically."
                          value={expertiseForm.impact}
                          onChange={e => setExpertiseForm(s => ({ ...s, impact: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Tech Stack (comma-separated)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Spring Boot, Java, Oracle"
                          value={expertiseForm.stackString}
                          onChange={e => setExpertiseForm(s => ({ ...s, stackString: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowExpertiseForm(false)}
                        className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-2"
                      >
                        {actionLoading ? 'SAVING...' : 'SAVE EXPERTISE'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Domain Expertise Cards list */}
              <div className="grid md:grid-cols-2 gap-4">
                {expertiseList.map(exp => (
                  <div key={exp.id} className="glass p-6 rounded-3xl border border-card-border flex flex-col justify-between text-left">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-heading text-lg font-bold text-white">{exp.title}</h4>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditExpertise(exp)}
                            className="p-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
                            title="Edit"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            onClick={() => deleteExpertise(exp.id)}
                            className="p-1.5 text-slate-400 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p className="font-sans text-xs text-text-muted leading-relaxed mb-4">{exp.description}</p>
                      
                      <div className="mb-4">
                        <div className="text-[9px] font-bold text-cyan-500 uppercase tracking-wider mb-1">Impact</div>
                        <p className="text-slate-300 text-xs italic border-l border-cyan-500/30 pl-2.5 py-0.5">
                          "{exp.impact}"
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2 pt-3 border-t border-card-border/40">
                      {exp.stack.map(tech => (
                        <span key={tech} className="px-2 py-0.5 bg-cyan-950/40 border border-cyan-500/10 rounded-md text-[10px] font-semibold text-cyan-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'statistics' && (
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-3xl font-black text-white">Statistics Counters</h2>
                <button
                  onClick={handleAddStatBtn}
                  className="px-5 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-heading text-xs font-black tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  <Plus size={14} /> ADD COUNTER
                </button>
              </div>

              {/* Statistics form (Embedded Inline) */}
              <AnimatePresence>
                {showStatForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={saveStat}
                    className="glass p-6 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 flex flex-col gap-5 overflow-hidden text-left"
                  >
                    <h3 className="font-heading text-lg font-bold text-white">
                      {statForm.id !== null ? 'Modify Counter' : 'Register New Counter'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Stat Label</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Lines of Code"
                          value={statForm.label}
                          onChange={e => setStatForm(s => ({ ...s, label: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Number Value</label>
                        <input 
                          type="number" 
                          placeholder="e.g. 500"
                          value={statForm.value}
                          onChange={e => setStatForm(s => ({ ...s, value: Number(e.target.value) }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-sans text-[10px] font-bold text-slate-300 uppercase tracking-wider">Suffix</label>
                        <input 
                          type="text" 
                          placeholder="e.g. +, K+"
                          value={statForm.suffix}
                          onChange={e => setStatForm(s => ({ ...s, suffix: e.target.value }))}
                          required
                          className="px-4 py-2.5 rounded-xl border border-card-border bg-[#020817] text-white font-sans text-sm focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 justify-end mt-2">
                      <button
                        type="button"
                        onClick={() => setShowStatForm(false)}
                        className="px-4 py-2.5 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold tracking-wider transition-all"
                      >
                        CANCEL
                      </button>
                      <button
                        type="submit"
                        disabled={actionLoading}
                        className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-2"
                      >
                        {actionLoading ? 'SAVING...' : 'SAVE COUNTER'}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Statistics list grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statisticsList.map(stat => (
                  <div key={stat.id} className="glass p-5 rounded-2xl border border-card-border flex flex-col justify-between items-center text-center relative group">
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <button
                        onClick={() => handleEditStat(stat)}
                        className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={11} />
                      </button>
                      <button
                        onClick={() => deleteStat(stat.id)}
                        className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                    
                    <div className="text-3xl font-black text-white font-heading mt-2">
                      {stat.value}
                      <span className="text-cyan-500">{stat.suffix}</span>
                    </div>
                    <div className="text-[10px] text-text-muted font-bold tracking-wide uppercase mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
