import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Trophy, Target, List, Edit2, Trash2, X, ChevronLeft, ChevronRight, Save, Download, Shuffle, Book, Filter, Search } from 'lucide-react';

const REFRAG_LIBRARY = [
  { id: 1, name: 'Mirage: Prefire Window', command: '.prefire mirage window', duration: 5, cat: 'Entry', map: 'Mirage' },
  { id: 2, name: 'Mirage: Prefire Palace', command: '.prefire mirage palace', duration: 5, cat: 'Entry', map: 'Mirage' },
  { id: 3, name: 'Mirage: A Site Nades', command: '.nades mirage', duration: 10, cat: 'Utility', map: 'Mirage' },
  { id: 4, name: 'Mirage: Crossfire A Site', command: '.crossfire mirage a', duration: 5, cat: 'Defensive', map: 'Mirage' },
  { id: 5, name: 'Mirage: Retake A Site', command: '.retake mirage a', duration: 10, cat: 'Retake', map: 'Mirage' },
  { id: 6, name: 'Inferno: Prefire Banana', command: '.prefire inferno banana', duration: 5, cat: 'Entry', map: 'Inferno' },
  { id: 7, name: 'Inferno: Prefire Apps', command: '.prefire inferno apps', duration: 5, cat: 'Entry', map: 'Inferno' },
  { id: 8, name: 'Inferno: B Site Nades', command: '.nades inferno', duration: 10, cat: 'Utility', map: 'Inferno' },
  { id: 9, name: 'Inferno: Crossfire B Site', command: '.crossfire inferno b', duration: 5, cat: 'Defensive', map: 'Inferno' },
  { id: 10, name: 'Inferno: Retake B Site', command: '.retake inferno b', duration: 10, cat: 'Retake', map: 'Inferno' },
  { id: 11, name: 'Nuke: Peek Hut/Blue', command: '.peek nuke hut', duration: 5, cat: 'Entry', map: 'Nuke' },
  { id: 12, name: 'Nuke: Peek Ramp', command: '.peek nuke ramp', duration: 5, cat: 'Entry', map: 'Nuke' },
  { id: 13, name: 'Nuke: Outside Smokes', command: '.nades nuke', duration: 10, cat: 'Utility', map: 'Nuke' },
  { id: 14, name: 'Nuke: Crossfire A Site', command: '.crossfire nuke a', duration: 5, cat: 'Defensive', map: 'Nuke' },
  { id: 15, name: 'Nuke: Clutch Scenarios', command: '.clutch nuke', duration: 10, cat: 'Clutch', map: 'Nuke' },
  { id: 16, name: 'Ancient: Prefire Mid', command: '.prefire ancient middle', duration: 5, cat: 'Entry', map: 'Ancient' },
  { id: 17, name: 'Ancient: B Site Nades', command: '.nades ancient', duration: 10, cat: 'Utility', map: 'Ancient' },
  { id: 18, name: 'Ancient: Retake B Site', command: '.retake ancient b', duration: 10, cat: 'Retake', map: 'Ancient' },
  { id: 19, name: 'Anubis: Prefire A Main', command: '.prefire anubis a', duration: 5, cat: 'Entry', map: 'Anubis' },
  { id: 20, name: 'Anubis: B Site Nades', command: '.nades anubis', duration: 10, cat: 'Utility', map: 'Anubis' },
  { id: 21, name: 'Anubis: Crossfire B', command: '.crossfire anubis b', duration: 5, cat: 'Defensive', map: 'Anubis' },
  { id: 22, name: 'Vertigo: Prefire Ramp', command: '.prefire vertigo ramp', duration: 5, cat: 'Entry', map: 'Vertigo' },
  { id: 23, name: 'Vertigo: B Site Holds', command: '.crossfire vertigo b', duration: 5, cat: 'Defensive', map: 'Vertigo' },
  { id: 24, name: 'Dust 2: Crossfire Long', command: '.crossfire dust2 long', duration: 5, cat: 'Defensive', map: 'Dust 2' },
  { id: 25, name: 'Dust 2: Retake B Site', command: '.retake dust2 b', duration: 10, cat: 'Retake', map: 'Dust 2' },
  { id: 26, name: 'Overpass: Prefire Short', command: '.prefire overpass short', duration: 5, cat: 'Entry', map: 'Overpass' },
  { id: 27, name: 'Overpass: Retake A Site', command: '.retake overpass a', duration: 10, cat: 'Retake', map: 'Overpass' },
  { id: 28, name: 'Aim: Kill-Diff (General)', command: '.kd', duration: 10, cat: 'Aim', map: null },
  { id: 29, name: 'Aim: Kill-Diff (Static)', command: '.kd static', duration: 5, cat: 'Aim', map: null },
  { id: 30, name: 'Aim: Kill-Diff (Moving)', command: '.kd moving', duration: 5, cat: 'Aim', map: null },
  { id: 31, name: 'Aim: 100 Bots Challenge', command: '.bots 100', duration: 5, cat: 'Aim', map: null },
  { id: 32, name: 'Aim: Spray Control AK', command: '.spray ak47', duration: 5, cat: 'Aim', map: null },
  { id: 33, name: 'Aim: Spray Control M4', command: '.spray m4a1', duration: 5, cat: 'Aim', map: null },
  { id: 34, name: 'Aim: Dynamic Tracking', command: '.tracking', duration: 5, cat: 'Aim', map: null },
  { id: 35, name: 'Movement: Surf Routine', command: '.surf', duration: 15, cat: 'Movement', map: null },
  { id: 36, name: 'Movement: KZ Routine', command: '.kz', duration: 15, cat: 'Movement', map: null },
  { id: 37, name: 'Anubis: Prefire B Apps', command: '.prefire anubis bridge', duration: 5, cat: 'Entry', map: 'Anubis' },
  { id: 38, name: 'Ancient: A Site Nades', command: '.nades ancient a', duration: 10, cat: 'Utility', map: 'Ancient' },
  { id: 39, name: 'Mirage: Mid Control KD', command: '.kd mirage mid', duration: 5, cat: 'Aim', map: 'Mirage' },
  { id: 40, name: 'Inferno: Pit Defensive', command: '.crossfire inferno a', duration: 5, cat: 'Defensive', map: 'Inferno' },
  { id: 41, name: 'Nuke: Lower Retake', command: '.retake nuke b', duration: 10, cat: 'Retake', map: 'Nuke' },
  { id: 42, name: 'Dust 2: B Prefire', command: '.prefire dust2 b', duration: 5, cat: 'Entry', map: 'Dust 2' },
  { id: 43, name: 'Vertigo: A Site Nades', command: '.nades vertigo a', duration: 10, cat: 'Utility', map: 'Vertigo' },
  { id: 44, name: 'Overpass: B Site Nades', command: '.nades overpass b', duration: 10, cat: 'Utility', map: 'Overpass' },
  { id: 45, name: 'Ancient: Mid KD', command: '.kd ancient mid', duration: 5, cat: 'Aim', map: 'Ancient' },
  { id: 46, name: 'Aim: Flick Training', command: '.flick', duration: 5, cat: 'Aim', map: null },
  { id: 47, name: 'Aim: Reaction Speed', command: '.react', duration: 5, cat: 'Aim', map: null },
  { id: 48, name: 'Mirage: B Rush Defense', command: '.rush mirage b', duration: 5, cat: 'Defensive', map: 'Mirage' },
  { id: 49, name: 'Inferno: A Rush Defense', command: '.rush inferno a', duration: 5, cat: 'Defensive', map: 'Inferno' },
  { id: 50, name: 'Nuke: Ramp Rush Defense', command: '.rush nuke ramp', duration: 5, cat: 'Defensive', map: 'Nuke' },
  { id: 51, name: 'Inferno: Pit KD', command: '.kd inferno pit', duration: 5, cat: 'Aim', map: 'Inferno' },
  { id: 52, name: 'Ancient: Lane KD', command: '.kd ancient lane', duration: 5, cat: 'Aim', map: 'Ancient' },
  { id: 53, name: 'Anubis: Bridge KD', command: '.kd anubis bridge', duration: 5, cat: 'Aim', map: 'Anubis' },
  { id: 54, name: 'Dust 2: Short KD', command: '.kd dust2 short', duration: 5, cat: 'Aim', map: 'Dust 2' },
  { id: 55, name: 'Nuke: Squeaky Peek', command: '.peek nuke squeaky', duration: 5, cat: 'Entry', map: 'Nuke' },
  { id: 56, name: 'Mirage: Connector Prefire', command: '.prefire mirage connector', duration: 5, cat: 'Entry', map: 'Mirage' },
  { id: 57, name: 'Overpass: Monster Defense', command: '.rush overpass monster', duration: 5, cat: 'Defensive', map: 'Overpass' },
  { id: 58, name: 'Movement: Bhop Routine', command: '.bhop', duration: 15, cat: 'Movement', map: null },
  { id: 59, name: 'Aim: Micro-flick challenge', command: '.micro', duration: 5, cat: 'Aim', map: null },
  { id: 60, name: 'Mirage: Cat Hold', command: '.crossfire mirage cat', duration: 5, cat: 'Defensive', map: 'Mirage' },
  { id: 61, name: 'Inferno: Apps Hold', command: '.crossfire inferno apps', duration: 5, cat: 'Defensive', map: 'Inferno' },
  { id: 62, name: 'Nuke: Ramp Hold', command: '.crossfire nuke ramp', duration: 5, cat: 'Defensive', map: 'Nuke' },
  { id: 63, name: 'Ancient: Cave Prefire', command: '.prefire ancient cave', duration: 5, cat: 'Entry', map: 'Ancient' },
  { id: 64, name: 'Anubis: Mid Prefire', command: '.prefire anubis middle', duration: 5, cat: 'Entry', map: 'Anubis' },
  { id: 65, name: 'Dust 2: Cat Prefire', command: '.prefire dust2 cat', duration: 5, cat: 'Entry', map: 'Dust 2' },
  { id: 66, name: 'Inferno: Mid KD', command: '.kd inferno middle', duration: 5, cat: 'Aim', map: 'Inferno' },
  { id: 67, name: 'Mirage: A Site KD', command: '.kd mirage a', duration: 5, cat: 'Aim', map: 'Mirage' },
  { id: 68, name: 'Mirage: B Site KD', command: '.kd mirage b', duration: 5, cat: 'Aim', map: 'Mirage' },
  { id: 69, name: 'Nuke: Outside KD', command: '.kd nuke outside', duration: 10, cat: 'Aim', map: 'Nuke' },
  { id: 70, name: 'Ancient: A Site KD', command: '.kd ancient a', duration: 5, cat: 'Aim', map: 'Ancient' },
  { id: 71, name: 'Ancient: B Site KD', command: '.kd ancient b', duration: 5, cat: 'Aim', map: 'Ancient' },
  { id: 72, name: 'Overpass: Mid KD', command: '.kd overpass mid', duration: 5, cat: 'Aim', map: 'Overpass' },
  { id: 73, name: 'Vertigo: Ramp KD', command: '.kd vertigo ramp', duration: 5, cat: 'Aim', map: 'Vertigo' },
  { id: 74, name: 'Anubis: Mid KD', command: '.kd anubis mid', duration: 5, cat: 'Aim', map: 'Anubis' },
  { id: 75, name: 'Dust 2: A Site KD', command: '.kd dust2 a', duration: 5, cat: 'Aim', map: 'Dust 2' },
  { id: 76, name: 'Mirage: Top Mid Peek', command: '.peek mirage topmid', duration: 5, cat: 'Entry', map: 'Mirage' },
  { id: 77, name: 'Inferno: Boiler Peek', command: '.peek inferno boiler', duration: 5, cat: 'Entry', map: 'Inferno' },
  { id: 78, name: 'Ancient: Donut Peek', command: '.peek ancient donut', duration: 5, cat: 'Entry', map: 'Ancient' },
  { id: 79, name: 'Anubis: Tunnels Peek', command: '.peek anubis tunnel', duration: 5, cat: 'Entry', map: 'Anubis' },
  { id: 80, name: 'Nuke: Lobby Peek', command: '.peek nuke lobby', duration: 5, cat: 'Entry', map: 'Nuke' },
];

