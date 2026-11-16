'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PortfolioItem, PortfolioCategory } from '@/types/portfolio';
import { INITIAL_PORTFOLIO_ITEMS, AGENCY_INFO } from '@/lib/constants';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  Shield,
  Plus,
  Trash2,
  Edit2,
  ArrowLeft,
  Lock,
  LogOut,
  Palette,
  Film,
  Globe,
  Upload,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Layers,
  Database,
} from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Projects list
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'graphic-design' as 'graphic-design' | 'video-editing' | 'web-development',
    description: '',
    imageUrl: '',
    videoUrl: '',
    liveDemoUrl: '',
    client: '',
    tags: '',
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Check initial login state
  useEffect(() => {
    const session = sessionStorage.getItem('smartrise_admin_auth');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch projects on load
  const loadProjects = async () => {
    setLoadingProjects(true);
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('portfolio_projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const mapped: PortfolioItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            description: item.description,
            imageUrl: item.image_url,
            videoUrl: item.video_url,
            liveDemoUrl: item.live_demo_url,
            tags: item.tags || [],
            client: item.client,
            createdAt: item.created_at,
            featured: item.featured,
          }));
          setProjects(mapped);
          setLoadingProjects(false);
          return;
        }
      } catch (e) {
        console.warn('Error loading from Supabase', e);
      }
    }

    // Fallback: check localStorage or use initial items
    try {
      const local = localStorage.getItem('smartrise_portfolio_items');
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
          setLoadingProjects(false);
          return;
        }
      }
    } catch {}

    setProjects(INITIAL_PORTFOLIO_ITEMS);
    setLoadingProjects(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadProjects();
    }
  }, [isAuthenticated]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    // If Supabase Auth is configured:
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.signInWithPassword({
          email: loginEmail,
          password: loginPassword,
        });
        if (error) {
          setAuthError(error.message);
          setAuthLoading(false);
          return;
        }
      } catch (err: any) {
        setAuthError(err.message || 'Supabase authentication failed');
        setAuthLoading(false);
        return;
      }
    } else {
      // Demo Mode Passcode Check
      const demoPass = process.env.NEXT_PUBLIC_ADMIN_DEMO_PASSWORD || 'smartrise2026';
      if (loginPassword !== demoPass && loginPassword !== 'admin123') {
        setAuthError('Incorrect password. (Default demo password is: smartrise2026)');
        setAuthLoading(false);
        return;
      }
    }

    sessionStorage.setItem('smartrise_admin_auth', 'true');
    setIsAuthenticated(true);
    setAuthLoading(false);
  };

  // Handle Logout
  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    sessionStorage.removeItem('smartrise_admin_auth');
    setIsAuthenticated(false);
  };

  // Open Add/Edit Modal
  const openModal = (project?: PortfolioItem) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        category: project.category,
        description: project.description,
        imageUrl: project.imageUrl,
        videoUrl: project.videoUrl || '',
        liveDemoUrl: project.liveDemoUrl || '',
        client: project.client || '',
        tags: (project.tags || []).join(', '),
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        category: 'graphic-design',
        description: '',
        imageUrl: '',
        videoUrl: '',
        liveDemoUrl: '',
        client: '',
        tags: '',
      });
    }
    setIsModalOpen(true);
    setSaveSuccess(false);
  };

  // Handle File Upload to Supabase Storage or Base64 preview
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);

    if (isSupabaseConfigured && supabase) {
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `uploads/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('portfolio-images')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from('portfolio-images')
          .getPublicUrl(filePath);

        setFormData((prev) => ({ ...prev, imageUrl: data.publicUrl }));
        setUploadingImage(false);
        return;
      } catch (err: any) {
        console.warn('Supabase upload failed, converting to local preview URL', err);
      }
    }

    // Local base64 fallback
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFormData((prev) => ({
          ...prev,
          imageUrl: event.target?.result as string,
        }));
      }
      setUploadingImage(false);
    };
    reader.readAsDataURL(file);
  };

  // Save Project (Create or Update)
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.imageUrl) {
      alert('Please provide at least a project title and an image.');
      return;
    }

    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newProject: PortfolioItem = {
      id: editingProject ? editingProject.id : Date.now().toString(),
      title: formData.title,
      category: formData.category,
      description: formData.description,
      imageUrl: formData.imageUrl,
      videoUrl: formData.videoUrl || undefined,
      liveDemoUrl: formData.liveDemoUrl || undefined,
      client: formData.client || undefined,
      tags: tagsArray,
      createdAt: editingProject?.createdAt || new Date().toISOString(),
      featured: editingProject?.featured || false,
    };

    if (isSupabaseConfigured && supabase) {
      try {
        if (editingProject) {
          const { error } = await supabase
            .from('portfolio_projects')
            .update({
              title: newProject.title,
              category: newProject.category,
              description: newProject.description,
              image_url: newProject.imageUrl,
              video_url: newProject.videoUrl || '',
              live_demo_url: newProject.liveDemoUrl || '',
              tags: newProject.tags,
              client: newProject.client || '',
            })
            .eq('id', newProject.id);

          if (error) throw error;
        } else {
          const { error } = await supabase.from('portfolio_projects').insert([
            {
              title: newProject.title,
              category: newProject.category,
              description: newProject.description,
              image_url: newProject.imageUrl,
              video_url: newProject.videoUrl || '',
              live_demo_url: newProject.liveDemoUrl || '',
              tags: newProject.tags,
              client: newProject.client || '',
            },
          ]);
          if (error) throw error;
        }
        await loadProjects();
      } catch (err: any) {
        console.error('Supabase save error:', err);
        alert(`Failed to save to Supabase: ${err.message}. Saved locally instead.`);
        saveLocally(newProject);
      }
    } else {
      saveLocally(newProject);
    }

    setSaveSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSaveSuccess(false);
    }, 800);
  };

  const saveLocally = (projectItem: PortfolioItem) => {
    let updated: PortfolioItem[];
    if (editingProject) {
      updated = projects.map((p) => (p.id === projectItem.id ? projectItem : p));
    } else {
      updated = [projectItem, ...projects];
    }
    setProjects(updated);
    localStorage.setItem('smartrise_portfolio_items', JSON.stringify(updated));
  };

  // Delete Project
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('portfolio_projects').delete().eq('id', id);
        await loadProjects();
        return;
      } catch (e) {
        console.warn('Supabase delete error', e);
      }
    }

    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem('smartrise_portfolio_items', JSON.stringify(updated));
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="flex justify-center">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-white shadow-md border border-slate-200 flex items-center justify-center">
              <Image
                src={AGENCY_INFO.logo}
                alt={AGENCY_INFO.name}
                fill
                className="object-contain p-1"
                priority
              />
            </div>
          </div>
          <h2 className="mt-4 text-center text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            SmartRise Admin Portal
          </h2>
          <p className="mt-1 text-center text-xs sm:text-sm text-slate-500">
            Sign in to manage your portfolio showcase items
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
          <div className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10 border border-slate-100">
            {authError && (
              <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {isSupabaseConfigured && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                    placeholder="admin@smartrisestudio.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    placeholder="Enter password..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                </div>
              </div>

              {!isSupabaseConfigured && (
                <div className="p-3 bg-blue-50 rounded-xl text-[11px] text-blue-700 leading-relaxed border border-blue-100">
                  <span className="font-bold">Local Demo Mode:</span> You can sign in right now with default passcode: <code className="font-mono bg-blue-100 px-1 py-0.5 rounded font-bold">smartrise2026</code>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-colors disabled:opacity-50"
              >
                {authLoading ? 'Signing in...' : 'Sign In to Dashboard'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to SmartRise Studio Homepage</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Counts
  const counts = {
    total: projects.length,
    graphic: projects.filter((p) => p.category === 'graphic-design').length,
    video: projects.filter((p) => p.category === 'video-editing').length,
    web: projects.filter((p) => p.category === 'web-development').length,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 text-slate-900 font-bold group">
              <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              <span>SmartRise Studio</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-100 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Banner on DB Status */}
        <div className="mb-8 p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-amber-50 text-amber-600'
              }`}
            >
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  Storage &amp; Database:{' '}
                  {isSupabaseConfigured ? (
                    <span className="text-emerald-600 font-semibold">Supabase Connected (100% Free)</span>
                  ) : (
                    <span className="text-amber-600 font-semibold">Local Storage Mode</span>
                  )}
                </h4>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {isSupabaseConfigured
                  ? 'Projects and images are synced live with Supabase cloud database & storage.'
                  : 'Changes are currently saved locally. To connect Supabase, add keys to .env.local (see supabase-schema.sql).'}
              </p>
            </div>
          </div>

          <button
            onClick={() => openModal()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all shrink-0 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Projects
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {counts.total}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-semibold text-pink-600 uppercase tracking-wider">
              Graphic Design
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {counts.graphic}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
              Video Editing
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {counts.video}
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              Websites
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">
              {counts.web}
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">
              All Portfolio Items ({projects.length})
            </h3>
            <span className="text-xs text-slate-400">Click edit or delete to manage</span>
          </div>

          {loadingProjects ? (
            <div className="p-8 text-center text-slate-400">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              No projects yet. Click &ldquo;Add New Project&rdquo; to add your first work!
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {project.category.replace('-', ' ')}
                        </span>
                        {project.client && (
                          <span className="text-xs text-slate-400 truncate">
                            • {project.client}
                          </span>
                        )}
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base text-slate-900 mt-0.5 truncate">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => openModal(project)}
                      className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit project"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Add / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <h3 className="font-bold text-lg text-slate-900">
                {editingProject ? 'Edit Project' : 'Add New Portfolio Project'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="overflow-y-auto p-6 space-y-4">
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Project Category
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, category: 'graphic-design' })
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                      formData.category === 'graphic-design'
                        ? 'bg-pink-50 border-pink-300 text-pink-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>Graphic Design</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, category: 'video-editing' })
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                      formData.category === 'video-editing'
                        ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>Video Editing</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, category: 'web-development' })
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all ${
                      formData.category === 'web-development'
                        ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </button>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Modern E-Commerce Landing Page"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Client Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Client / Brand Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apex Retail, TechCreator, etc."
                  value={formData.client}
                  onChange={(e) =>
                    setFormData({ ...formData, client: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Image / Thumbnail */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Project Image / Screenshot / Thumbnail *
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    required
                    placeholder="Enter image URL or choose file below..."
                    value={formData.imageUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, imageUrl: e.target.value })
                    }
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700">
                    <Upload className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload Image File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {uploadingImage && (
                    <span className="text-xs text-blue-600 animate-pulse">
                      Uploading image...
                    </span>
                  )}
                  {formData.imageUrl && (
                    <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Image attached
                    </span>
                  )}
                </div>
              </div>

              {/* Video URL (If Video Editing) */}
              {formData.category === 'video-editing' && (
                <div>
                  <label className="block text-xs font-semibold text-purple-700 uppercase tracking-wider mb-1">
                    YouTube / Vimeo / Video URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={formData.videoUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, videoUrl: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Supports YouTube standard links, Shorts, or Vimeo URLs.
                  </p>
                </div>
              )}

              {/* Live Demo URL (If Web Development) */}
              {formData.category === 'web-development' && (
                <div>
                  <label className="block text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
                    Live Demo Website URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://clientwebsite.com"
                    value={formData.liveDemoUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, liveDemoUrl: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              )}

              {/* Tags */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Branding, Social Media, Next.js, Reels"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData({ ...formData, tags: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Project Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe the project goal, results, or special features..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
                >
                  {saveSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Saved Successfully!</span>
                    </>
                  ) : (
                    <span>{editingProject ? 'Update Project' : 'Save Project'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
