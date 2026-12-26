"use client";

import { getAuthToken } from "@/lib/apiClient";

import React, { useState, useEffect } from 'react';
import { Database, FileText, LayoutList, CheckCircle2, Loader2, BookOpen, Crown } from 'lucide-react';

const URL = process.env.NODE_ENV === 'production' ? 'https://api.onixlingo.onixu.company' : 'http://127.0.0.1:8022';

export default function ContentManager() {
  const [stats, setStats] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [lessonsList, setLessonsList] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<{lang: string, id: string} | null>(null);
  const [lessonContent, setLessonContent] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{type: 'success'|'error', msg: string} | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const headers = { 'Authorization': `Bearer ${(getAuthToken() || '')}` };
      
      const [resStats, resBlog, resLessons] = await Promise.all([
        fetch(`${URL}/api/v1/admin/content-stats`, { headers }),
        fetch(`${URL}/api/v1/admin/blog`, { headers }),
        fetch(`${URL}/api/v1/admin/lessons-list`, { headers })
      ]);
      
      if (resStats.ok) setStats(await resStats.json());
      if (resBlog.ok) setPosts(await resBlog.json());
      if (resLessons.ok) setLessonsList(await resLessons.json());
      
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="flex justify-center items-center h-32">
        <Loader2 className="w-10 h-10 text-amber-700 animate-spin" />
      </div>
    );
  }

  const loadLesson = async (lang: string, id: string) => {
    try {
      setSaveStatus(null);
      const res = await fetch(`${URL}/api/v1/admin/lessons-list/${lang}/${id}`, {
        headers: { 'Authorization': `Bearer ${(getAuthToken() || '')}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSelectedLesson({ lang, id });
        setLessonContent(JSON.stringify(data, null, 2));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const saveLesson = async () => {
    if (!selectedLesson) return;
    try {
      setIsSaving(true);
      setSaveStatus(null);
      // Validate JSON
      const parsed = JSON.parse(lessonContent);
      
      const res = await fetch(`${URL}/api/v1/admin/lessons-list/${selectedLesson.lang}/${selectedLesson.id}`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${(getAuthToken() || '')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content: parsed })
      });
      
      if (res.ok) {
        setSaveStatus({ type: 'success', msg: 'Guardado exitosamente en producción.' });
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus({ type: 'error', msg: 'Error al guardar.' });
      }
    } catch (err: any) {
      setSaveStatus({ type: 'error', msg: 'JSON Inválido: ' + err.message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full max-w-[1800px] mx-auto space-y-2.5 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2.5 gap-2.5 bg-white px-3 py-2 border border-amber-300/80 text-black shadow-xs rounded-none">
        
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-7 h-7 bg-amber-50 border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Database size={28} className="text-amber-700" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-black text-black tracking-wider uppercase leading-none">Gestor de Contenido</h2>
          </div>
        </div>
      </div>

      {/* STATS OVERVIEW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
        <div className="bg-white border border-slate-200 p-2.5 ">
          <div className="flex items-center gap-2 text-black mb-2">
            <BookOpen size={16} />
            <h4 className="text-[10px] uppercase font-black tracking-widest">Lecciones de Inglés</h4>
          </div>
          <p className="text-base font-black text-slate-800">{stats.language_lessons?.en || 0}</p>
        </div>
        <div className="bg-white border border-slate-200 p-2.5 ">
          <div className="flex items-center gap-2 text-black mb-2">
            <BookOpen size={16} />
            <h4 className="text-[10px] uppercase font-black tracking-widest">Lecciones de Francés</h4>
          </div>
          <p className="text-base font-black text-slate-800">{stats.language_lessons?.fr || 0}</p>
        </div>
        <div className="bg-white border border-slate-200 p-2.5 ">
          <div className="flex items-center gap-2 text-black mb-2">
            <BookOpen size={16} />
            <h4 className="text-[10px] uppercase font-black tracking-widest">Lecciones de Chino</h4>
          </div>
          <p className="text-base font-black text-slate-800">{stats.language_lessons?.zh || 0}</p>
        </div>
        <div className="bg-indigo-50 border border-slate-200 p-2.5 ">
          <div className="flex items-center gap-2 text-amber-700 mb-2">
            <Crown size={16} />
            <h4 className="text-[10px] uppercase font-black tracking-widest">Lecciones Ajedrez (Pro)</h4>
          </div>
          <p className="text-base font-black text-indigo-900">{stats.chess_lessons || 0}</p>
        </div>
      </div>

      {/* LESSON EDITOR SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-8">
        {/* Sidebar - File Explorer */}
        <div className="col-span-1 bg-slate-900 border border-slate-200  overflow-hidden rounded-sm flex flex-col h-[330px]">
          <div className="p-2.5 border-b border-slate-200 bg-slate-950">
            <h3 className="text-xs font-black uppercase tracking-widest text-amber-700">Archivos JSON</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {lessonsList && Object.entries(lessonsList).map(([lang, files]: [string, any]) => (
              <div key={lang} className="mb-2.5">
                <div className="px-3 py-1 text-[10px] font-black uppercase tracking-widest text-black mb-1 border-b border-slate-200">
                  {lang === 'en' ? 'Inglés' : lang === 'fr' ? 'Francés' : 'Chino'}
                </div>
                {files.map((file: string) => (
                  <button
                    key={file}
                    onClick={() => loadLesson(lang, file)}
                    className={`w-full text-left px-3 py-2 text-xs font-mono truncate transition-colors ${
                      selectedLesson?.lang === lang && selectedLesson?.id === file
                        ? 'bg-amber-50 text-amber-800 border-l-2 border-slate-200'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-l-2 border-transparent'
                    }`}
                  >
                    {file}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Editor Area */}
        <div className="col-span-1 md:col-span-3 bg-[#1e1e1e] border border-slate-200  rounded-sm flex flex-col h-[330px] relative">
          {selectedLesson ? (
            <>
              <div className="p-2.5 border-b border-slate-200 bg-[#252526] flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-black">
                    app/data/lessons/{selectedLesson.lang}/{selectedLesson.id}
                  </span>
                  {saveStatus && (
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${
                      saveStatus.type === 'success' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {saveStatus.msg}
                    </span>
                  )}
                </div>
                <button 
                  onClick={saveLesson}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-black border border-amber-500 text-xs font-black uppercase tracking-widest transition-colors  disabled:opacity-50"
                >
                  {isSaving ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                  Guardar en Producción
                </button>
              </div>
              <textarea
                value={lessonContent}
                onChange={(e) => setLessonContent(e.target.value)}
                className="flex-1 w-full bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm p-2.5 focus:outline-none resize-none"
                spellCheck={false}
              />
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-black">
              <FileText size={48} className="mb-2.5 opacity-20" />
              <p className="text-sm font-medium">Selecciona un archivo JSON del panel izquierdo</p>
            </div>
          )}
        </div>
      </div>

      {/* BLOG SECTION */}
      <div className="bg-white border border-slate-200  mt-8">
        <div className="p-2.5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2 text-slate-800">
            <FileText size={20} className="text-amber-700" />
            <h3 className="text-sm font-black uppercase tracking-widest">Entradas del Blog</h3>
          </div>
          <button className="px-4 py-2 bg-amber-400 text-black border border-amber-500 text-xs font-black uppercase tracking-wider hover:bg-amber-500 transition-colors">
            + Nuevo Post
          </button>
        </div>
        
        {posts.length === 0 ? (
          <div className="p-12 text-center">
            <LayoutList size={48} className="mx-auto text-black mb-2.5" />
            <p className="text-black font-medium">No hay entradas en el blog aún.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-slate-200 text-[10px] uppercase tracking-widest text-black">
                  <th className="p-2.5 font-black">Título</th>
                  <th className="p-2.5 font-black">Slug</th>
                  <th className="p-2.5 font-black">Estado</th>
                  <th className="p-2.5 font-black">Autor</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-2.5 font-bold text-slate-800">{post.title}</td>
                    <td className="p-2.5 text-xs font-mono text-black">{post.slug}</td>
                    <td className="p-2.5">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-black uppercase tracking-wide border ${
                        post.status === 'published' ? 'bg-teal-50 text-teal-800 border-teal-200' : 'bg-amber-100 text-amber-800 border-slate-200'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-xs text-black">{post.author}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