const CS2Tracker = () => {
  const [activeTab, setActiveTab] = useState('playlists');
  const [sessions, setSessions] = useState([]);
  const [matches, setMatches] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [journals, setJournals] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [statsFilter, setStatsFilter] = useState({ map: 'All', period: '30' });
  const [currentRandomPlaylist, setCurrentRandomPlaylist] = useState(null); // Holds the currently generated random playlist
  const [lastRandomDuration, setLastRandomDuration] = useState(0); // Stores the duration of the last generated random playlist
  const [randomizerMap, setRandomizerMap] = useState('All');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('session'); // 'session', 'match', or 'playlist'
  const [editingItem, setEditingItem] = useState(null);

  // Load data
  useEffect(() => {
    const savedSessions = localStorage.getItem('cs2_sessions');
    const savedMatches = localStorage.getItem('cs2_matches');
    const savedPlaylists = localStorage.getItem('cs2_playlists');
    const savedJournals = localStorage.getItem('cs2_journals');
    if (savedSessions) setSessions(JSON.parse(savedSessions));
    if (savedMatches) setMatches(JSON.parse(savedMatches));
    if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
    if (savedJournals) setJournals(JSON.parse(savedJournals));
    try {
      if (savedSessions) setSessions(JSON.parse(savedSessions));
      if (savedMatches) setMatches(JSON.parse(savedMatches));
      if (savedPlaylists) setPlaylists(JSON.parse(savedPlaylists));
      if (savedJournals) setJournals(JSON.parse(savedJournals));
    } catch (e) {
      console.error("Failed to load saved data from localStorage", e);
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('cs2_sessions', JSON.stringify(sessions));
    localStorage.setItem('cs2_matches', JSON.stringify(matches));
    localStorage.setItem('cs2_playlists', JSON.stringify(playlists));
    localStorage.setItem('cs2_journals', JSON.stringify(journals));
  }, [sessions, matches, playlists, journals]);

  // --- Helpers ---
  const handleAddOrUpdate = (data) => {
    const typeMap = {
      session: [sessions, setSessions],
      match: [matches, setMatches],
      playlist: [playlists, setPlaylists],
      journal: [journals, setJournals]
    };

    const [list, setter] = typeMap[modalType];
    
    if (editingItem) {
      setter(list.map(item => item.id === editingItem.id ? { ...data, id: item.id } : item));
    } else {
      setter([...list, { ...data, id: Date.now() }]);
    }

    setIsModalOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id, type) => {
    if (type === 'session') setSessions(sessions.filter(s => s.id !== id));
    if (type === 'match') setMatches(matches.filter(m => m.id !== id));
    if (type === 'playlist') setPlaylists(playlists.filter(p => p.id !== id));
    if (type === 'journal') setJournals(journals.filter(j => j.id !== id));
  };

  const exportToCSV = () => {
    const data = [
      ...sessions.map(s => ({ Type: 'Training', Date: s.date, Detail: s.type, Value: `${s.duration}m`, Notes: s.notes })),
      ...matches.map(m => ({ Type: 'Match', Date: m.date, Detail: m.map, Value: m.result, Notes: m.notes }))
    ];
    if (data.length === 0) return;
    
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => 
      Object.values(row).map(val => `"${String(val).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
    
    const blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cs2_tracker_export_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const generateRandomPlaylist = (targetMins) => {
    let currentMins = 0;
    const selected = [];
    const pool = REFRAG_LIBRARY.filter(s => 
      randomizerMap === 'All' || s.map === randomizerMap || s.cat === 'Aim' || s.cat === 'Movement'
    );
    const shuffled = [...pool].sort(() => 0.5 - Math.random());

    for (const scenario of shuffled) {
      if (currentMins + scenario.duration <= targetMins) {
        selected.push(scenario);
        currentMins += scenario.duration;
      }
    }
    const generatedPlaylist = {
      title: `${randomizerMap === 'All' ? 'Random' : randomizerMap} Routine (${currentMins}m)`,
      notes: selected.map(s => `${s.name}: ${s.command} (${s.duration}m)`).join('\n'),
      date: new Date().toISOString().split('T')[0]
    };
    setCurrentRandomPlaylist(generatedPlaylist);
    setLastRandomDuration(targetMins);
  };

  const filteredLibrary = useMemo(() => REFRAG_LIBRARY.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.cat.toLowerCase().includes(searchQuery.toLowerCase())
  ), [searchQuery]);

  const allMaps = useMemo(() => [...new Set(matches.map(m => m.map))], [matches]);

  const statsData = useMemo(() => {
    const now = new Date();
    return matches.filter(m => {
      const mDate = new Date(m.date);
      const diff = (now - mDate) / (1000 * 60 * 60 * 24);
      return (statsFilter.map === 'All' || m.map === statsFilter.map) && (diff <= parseInt(statsFilter.period));
    });
  }, [matches, statsFilter]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter flex items-center gap-2">
              <Target className="text-orange-500" /> CS2 PERFORMANCE HUB
            </h1>
            <p className="text-slate-400 text-sm">Track routines, Refrag sessions, and match history.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => { setModalType('session'); setEditingItem(null); setIsModalOpen(true); }} 
              className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all">
              <Plus size={18} /> Training
            </button>
            <button onClick={() => { setModalType('match'); setEditingItem(null); setIsModalOpen(true); }}
              className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all">
              <Trophy size={18} /> Match
            </button>
            <button onClick={exportToCSV}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all text-slate-300">
              <Download size={18} /> Export CSV
            </button>
          </div>
        </header>

        <nav className="flex gap-4 mb-6 border-b border-slate-800">
          <button onClick={() => setActiveTab('playlists')} className={`pb-2 px-2 font-bold transition-colors ${activeTab === 'playlists' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-500'}`}>Playlist Builder</button>
          <button onClick={() => setActiveTab('calendar')} className={`pb-2 px-2 font-bold transition-colors ${activeTab === 'calendar' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-500'}`}>Calendar & Journals</button>
          <button onClick={() => setActiveTab('history')} className={`pb-2 px-2 font-bold transition-colors ${activeTab === 'history' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-500'}`}>Match History</button>
          <button onClick={() => setActiveTab('stats')} className={`pb-2 px-2 font-bold transition-colors ${activeTab === 'stats' ? 'text-orange-500 border-b-2 border-orange-500' : 'text-slate-500'}`}>Analytics</button>
        </nav>

        <main>
          {activeTab === 'calendar' && <Calendar currentDate={currentDate} setCurrentDate={setCurrentDate} sessions={sessions} matches={matches} journals={journals} onEdit={(item, type) => { setEditingItem(item); setModalType(type); setIsModalOpen(true); }} />}
          
          {activeTab === 'playlists' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4"> {/* Reduced space-y for compactness */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5"> {/* Reduced padding */}
                    <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Shuffle size={18} className="text-orange-500"/> Quick Routine Randomizer</h2>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <p className="text-sm text-slate-400">Generates a balanced Refrag routine based on time and map.</p>
                      <select 
                        className="bg-slate-800 border border-slate-700 rounded p-2 text-xs text-white font-bold outline-none focus:border-orange-500 transition-colors"
                        value={randomizerMap}
                        onChange={(e) => setRandomizerMap(e.target.value)}
                      >
                        {['All', 'Mirage', 'Inferno', 'Nuke', 'Ancient', 'Anubis', 'Vertigo', 'Dust 2', 'Overpass'].map(m => (
                          <option key={m} value={m}>{m === 'All' ? 'Any Map' : m}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {[10, 15, 20, 30, 45, 60].map(mins => (
                        <button key={mins} onClick={() => generateRandomPlaylist(mins)} 
                          className="bg-slate-800 hover:bg-orange-600 border border-slate-700 px-4 py-2 rounded font-bold text-sm transition-all">
                          {mins} Min Routine
                        </button>
                      ))}
                      {lastRandomDuration > 0 && (
                        <button onClick={() => generateRandomPlaylist(lastRandomDuration)}
                          className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 rounded font-bold text-sm transition-all flex items-center gap-2">
                          <Shuffle size={16} /> Refresh
                        </button>
                      )}
                    </div>
                    {currentRandomPlaylist && (
                      <div className="mt-6 bg-slate-800 p-3 rounded border border-slate-700">
                        <h3 className="text-md font-bold text-white mb-2">{currentRandomPlaylist.title}</h3>
                        <pre className="font-mono text-xs text-orange-400 whitespace-pre-wrap max-h-40 overflow-y-auto">{currentRandomPlaylist.notes}</pre>
                        <button onClick={() => { setEditingItem(currentRandomPlaylist); setModalType('playlist'); setIsModalOpen(true); }}
                          className="mt-3 w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-2 rounded transition-colors flex items-center justify-center gap-2 text-sm">
                          <Save size={16} /> Save this Playlist
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Reduced gap */}
                    <button onClick={() => { setModalType('playlist'); setEditingItem(null); setIsModalOpen(true); }}
                      className="border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center p-5 text-slate-500 hover:text-slate-300 hover:border-slate-500 cursor-pointer transition-all bg-slate-900/50 w-full">
                      <Plus size={30} className="mb-2" /> {/* Smaller icon */}
                      <span className="font-bold text-sm">Manual Playlist Builder</span> {/* Smaller text */}
                    </button>
                    {playlists.map(p => (
                      <PlaylistCard key={p.id} p={p} onEdit={() => { setEditingItem(p); setModalType('playlist'); setIsModalOpen(true); }} onDelete={() => deleteItem(p.id, 'playlist')} />
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit"> {/* Reduced padding */}
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Target size={18} className="text-blue-500"/> Refrag Library</h2>
                  <div className="relative mb-4">
                    <Search size={14} className="absolute left-3 top-3 text-slate-500" />
                    <input type="text" placeholder="Search scenarios..." className="w-full bg-slate-950 border border-slate-800 rounded p-2 pl-9 text-xs" 
                      value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                  </div>
                  <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                    {filteredLibrary.map(s => (
                      <div key={s.id} className="p-2 bg-slate-800/50 rounded border border-slate-700 flex justify-between items-center group">
                        <div>
                          <div className="text-xs font-bold text-white">{s.name}</div>
                          <div className="text-[10px] text-slate-500 uppercase">{s.cat} • {s.duration}m</div>
                        </div>
                        <button onClick={() => { setModalType('playlist'); handleAddOrUpdate({ title: s.name, notes: `${s.name}: ${s.command}`, date: new Date().toISOString().split('T')[0] }); }} 
                          className="p-1 hover:bg-orange-600 rounded text-slate-400 hover:text-white transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800 text-slate-400 font-bold uppercase text-xs">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Map</th>
                    <th className="p-4">Result</th>
                    <th className="p-4 text-center">ADR / Rating</th>
                    <th className="p-4">Notes</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {matches.sort((a,b) => new Date(b.date) - new Date(a.date)).map(m => (
                    <tr key={m.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 text-slate-400 font-mono">{m.date}</td>
                      <td className="p-4 font-bold text-white">{m.map}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${m.result === 'Win' ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
                          {m.result}
                        </span>
                      </td>
                      <td className="p-4 text-center text-xs">
                        <span className="text-slate-300">{m.adr || '-'} ADR</span>
                        <span className="mx-2 text-slate-600">|</span>
                        <span className="text-blue-400">{m.rating || '-'} Rtg</span>
                      </td>
                      <td className="p-4 text-slate-500 italic max-w-xs truncate">{m.notes}</td>
                      <td className="p-4 text-right space-x-2">
                        <button onClick={() => { setEditingItem(m); setModalType('match'); setIsModalOpen(true); }} className="text-slate-400 hover:text-white"><Edit2 size={14}/></button>
                        <button onClick={() => deleteItem(m.id, 'match')} className="text-slate-400 hover:text-red-500"><Trash2 size={14}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div className="bg-slate-900 p-4 border border-slate-800 rounded-xl flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 text-sm">
                  <Filter size={14} className="text-slate-500" />
                  <span className="text-slate-400 font-bold uppercase text-xs">Filters:</span>
                </div>
                <select className="bg-slate-950 border border-slate-700 rounded p-1 text-xs text-white" 
                  value={statsFilter.map} onChange={e => setStatsFilter({...statsFilter, map: e.target.value})}>
                  <option>All</option>
                  {allMaps.map(map => <option key={map}>{map}</option>)}
                </select>
                <select className="bg-slate-950 border border-slate-700 rounded p-1 text-xs text-white"
                  value={statsFilter.period} onChange={e => setStatsFilter({...statsFilter, period: e.target.value})}>
                  <option value="7">Last 7 Days</option><option value="30">Last 30 Days</option><option value="90">Last 90 Days</option><option value="365">Last Year</option><option value="9999">All Time</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <h4 className="text-slate-500 font-bold text-xs uppercase mb-6">Win Rate Trend</h4>
                  <WinRateChart matches={statsData} />
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <h4 className="text-slate-500 font-bold text-xs uppercase mb-6">Daily Training Volume</h4>
                  <TrainingVolumeChart sessions={sessions} period={statsFilter.period} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Matches Tracked" value={statsData.length} color="text-white" />
                <StatCard label="Win Rate" value={`${statsData.length ? Math.round((statsData.filter(m => m.result === 'Win').length / statsData.length) * 100) : 0}%`} color="text-green-400" />
                <StatCard label="Total Training" value={`${sessions.reduce((acc, curr) => acc + Number(curr.duration), 0)}m`} color="text-blue-400" />
              </div>
            </div>
          )}
        </main>

        {isModalOpen && <Modal modalType={modalType} editingItem={editingItem} sessions={sessions} onSave={handleAddOrUpdate} onClose={() => setIsModalOpen(false)} />}
      </div>
    </div>
  );
};

const PlaylistCard = ({ p, onEdit, onDelete }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-lg relative group"> {/* Reduced padding */}
    <div className="absolute right-2 top-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"> {/* Smaller buttons, reduced gap */}
      <button onClick={onEdit} className="text-slate-400 hover:text-white p-1"><Edit2 size={14} /></button> {/* Smaller icon */}
      <button onClick={onDelete} className="text-slate-400 hover:text-red-500 p-1"><Trash2 size={14} /></button> {/* Smaller icon */}
    </div>
    <h3 className="text-lg font-bold text-white mb-1">{p.title}</h3> {/* Smaller text */}
    <div className="bg-slate-800 p-2 rounded font-mono text-[10px] text-orange-400 whitespace-pre-wrap max-h-20 overflow-y-auto"> {/* Reduced padding, smaller text, fixed height */}
      {p.notes || "No commands added."}
    </div>
    <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider"> {/* Smaller text */}
      <List size={12} /> Refrag Routine
    </div>
  </div>
);

const StatCard = ({ label, value, color }) => (
  <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
    <h4 className="text-slate-500 font-bold text-xs uppercase mb-4">{label}</h4>
    <div className={`text-4xl font-black ${color}`}>{value}</div>
  </div>
);

const WinRateChart = ({ matches }) => {
  const wins = matches.filter(m => m.result === 'Win').length;
  const total = matches.length || 1;
  const percent = Math.round((wins / total) * 100);
  
  return (
    <div className="flex items-center justify-around h-40">
      <div className="relative h-32 w-32">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="283" strokeDashoffset={283 - (283 * percent) / 100} className="text-green-500 transition-all duration-1000" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-white">{percent}%</div>
      </div>
      <div className="text-sm space-y-2">
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded" /> <span className="text-slate-400">Wins: {wins}</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-800 rounded" /> <span className="text-slate-400">Loss/Draw: {total - wins}</span></div>
      </div>
    </div>
  );
};

const TrainingVolumeChart = ({ sessions, period }) => {
  const days = parseInt(period);
  const data = Array.from({length: days}, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    const dateStr = d.toISOString().split('T')[0];
    const daySessions = sessions.filter(s => s.date === dateStr);
    const total = daySessions.reduce((acc, curr) => acc + Number(curr.duration), 0);
    return { date: dateStr, val: total };
  });
  
  const max = Math.max(...data.map(d => d.val), 60);

  return (
    <div className="h-40 flex items-end gap-1">
      {data.map((d, i) => (
        <div key={i} className="flex-1 bg-blue-600/20 group relative rounded-t" style={{ height: `${(d.val / max) * 100}%` }}>
          <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-t" />
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 font-bold whitespace-nowrap bg-blue-600 px-1 rounded">{d.val}m</div>
        </div>
      ))}
    </div>
  );
};

const Modal = ({ modalType, editingItem, sessions, onSave, onClose }) => {
  const [formData, setFormData] = useState(editingItem || {
    date: new Date().toISOString().split('T')[0],
    type: 'Aim',
    duration: '30',
    map: 'Mirage',
    result: 'Win',
    score: '',
    adr: '',
    rating: '',
    notes: '',
    refragLink: '',
    title: '',
    steps: []
  });
  
  useEffect(() => {
    if (modalType === 'journal' && !editingItem) {
      const daySessions = sessions.filter(s => s.date === formData.date);
      const summary = daySessions.length > 0 
        ? `TRAINING SUMMARY:\n${daySessions.map(s => `- ${s.type}: ${s.duration}m`).join('\n')}\n\nNOTES:\n`
        : "No training sessions found for this date.\n\nNOTES:\n";
      setFormData(prev => ({ ...prev, notes: summary }));
    }
  }, [formData.date, modalType, sessions, editingItem]); // Added sessions and editingItem to dependencies

  const addFromLibrary = (scenario) => {
    const newNotes = formData.notes ? `${formData.notes}\n${scenario.name}: ${scenario.command}` : `${scenario.name}: ${scenario.command}`;
    setFormData({ ...formData, notes: newNotes });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white capitalize flex items-center gap-2">{editingItem ? 'Edit' : 'Add'} {modalType} {modalType === 'journal' && <Book size={18} className="text-orange-500" />}</h2>
          <button onClick={onClose}><X className="text-slate-400 hover:text-white" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Date</label>
            <input type="date" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white" 
              value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          {modalType === 'session' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Focus</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option>Aim</option><option>Utility</option><option>Movement</option><option>VOD Review</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Mins</label>
                <input type="number" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
              </div>
            </div>
          )}
          {modalType === 'match' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Map</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.map} onChange={e => setFormData({...formData, map: e.target.value})}>
                  <option>Mirage</option><option>Inferno</option><option>Nuke</option><option>Ancient</option><option>Anubis</option><option>Vertigo</option><option>Dust 2</option><option>Overpass</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Result</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.result} onChange={e => setFormData({...formData, result: e.target.value})}>
                  <option>Win</option><option>Loss</option><option>Draw</option>
                </select>
              </div>
            </div>
          )}
          {modalType === 'match' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">ADR</label>
                <input type="number" step="0.1" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.adr} onChange={e => setFormData({...formData, adr: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Rating</label>
                <input type="number" step="0.01" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                  value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} />
              </div>
            </div>
          )}
          {modalType === 'playlist' && (
              <div>
                  <label className="block text-sm text-slate-400 mb-1">Playlist Name</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white"
                      placeholder="Daily Warmup" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
          )}
          {modalType === 'playlist' && (
            <div>
              <label className="block text-sm text-slate-400 mb-1">Add Scenario from Refrag Library</label>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-950 rounded border border-slate-800">
                {REFRAG_LIBRARY.map(s => (
                  <button key={s.id} onClick={() => addFromLibrary(s)} className="text-left text-[10px] bg-slate-800 hover:bg-slate-700 p-2 rounded text-slate-300 transition-colors">
                    + {s.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <label className="block text-sm text-slate-400 mb-1">{modalType === 'journal' ? 'Journal Entry' : 'Notes / Commands'}</label>
            <textarea className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white h-24"
              value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          </div>
          <button onClick={() => onSave(formData)} className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded transition-colors flex items-center justify-center gap-2">
            <Save size={18} /> Save Entry
          </button>
        </div>
      </div>
    </div>
  );
};

const Calendar = ({ currentDate, setCurrentDate, sessions, matches, journals, onEdit, onDelete }) => {
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-24 bg-slate-900/50 border border-slate-800"></div>);
  
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const daySessions = sessions.filter(s => s.date === dateStr);
    const dayMatches = matches.filter(m => m.date === dateStr);
    const dayJournal = journals?.find(j => j.date === dateStr);

      days.push(
        <div key={d} className="h-28 bg-slate-800 border border-slate-700 p-1 overflow-y-auto group relative">
          <div className="flex justify-between items-start mb-1">
            <span className="text-xs text-slate-500 font-bold">{d}</span>
            <button onClick={() => onEdit(dayJournal || { date: dateStr }, 'journal')} className="opacity-0 group-hover:opacity-100 transition-opacity">
              <Plus size={12} className="text-orange-500" />
            </button>
          </div>
          {daySessions.map(s => (
            <div key={s.id} 
              className="text-[10px] bg-blue-900/40 text-blue-300 p-1 mb-1 rounded flex justify-between items-center group/item border border-blue-800/50">
              <span onClick={() => onEdit(s, 'session')} className="cursor-pointer truncate flex-1">🎯 {s.type} ({s.duration}m)</span>
              <button onClick={(e) => { e.stopPropagation(); onDelete(s.id, 'session'); }} className="opacity-0 group-hover/item:opacity-100 hover:text-red-400">
                <Trash2 size={10} />
              </button>
            </div>
          ))}
          {dayMatches.map(m => (
            <div key={m.id}
              className={`text-[10px] p-1 mb-1 rounded flex justify-between items-center group/item border ${m.result === 'Win' ? 'bg-green-900/40 text-green-300 border-green-800/50' : 'bg-red-900/40 text-red-300 border-red-800/50'}`}>
              <span onClick={() => onEdit(m, 'match')} className="cursor-pointer truncate flex-1">🏆 {m.map} {m.result}</span>
              <button onClick={(e) => { e.stopPropagation(); onDelete(m.id, 'match'); }} className="opacity-0 group-hover/item:opacity-100 hover:text-red-400">
                <Trash2 size={10} />
              </button>
            </div>
          ))}
          {dayJournal && (
            <div onClick={() => onEdit(dayJournal, 'journal')} className="text-[10px] bg-orange-900/40 text-orange-300 p-1 mb-1 rounded cursor-pointer truncate border border-orange-800/50">
              📓 Journaled
            </div>
          )}
        </div>
      );
  }

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden shadow-xl">
      <div className="p-4 flex justify-between items-center border-b border-slate-800">
        <h2 className="text-lg font-bold text-white">{monthName} {currentDate.getFullYear()}</h2>
        <div className="flex gap-2">
          <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))} className="p-1 hover:bg-slate-800 rounded"><ChevronLeft /></button>
          <button onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))} className="p-1 hover:bg-slate-800 rounded"><ChevronRight /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-500 bg-slate-800/50 py-2">
        <div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div>
      </div>
      <div className="grid grid-cols-7">
        {days}
      </div>
    </div>
  );
};

export default CS2Tracker;