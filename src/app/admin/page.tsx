'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PortfolioItem, PortfolioCategory } from '@/types/portfolio';
import { AGENCY_INFO } from '@/lib/constants';
import {
  extractGoogleDriveFileId,
  formatDisplayUrl,
  getYouTubeThumbnailUrl,
  isUuid,
  loadPortfolioProjectsWithMeta,
  LOCAL_STORAGE_KEY,
  normalizeExternalUrl,
  PORTFOLIO_UPDATED_EVENT,
  PortfolioDataSource,
  resetLocalPortfolioProjects,
  saveLocalPortfolioProjects,
} from '@/lib/portfolio';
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
  Database,
  Eye,
  Monitor,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';

type UploadField = 'imageUrl' | 'fullScreenshotUrl';

interface ProjectFormState {
  title: string;
  category: 'graphic-design' | 'video-editing' | 'web-development';
  description: string;
  imageUrl: string;
  fullScreenshotUrl: string;
  videoUrl: string;
  liveDemoUrl: string;
  client: string;
  tags: string;
  featured: boolean;
}

interface AuthStatusResponse {
  authenticated?: boolean;
  d1Configured?: boolean;
  r2Configured?: boolean;
  passwordConfigured?: boolean;
  emailRequired?: boolean;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  category: 'web-development',
  description: '',
  imageUrl: '',
  fullScreenshotUrl: '',
  videoUrl: '',
  liveDemoUrl: '',
  client: '',
  tags: '',
  featured: false,
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

async function readFileAsSafeDataUrl(file: File, maxWidth: number): Promise<string> {
  const rawDataUrl = await readFileAsDataUrl(file);
  if (file.type === 'image/svg+xml' || file.size <= 280_000) {
    return rawDataUrl;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (err && typeof err === 'object') {
    const obj = err as { error?: unknown; message?: unknown };
    if (typeof obj.error === 'string' && obj.error.trim()) return obj.error;
    if (typeof obj.message === 'string' && obj.message.trim()) return obj.message;
  }
  return String(err || 'Unknown error');
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Backend capabilities (Cloudflare D1 / R2 vs Local Dev fallback)
  const [d1ApiAvailable, setD1ApiAvailable] = useState(false);
  const [d1Configured, setD1Configured] = useState(false);
  const [r2Configured, setR2Configured] = useState(false);
  const [passwordConfigured, setPasswordConfigured] = useState(false);
  const [emailRequired, setEmailRequired] = useState(false);

  // Projects list & filtering
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<PortfolioCategory>('all');
  const [hasLocalOverrides, setHasLocalOverrides] = useState(false);
  const [dataSource, setDataSource] = useState<PortfolioDataSource>('default');
  const [dbEmpty, setDbEmpty] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [hasLegacyDemos, setHasLegacyDemos] = useState(false);
  const [syncingDb, setSyncingDb] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioItem | null>(null);
  const [formData, setFormData] = useState<ProjectFormState>(EMPTY_FORM);
  const [uploadingField, setUploadingField] = useState<UploadField | null>(null);
  const [formError, setFormError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function initAuth() {
      try {
        const res = await fetch('/api/auth', { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as AuthStatusResponse;
          if (!mounted) return;
          setD1ApiAvailable(true);
          setD1Configured(Boolean(data.d1Configured));
          setR2Configured(Boolean(data.r2Configured));
          setPasswordConfigured(Boolean(data.passwordConfigured));
          setEmailRequired(Boolean(data.emailRequired));
          setIsAuthenticated(Boolean(data.authenticated));
          setCheckingAuth(false);
          return;
        }
      } catch {
        // Local next dev without Cloudflare Functions
      }

      if (!mounted) return;
      setD1ApiAvailable(false);
      const localSession = sessionStorage.getItem('smartrise_admin_auth');
      setIsAuthenticated(localSession === 'true');
      setCheckingAuth(false);
    }

    initAuth();
    return () => {
      mounted = false;
    };
  }, []);

  const refreshLocalFlag = useCallback(() => {
    if (typeof window !== 'undefined') {
      setHasLocalOverrides(window.localStorage.getItem(LOCAL_STORAGE_KEY) !== null);
    }
  }, []);

  const loadProjects = useCallback(async () => {
    setLoadingProjects(true);
    const result = await loadPortfolioProjectsWithMeta();
    setProjects(result.items);
    setDataSource(result.source);
    setDbEmpty(result.dbEmpty);
    setHasLegacyDemos(result.hasLegacyDemos);
    setDbError(result.dbError ?? null);
    if (result.dbError) {
      setStatusNotice(`Cloudflare D1 error: ${result.dbError}`);
    }
    refreshLocalFlag();
    setLoadingProjects(false);
  }, [refreshLocalFlag]);

  useEffect(() => {
    if (isAuthenticated) {
      loadProjects();
    }
  }, [isAuthenticated, loadProjects]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    if (d1ApiAvailable) {
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: loginEmail,
            password: loginPassword,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as AuthStatusResponse & {
          error?: string;
        };
        if (!res.ok) {
          setAuthError(data.error || 'Authentication failed.');
          setAuthLoading(false);
          return;
        }
        setD1Configured(Boolean(data.d1Configured));
        setR2Configured(Boolean(data.r2Configured));
        setPasswordConfigured(Boolean(data.passwordConfigured));
        setEmailRequired(Boolean(data.emailRequired));
        setIsAuthenticated(true);
        setAuthLoading(false);
        return;
      } catch (err: unknown) {
        setAuthError(getErrorMessage(err));
        setAuthLoading(false);
        return;
      }
    }

    // Local next dev fallback mode
    const demoPass = process.env.NEXT_PUBLIC_ADMIN_DEMO_PASSWORD || 'smartrise2026';
    if (loginPassword !== demoPass && loginPassword !== 'admin123') {
      setAuthError('Incorrect password. (Default local passcode is: smartrise2026)');
      setAuthLoading(false);
      return;
    }

    sessionStorage.setItem('smartrise_admin_auth', 'true');
    setIsAuthenticated(true);
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    if (d1ApiAvailable) {
      await fetch('/api/auth', { method: 'DELETE' }).catch(() => {});
    }
    sessionStorage.removeItem('smartrise_admin_auth');
    setIsAuthenticated(false);
  };

  const handleSessionExpired = () => {
    setIsAuthenticated(false);
    setIsModalOpen(false);
    setAuthError('Your admin session expired. Please sign in again.');
  };

  const openModal = (project?: PortfolioItem) => {
    setFormError('');
    setSaveSuccess(false);
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        category: project.category,
        description: project.description,
        imageUrl: project.imageUrl,
        fullScreenshotUrl: project.fullScreenshotUrl || '',
        videoUrl: project.videoUrl || '',
        liveDemoUrl: project.liveDemoUrl || '',
        client: project.client || '',
        tags: (project.tags || []).join(', '),
        featured: Boolean(project.featured),
      });
    } else {
      setEditingProject(null);
      setFormData({
        ...EMPTY_FORM,
        category: categoryFilter === 'all' ? 'web-development' : categoryFilter,
      });
    }
    setIsModalOpen(true);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: UploadField
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingField(field);
    setFormError('');

    if (d1ApiAvailable && r2Configured) {
      try {
        const body = new FormData();
        body.append('file', file);
        const res = await fetch('/api/upload', { method: 'POST', body });
        if (res.status === 401) {
          setUploadingField(null);
          handleSessionExpired();
          return;
        }
        const data = (await res.json().catch(() => ({}))) as {
          url?: string;
          error?: string;
        };
        if (res.ok && data.url) {
          setFormData((prev) => ({ ...prev, [field]: data.url! }));
          setUploadingField(null);
          return;
        }
        setStatusNotice(
          `R2 upload fallback (${data.error || 'upload error'}). Saved compressed image instead.`
        );
      } catch (err) {
        setStatusNotice(
          `R2 upload fallback (${getErrorMessage(err)}). Saved compressed image instead.`
        );
      }
    }

    try {
      const maxWidth = field === 'fullScreenshotUrl' ? 1080 : 900;
      const encoded = await readFileAsSafeDataUrl(file, maxWidth);
      setFormData((prev) => ({ ...prev, [field]: encoded }));
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setUploadingField(null);
    }
  };

  const saveLocally = (projectItem: PortfolioItem): boolean => {
    const updated = editingProject
      ? projects.map((p) => (p.id === projectItem.id ? projectItem : p))
      : [projectItem, ...projects];

    const result = saveLocalPortfolioProjects(updated);
    if (!result.ok) {
      setFormError(result.error || 'Could not save changes to local storage.');
      return false;
    }

    setProjects(updated);
    refreshLocalFlag();
    return true;
  };

  const insertItemsToD1 = async (itemsToInsert: PortfolioItem[]) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: itemsToInsert }),
    });

    if (res.status === 401) {
      handleSessionExpired();
      throw new Error('Session expired.');
    }

    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      throw new Error(data.error || `D1 insert failed (${res.status}).`);
    }
  };

  const handleSyncDefaultsToDatabase = async () => {
    if (!d1ApiAvailable || !d1Configured) return;
    setSyncingDb(true);
    setStatusNotice(null);
    try {
      await insertItemsToD1(projects);
      window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
      await loadProjects();
      setStatusNotice(
        'Synced all portfolio items into Cloudflare D1! You now have full cloud control.'
      );
    } catch (err: unknown) {
      setStatusNotice(`Failed to sync to D1: ${getErrorMessage(err)}`);
    } finally {
      setSyncingDb(false);
    }
  };

  const handleCleanLegacyDemosInDatabase = async () => {
    if (!d1ApiAvailable || !d1Configured) return;
    setSyncingDb(true);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/projects?action=clean-legacy', {
        method: 'DELETE',
      });
      if (res.status === 401) {
        handleSessionExpired();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Cleanup failed.');
      }

      const missingDefaults = projects.filter((item) => !isUuid(item.id));
      if (missingDefaults.length > 0) {
        await insertItemsToD1(missingDefaults);
      }

      window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
      await loadProjects();
      setStatusNotice('Removed old demo items from D1 and synced your real projects!');
    } catch (err: unknown) {
      setStatusNotice(`Failed to clean legacy demos in D1: ${getErrorMessage(err)}`);
    } finally {
      setSyncingDb(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.title.trim() || !formData.imageUrl.trim()) {
      setFormError('Please provide at least a project title and thumbnail image.');
      return;
    }

    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const normalizedLiveUrl =
      formData.category === 'web-development' && formData.liveDemoUrl.trim()
        ? normalizeExternalUrl(formData.liveDemoUrl)
        : undefined;

    const normalizedFullScreenshot =
      formData.category === 'web-development' && formData.fullScreenshotUrl.trim()
        ? formData.fullScreenshotUrl.trim()
        : undefined;

    const newProject: PortfolioItem = {
      id: editingProject ? editingProject.id : `proj-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category,
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
      fullScreenshotUrl: normalizedFullScreenshot,
      videoUrl:
        formData.category === 'video-editing' && formData.videoUrl.trim()
          ? normalizeExternalUrl(formData.videoUrl)
          : undefined,
      liveDemoUrl: normalizedLiveUrl,
      client: formData.client.trim() || undefined,
      tags: tagsArray,
      createdAt: editingProject?.createdAt || new Date().toISOString(),
      featured: formData.featured,
    };

    if (d1ApiAvailable && d1Configured) {
      try {
        const shouldUpdateExisting = Boolean(editingProject && isUuid(editingProject.id));

        if (shouldUpdateExisting) {
          const res = await fetch('/api/projects', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ project: newProject }),
          });
          if (res.status === 401) {
            handleSessionExpired();
            return;
          }
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          if (!res.ok) {
            throw new Error(data.error || `Failed to update in D1 (${res.status}).`);
          }
        } else {
          await insertItemsToD1([newProject]);
        }

        window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
        await loadProjects();
      } catch (err: unknown) {
        setFormError(`Failed to save to D1: ${getErrorMessage(err)}`);
        return;
      }
    } else if (d1ApiAvailable && !d1Configured) {
      setFormError(
        'Cloudflare D1 binding "DB" is missing. Add the D1 binding in Cloudflare Pages > Settings > Bindings first.'
      );
      return;
    } else {
      if (!saveLocally(newProject)) return;
    }

    setSaveSuccess(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setSaveSuccess(false);
    }, 650);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    if (d1ApiAvailable && d1Configured) {
      try {
        if (!isUuid(id)) {
          const remaining = projects.filter((p) => p.id !== id);
          if (remaining.length > 0) {
            await insertItemsToD1(remaining);
            window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
            await loadProjects();
            setStatusNotice('Moved remaining projects to D1 database and removed the item.');
          } else {
            setStatusNotice(
              'D1 table is still empty — add at least 1 project so the public site stops showing built-in defaults.'
            );
          }
          return;
        }

        const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        if (res.status === 401) {
          handleSessionExpired();
          return;
        }
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          throw new Error(data.error || `Failed to delete from D1 (${res.status}).`);
        }

        window.dispatchEvent(new Event(PORTFOLIO_UPDATED_EVENT));
        await loadProjects();
        return;
      } catch (err: unknown) {
        setStatusNotice(`Failed to delete from D1: ${getErrorMessage(err)}`);
        return;
      }
    }

    const updated = projects.filter((p) => p.id !== id);
    const result = saveLocalPortfolioProjects(updated);
    if (!result.ok) {
      setStatusNotice(result.error || 'Failed to update local storage.');
      return;
    }
    setProjects(updated);
    refreshLocalFlag();
  };

  const handleResetDefaults = () => {
    if (
      !confirm(
        'Reset local changes back to the default portfolio items? Any custom projects saved only in this browser will be cleared.'
      )
    ) {
      return;
    }
    const defaults = resetLocalPortfolioProjects();
    setProjects(defaults);
    refreshLocalFlag();
    setStatusNotice('Restored default portfolio items from code.');
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-8 h-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
      </div>
    );
  }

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
              {d1ApiAvailable && emailRequired && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Admin Email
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

              {(!d1ApiAvailable || !passwordConfigured) && (
                <div className="p-3 bg-blue-50 rounded-xl text-[11px] text-blue-700 leading-relaxed border border-blue-100">
                  <span className="font-bold">
                    {d1ApiAvailable ? 'Default Passcode Active:' : 'Local Demo Mode:'}
                  </span>{' '}
                  Sign in with{' '}
                  <code className="font-mono bg-blue-100 px-1 py-0.5 rounded font-bold">
                    smartrise2026
                  </code>
                  {d1ApiAvailable &&
                    ' — set ADMIN_PASSWORD in Cloudflare Pages Environment Variables for custom security.'}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-colors disabled:opacity-50 cursor-pointer"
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

  const counts = {
    total: projects.length,
    graphic: projects.filter((p) => p.category === 'graphic-design').length,
    video: projects.filter((p) => p.category === 'video-editing').length,
    web: projects.filter((p) => p.category === 'web-development').length,
  };

  const filteredProjects =
    categoryFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === categoryFilter);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-slate-900 font-bold group shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              <span>SmartRise Studio</span>
            </Link>
            <span className="text-slate-300 hidden sm:inline">/</span>
            <span className="hidden sm:inline-flex text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-100 items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/our-works"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Our Works</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Status Banner */}
        <div className="mb-6 p-4 rounded-2xl bg-white border border-slate-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                d1ApiAvailable && d1Configured && !dbError
                  ? 'bg-emerald-50 text-emerald-600'
                  : dbError || (d1ApiAvailable && !d1Configured)
                    ? 'bg-red-50 text-red-600'
                    : 'bg-amber-50 text-amber-600'
              }`}
            >
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                Storage &amp; Database:{' '}
                {d1ApiAvailable ? (
                  !d1Configured ? (
                    <span className="text-red-600 font-semibold">
                      Cloudflare D1 Binding Missing
                    </span>
                  ) : dbError ? (
                    <span className="text-red-600 font-semibold">
                      Cloudflare D1 Error
                    </span>
                  ) : dataSource === 'd1' ? (
                    <span className="text-emerald-600 font-semibold">
                      Cloudflare D1 Connected (Live Database Active)
                    </span>
                  ) : (
                    <span className="text-amber-600 font-semibold">
                      Cloudflare D1 Connected (Table Empty — Showing Defaults)
                    </span>
                  )
                ) : (
                  <span className="text-amber-600 font-semibold">
                    Local Browser Storage Mode
                  </span>
                )}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {d1ApiAvailable
                  ? !d1Configured
                    ? 'Bind a D1 database as "DB" in Cloudflare Pages > Settings > Functions > Bindings, then redeploy.'
                    : dbError
                      ? `Error: ${dbError}`
                      : dbEmpty
                        ? 'Your D1 portfolio_projects table currently has 0 records. Click "Sync Defaults to Database" or "Add New Project" to store items in D1.'
                        : `Projects are stored and served live from Cloudflare D1.${
                            r2Configured
                              ? ' Image uploads go straight to Cloudflare R2.'
                              : ' Using image URLs or compressed inline images (bind R2 as MEDIA_BUCKET for cloud media).'
                          }`
                  : 'Running locally without Cloudflare Pages Functions. Edits save to this browser; live Cloudflare Pages deploys use D1.'}
              </p>
              {d1ApiAvailable && !passwordConfigured && (
                <p className="text-[11px] text-amber-700 font-medium mt-1">
                  Security tip: Set <code className="font-mono bg-amber-50 px-1 rounded">ADMIN_PASSWORD</code> in Cloudflare Pages Environment Variables so the default passcode is replaced.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            {d1ApiAvailable && d1Configured && hasLegacyDemos && (
              <button
                type="button"
                onClick={handleCleanLegacyDemosInDatabase}
                disabled={syncingDb}
                className="inline-flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl shadow-xs transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                <span>{syncingDb ? 'Cleaning...' : 'Remove Old Demos in DB'}</span>
              </button>
            )}
            {d1ApiAvailable && d1Configured && dbEmpty && (
              <button
                type="button"
                onClick={handleSyncDefaultsToDatabase}
                disabled={syncingDb}
                className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl shadow-xs transition-colors disabled:opacity-60 cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                <span>{syncingDb ? 'Syncing...' : 'Sync Defaults to Database'}</span>
              </button>
            )}
            {!d1ApiAvailable && hasLocalOverrides && (
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => openModal()}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all shrink-0 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>
        </div>

        {statusNotice && (
          <div className="mb-6 p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-blue-600" />
              <span>{statusNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              className="text-blue-500 hover:text-blue-800 cursor-pointer"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Clickable Stats / Filter Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`text-left bg-white p-4 rounded-xl border transition-all cursor-pointer ${
              categoryFilter === 'all'
                ? 'border-blue-500 ring-2 ring-blue-100 shadow-xs'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              All Projects
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.total}</div>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter('web-development')}
            className={`text-left bg-white p-4 rounded-xl border transition-all cursor-pointer ${
              categoryFilter === 'web-development'
                ? 'border-blue-500 ring-2 ring-blue-100 shadow-xs'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              Websites
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.web}</div>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter('video-editing')}
            className={`text-left bg-white p-4 rounded-xl border transition-all cursor-pointer ${
              categoryFilter === 'video-editing'
                ? 'border-purple-500 ring-2 ring-purple-100 shadow-xs'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
              Video Editing
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.video}</div>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter('graphic-design')}
            className={`text-left bg-white p-4 rounded-xl border transition-all cursor-pointer ${
              categoryFilter === 'graphic-design'
                ? 'border-pink-500 ring-2 ring-pink-100 shadow-xs'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-xs font-semibold text-pink-600 uppercase tracking-wider">
              Graphic Design
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{counts.graphic}</div>
          </button>
        </div>

        {/* Projects List */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
            <h3 className="font-bold text-slate-900 text-base">
              {categoryFilter === 'all'
                ? 'All Portfolio Items'
                : `${categoryFilter.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())} Projects`}{' '}
              ({filteredProjects.length})
            </h3>
            <span className="text-xs text-slate-400">
              Click edit, preview, or delete to manage
            </span>
          </div>

          {loadingProjects ? (
            <div className="p-8 text-center text-slate-400">Loading projects...</div>
          ) : filteredProjects.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              No projects in this view yet. Click &ldquo;Add New Project&rdquo; to add one!
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-[#27282C] shrink-0 border border-slate-200">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        unoptimized
                        className={
                          project.category === 'web-development' ||
                          project.category === 'graphic-design'
                            ? 'object-contain'
                            : 'object-cover'
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {project.category.replace('-', ' ')}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                            <span>Featured</span>
                          </span>
                        )}
                        {project.client && (
                          <span className="text-xs text-slate-500 font-medium truncate">
                            • {project.client}
                          </span>
                        )}
                        {project.category === 'web-development' && project.fullScreenshotUrl && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                            <Monitor className="w-2.5 h-2.5" />
                            <span>Full Preview</span>
                          </span>
                        )}
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base text-slate-900 mt-0.5 truncate">
                        {project.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {project.category === 'web-development' && project.liveDemoUrl
                          ? `${formatDisplayUrl(project.liveDemoUrl)} — ${project.description}`
                          : project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    {project.category === 'web-development' && (
                      <>
                        <Link
                          href={`/our-works/website?id=${encodeURIComponent(project.id)}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Open dedicated website showcase page"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </Link>
                        {project.liveDemoUrl && (
                          <a
                            href={normalizeExternalUrl(project.liveDemoUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Visit live website"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                      title="Edit project"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
                      className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <h3 className="font-bold text-lg text-slate-900">
                {editingProject ? 'Edit Project' : 'Add New Portfolio Project'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="overflow-y-auto p-6 space-y-4">
              {formError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Category Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Project Category
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, category: 'web-development' }))
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      formData.category === 'web-development'
                        ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, category: 'video-editing' }))
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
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
                      setFormData((prev) => ({ ...prev, category: 'graphic-design' }))
                    }
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      formData.category === 'graphic-design'
                        ? 'bg-pink-50 border-pink-300 text-pink-700 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>Graphic Design</span>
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
                  placeholder="e.g. ABHA — Luxury Clothing & Attar E-Commerce Store"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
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
                  placeholder="e.g. ABHA, TechCreator, etc."
                  value={formData.client}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, client: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Primary Card Thumbnail */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    {formData.category === 'web-development'
                      ? 'Card Thumbnail Image *'
                      : 'Project Image / Thumbnail *'}
                  </label>
                  {formData.imageUrl && (
                    <span className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                      <CheckCircle className="w-3.5 h-3.5" /> Attached
                    </span>
                  )}
                </div>

                {formData.category === 'web-development' && (
                  <p className="text-[11px] text-slate-500">
                    Shown on the Our Works card (e.g. device mockup or hero screenshot).
                  </p>
                )}

                <input
                  type="text"
                  required
                  placeholder="Enter image path (/portfolio/...) or URL..."
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                />

                <div className="flex items-center justify-between gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-medium text-slate-700">
                    <Upload className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload Thumbnail</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'imageUrl')}
                      className="hidden"
                    />
                  </label>

                  {uploadingField === 'imageUrl' && (
                    <span className="text-xs text-blue-600 animate-pulse">
                      Processing thumbnail...
                    </span>
                  )}

                  {formData.imageUrl && (
                    <div className="relative w-14 h-10 rounded-md overflow-hidden border border-slate-200 bg-[#27282C] shrink-0">
                      <Image
                        src={formData.imageUrl}
                        alt="Thumbnail preview"
                        fill
                        unoptimized
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Website-Specific Controls: Full Homepage Screenshot + Live URL */}
              {formData.category === 'web-development' && (
                <>
                  <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="block text-xs font-semibold text-blue-800 uppercase tracking-wider">
                        Full Homepage Screenshot (Preview Page)
                      </label>
                      {formData.fullScreenshotUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, fullScreenshotUrl: '' }))
                          }
                          className="text-[11px] font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-600">
                      Shown on{' '}
                      <code className="font-mono bg-white px-1 rounded">/our-works/website</code>.
                      If empty, the thumbnail image is used.
                    </p>

                    <input
                      type="text"
                      placeholder="/portfolio/abha-full.jpg or https://..."
                      value={formData.fullScreenshotUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          fullScreenshotUrl: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-blue-200 bg-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-white hover:bg-blue-50 text-xs font-medium text-blue-700">
                        <Upload className="w-3.5 h-3.5 text-blue-600" />
                        <span>Upload Full Homepage Screenshot</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'fullScreenshotUrl')}
                          className="hidden"
                        />
                      </label>

                      {uploadingField === 'fullScreenshotUrl' && (
                        <span className="text-xs text-blue-600 animate-pulse">
                          Processing screenshot...
                        </span>
                      )}

                      {formData.fullScreenshotUrl && (
                        <div className="relative w-12 h-14 rounded-md overflow-hidden border border-blue-200 bg-white shrink-0">
                          <Image
                            src={formData.fullScreenshotUrl}
                            alt="Full screenshot preview"
                            fill
                            unoptimized
                            className="object-cover object-top"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
                      Live Website URL
                    </label>
                    <input
                      type="text"
                      inputMode="url"
                      placeholder="https://early-bird313.github.io/Clothing-e-commerece-website/"
                      value={formData.liveDemoUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, liveDemoUrl: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </>
              )}

              {/* Video URL (If Video Editing) */}
              {formData.category === 'video-editing' && (
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <label className="block text-xs font-semibold text-purple-700 uppercase tracking-wider">
                      Google Drive / YouTube / MP4 Video URL
                    </label>
                    {getYouTubeThumbnailUrl(formData.videoUrl) && (
                      <button
                        type="button"
                        onClick={() => {
                          const thumb = getYouTubeThumbnailUrl(formData.videoUrl);
                          if (thumb) {
                            setFormData((prev) => ({ ...prev, imageUrl: thumb }));
                          }
                        }}
                        className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        Use YouTube Thumbnail
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    inputMode="url"
                    placeholder="https://drive.google.com/file/d/.../view or https://youtube.com/shorts/..."
                    value={formData.videoUrl}
                    onChange={(e) => {
                      const nextUrl = e.target.value;
                      const ytThumb = getYouTubeThumbnailUrl(nextUrl);
                      setFormData((prev) => ({
                        ...prev,
                        videoUrl: nextUrl,
                        imageUrl: !prev.imageUrl.trim() && ytThumb ? ytThumb : prev.imageUrl,
                      }));
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-purple-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Supports Google Drive file links (<code>/file/d/.../view</code>), YouTube, Shorts, Vimeo, or direct MP4 URLs.
                    {extractGoogleDriveFileId(formData.videoUrl) && (
                      <span className="block text-purple-700 font-medium mt-0.5">
                        Google Drive link detected — set Drive sharing to &ldquo;Anyone with the link&rdquo; (Viewer).
                      </span>
                    )}
                  </p>
                </div>
              )}

              {/* Tags */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. E-Commerce, Reel, Responsive UI"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, tags: e.target.value }))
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
                    setFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Featured Toggle */}
              <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, featured: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Mark as Featured Project</span>
              </label>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={uploadingField !== null}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all disabled:opacity-60 cursor-pointer"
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
