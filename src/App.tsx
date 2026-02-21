/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  History as HistoryIcon, 
  Crown, 
  X, 
  ChevronRight, 
  Calendar,
  PenLine,
  Trash2
} from 'lucide-react';
import { format } from 'date-fns';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { FORTUNES, MOCK_ADS } from './constants';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DiaryEntry {
  id: string;
  date: string;
  fortuneId: number;
  content: string;
}

export default function App() {
  const [view, setView] = useState<'home' | 'drawing' | 'result' | 'history'>('home');
  const [currentFortune, setCurrentFortune] = useState<typeof FORTUNES[0] | null>(null);
  const [diaryContent, setDiaryContent] = useState('');
  const [history, setHistory] = useState<DiaryEntry[]>([]);
  const [showSubscription, setShowSubscription] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('fortune_diary_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newHistory: DiaryEntry[]) => {
    setHistory(newHistory);
    localStorage.setItem('fortune_diary_history', JSON.stringify(newHistory));
  };

  const handleDraw = () => {
    setView('drawing');
    // Simulate drawing animation
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * FORTUNES.length);
      setCurrentFortune(FORTUNES[randomIndex]);
      setView('result');
    }, 2000);
  };

  const handleSaveDiary = () => {
    if (!currentFortune) return;
    
    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      fortuneId: currentFortune.id,
      content: diaryContent,
    };

    const updatedHistory = [newEntry, ...history];
    saveHistory(updatedHistory);
    setDiaryContent('');
    setView('home');
    setCurrentFortune(null);
  };

  const deleteEntry = (id: string) => {
    const updatedHistory = history.filter(entry => entry.id !== id);
    saveHistory(updatedHistory);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="p-6 flex justify-between items-center border-b border-stone-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-2" onClick={() => setView('home')}>
          <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <h1 className="serif font-bold text-xl tracking-tight">靈籤日記</h1>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setView('history')} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
            <HistoryIcon className="w-5 h-5 text-stone-600" />
          </button>
          <button onClick={() => setShowSubscription(true)} className="p-2 hover:bg-amber-50 rounded-full transition-colors">
            <Crown className="w-5 h-5 text-amber-500" />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-8">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4 py-12">
                <div className="serif text-4xl font-bold text-stone-800">今日運勢如何？</div>
                <p className="text-stone-500">靜下心來，抽取屬於你的今日籤詩。</p>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleDraw}
                  className="group relative w-48 h-48 rounded-full bg-stone-900 flex flex-col items-center justify-center text-white transition-transform hover:scale-105 active:scale-95 shadow-2xl"
                >
                  <div className="absolute inset-0 border-2 border-dashed border-white/20 rounded-full animate-[spin_20s_linear_infinite]" />
                  <Sparkles className="w-12 h-12 mb-2 group-hover:animate-pulse" />
                  <span className="serif text-2xl font-bold">開始抽籤</span>
                </button>
              </div>

              {/* Ad Section */}
              <div className="bg-stone-50 rounded-2xl p-6 border border-stone-100 space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Sponsored</span>
                  <X className="w-4 h-4 text-stone-300 cursor-pointer" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-stone-800">{MOCK_ADS[0].title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{MOCK_ADS[0].description}</p>
                </div>
                <button className="w-full py-3 bg-stone-800 text-white rounded-xl text-sm font-medium hover:bg-stone-700 transition-colors">
                  {MOCK_ADS[0].buttonText}
                </button>
              </div>
            </motion.div>
          )}

          {view === 'drawing' && (
            <motion.div
              key="drawing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 space-y-8"
            >
              <div className="relative w-32 h-48">
                <motion.div
                  animate={{ 
                    rotate: [0, -10, 10, -10, 10, 0],
                    y: [0, -20, 0]
                  }}
                  transition={{ 
                    duration: 0.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="w-full h-full bg-stone-900 rounded-lg flex items-center justify-center shadow-2xl"
                >
                  <div className="w-4 h-32 bg-amber-500/20 rounded-full blur-xl absolute" />
                  <span className="serif text-white text-4xl font-bold">籤</span>
                </motion.div>
              </div>
              <div className="text-center space-y-2">
                <div className="serif text-2xl font-bold animate-pulse">正在求籤中...</div>
                <p className="text-stone-400">誠心祈求，必有感應</p>
              </div>
            </motion.div>
          )}

          {view === 'result' && currentFortune && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="space-y-8"
            >
              <div className="bg-white border-2 border-stone-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <div className="w-12 h-12 rounded-full border border-stone-100 flex items-center justify-center">
                    <span className="serif font-bold text-stone-300">#0{currentFortune.id}</span>
                  </div>
                </div>
                
                <div className="space-y-6 text-center">
                  <div className="inline-block px-4 py-1 bg-stone-900 text-white rounded-full text-xs font-bold tracking-widest uppercase">
                    今日運勢
                  </div>
                  <h2 className="serif text-6xl font-black text-stone-900">{currentFortune.title}</h2>
                  <div className="h-px bg-stone-100 w-24 mx-auto" />
                  <p className="serif text-xl leading-relaxed text-stone-700">
                    {currentFortune.content}
                  </p>
                  <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
                    <p className="text-sm text-stone-500 italic">「{currentFortune.advice}」</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-stone-400 mb-2">
                  <PenLine className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">寫下今日日記</span>
                </div>
                <textarea
                  value={diaryContent}
                  onChange={(e) => setDiaryContent(e.target.value)}
                  placeholder="此刻的心情是..."
                  className="w-full h-32 p-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all resize-none"
                />
                <button
                  onClick={handleSaveDiary}
                  className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all shadow-lg active:scale-[0.98]"
                >
                  保存今日感悟
                </button>
              </div>
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="serif text-2xl font-bold">過往足跡</h2>
                <button onClick={() => setView('home')} className="text-sm text-stone-400 hover:text-stone-600">返回首頁</button>
              </div>

              {history.length === 0 ? (
                <div className="py-24 text-center space-y-4">
                  <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="w-8 h-8 text-stone-200" />
                  </div>
                  <p className="text-stone-400">尚無日記記錄</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((entry) => {
                    const fortune = FORTUNES.find(f => f.id === entry.fortuneId);
                    return (
                      <div key={entry.id} className="bg-white border border-stone-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-stone-900 rounded-lg flex items-center justify-center text-white serif font-bold text-sm">
                              {fortune?.title}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-stone-800">
                                {format(new Date(entry.date), 'yyyy年MM月dd日')}
                              </div>
                              <div className="text-[10px] text-stone-400 uppercase tracking-widest">
                                {format(new Date(entry.date), 'HH:mm')}
                              </div>
                            </div>
                          </div>
                          <button 
                            onClick={() => deleteEntry(entry.id)}
                            className="p-2 text-stone-200 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-stone-600 text-sm leading-relaxed line-clamp-3">
                          {entry.content}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Subscription Modal */}
      <AnimatePresence>
        {showSubscription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-stone-900/90 backdrop-blur-sm flex items-end"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full bg-white rounded-t-[32px] p-8 space-y-8"
            >
              <div className="flex justify-between items-center">
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
                  <Crown className="w-6 h-6 text-amber-500" />
                </div>
                <button onClick={() => setShowSubscription(false)} className="p-2 hover:bg-stone-100 rounded-full">
                  <X className="w-6 h-6 text-stone-400" />
                </button>
              </div>

              <div className="space-y-2">
                <h2 className="serif text-3xl font-bold">升級專業版</h2>
                <p className="text-stone-500">解鎖更多專屬功能，讓運勢指引更加精準。</p>
              </div>

              <div className="space-y-4">
                {[
                  "無限次數抽籤",
                  "深度運勢解析與建議",
                  "日記雲端備份 (即將推出)",
                  "完全移除廣告內容"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                    </div>
                    <span className="text-sm text-stone-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 space-y-4">
                <button className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold shadow-xl hover:bg-stone-800 transition-all">
                  每月 NT$ 99 訂閱
                </button>
                <p className="text-center text-[10px] text-stone-400 uppercase tracking-widest">
                  隨時可以取消訂閱
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Ad Placeholder */}
      <footer className="p-4 border-t border-stone-100 bg-stone-50">
        <div className="flex items-center justify-between text-[10px] text-stone-400 uppercase tracking-widest mb-2">
          <span>Advertisement</span>
        </div>
        <div className="h-12 bg-stone-200 rounded-lg animate-pulse flex items-center justify-center">
          <span className="text-stone-400 text-[10px]">Banner Ad Placeholder</span>
        </div>
      </footer>
    </div>
  );
}
