import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database,
  Folder,
  FolderOpen,
  File,
  ChevronRight,
  ChevronDown,
  Check,
  CheckCheck,
  Copy,
  FileText,
  Server,
  Cpu,
  Brain,
  Shield,
  Layout,
  Terminal,
  Activity,
  Settings,
  ArrowRight,
  Search,
  HelpCircle,
  Layers,
  Sparkles
} from 'lucide-react';
import {
  SYSTEM_ARCH_COMPONENTS,
  DATABASE_DESIGN,
  PROJECT_FOLDER_STRUCTURE,
  API_SPECIFICATION,
  MODULE_BREAKDOWNS,
  USER_FLOW_STEPS,
  ADMIN_FLOW_STEPS
} from '../data';
import {
  SQL_SCHEMA_SCRIPTS,
  COMPLETE_SQL_DDL_SCRIPT,
  SEED_DATA_INSERT_SCRIPT
} from '../sql_data';
import { SPRING_BOOT_DOCS, JavaFile } from '../spring_data';
import { DatabaseTable, FolderNode, ApiGroup, ArchitecturalComponent, ModuleDetail } from '../types';

// Recursively render Folder Node
const FolderTreeNode = ({ node, depth = 0 }: { node: FolderNode; depth?: number; key?: string }) => {
  const [isExpanded, setIsExpanded] = useState(depth < 2); // Auto-expand root steps
  const isDir = node.type === 'dir';

  return (
    <div className="select-none" style={{ marginLeft: `${depth * 12}px` }}>
      <div 
        onClick={() => isDir && setIsExpanded(!isExpanded)}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md transition-colors cursor-pointer text-sm ${
          isDir ? 'hover:bg-zinc-800/50 text-zinc-300' : 'hover:bg-zinc-800/30 text-zinc-400'
        }`}
      >
        {isDir ? (
          isExpanded ? <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" /> : <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
        ) : (
          <div className="w-4" />
        )}
        
        {isDir ? (
          isExpanded ? (
            <FolderOpen className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-500 shrink-0" />
          )
        ) : (
          <File className="w-4 h-4 text-sky-450 shrink-0" />
        )}

        <span className={`font-mono text-xs ${node.name === 'pom.xml' || node.name === 'docker-compose.yml' ? 'text-emerald-400 font-semibold' : ''}`}>
          {node.name}
        </span>

        {node.description && (
          <span className="text-[11px] text-zinc-500 italic truncate ml-2 hidden md:inline font-mono">
            // {node.description}
          </span>
        )}
      </div>

      {isDir && isExpanded && node.children && (
        <div className="border-l border-zinc-800/80 ml-3.5 pl-1 my-0.5">
          {node.children.map((child, idx) => (
            <FolderTreeNode key={`${child.name}-${idx}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function SpecsViewer() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'database' | 'er' | 'folders' | 'api' | 'modules' | 'flows'>('architecture');
  const [selectedArchComponent, setSelectedArchComponent] = useState<ArchitecturalComponent>(SYSTEM_ARCH_COMPONENTS[0]);
  const [selectedTable, setSelectedTable] = useState<DatabaseTable>(DATABASE_DESIGN[0]);
  const [apiSearch, setApiSearch] = useState('');
  const [selectedApiGroup, setSelectedApiGroup] = useState<ApiGroup>(API_SPECIFICATION[0]);
  const [activeEndpointPath, setActiveEndpointPath] = useState<string>(API_SPECIFICATION[0].endpoints[0].path);
  const [selectedModule, setSelectedModule] = useState<ModuleDetail>(MODULE_BREAKDOWNS[0]);
  const [activeFlowType, setActiveFlowType] = useState<'user' | 'admin'>('user');
  const [hoveredRelationship, setHoveredRelationship] = useState<string | null>(null);
  const [activeSqlTab, setActiveSqlTab] = useState<'ddl' | 'full' | 'seed'>('ddl');
  const [copiedText, setCopiedText] = useState<'ddl' | 'full' | 'seed' | null>(null);
  const [selectedJavaFile, setSelectedJavaFile] = useState<JavaFile>(SPRING_BOOT_DOCS[0]);
  const [copiedJavaCode, setCopiedJavaCode] = useState<boolean>(false);

  const handleCopyJava = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedJavaCode(true);
    setTimeout(() => {
      setCopiedJavaCode(false);
    }, 2000);
  };

  const handleCopySql = (text: string, tab: 'ddl' | 'full' | 'seed') => {
    navigator.clipboard.writeText(text);
    setCopiedText(tab);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  // Filtered endpoints based on search
  const filteredApiGroups = useMemo(() => {
    if (!apiSearch) return API_SPECIFICATION;
    return API_SPECIFICATION.map(group => {
      const matchedEndpoints = group.endpoints.filter(
        ep => ep.path.toLowerCase().includes(apiSearch.toLowerCase()) || 
              ep.summary.toLowerCase().includes(apiSearch.toLowerCase()) || 
              ep.description.toLowerCase().includes(apiSearch.toLowerCase())
      );
      return { ...group, endpoints: matchedEndpoints };
    }).filter(group => group.endpoints.length > 0);
  }, [apiSearch]);

  const activeEndpoint = useMemo(() => {
    for (const group of API_SPECIFICATION) {
      const found = group.endpoints.find(ep => ep.path === activeEndpointPath);
      if (found) return found;
    }
    return API_SPECIFICATION[0].endpoints[0];
  }, [activeEndpointPath]);

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 pb-3">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900 flex items-center gap-2">
          <Settings className="w-55 h-5.5 text-zinc-800" />
          <span>Interactive Architectural System Blueprint Specs</span>
        </h1>
        <p className="text-xs text-zinc-500 mt-0.5">Explore Spring Boot Java backends, MySQL relational structures, and network topology layers.</p>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-1.5 bg-zinc-200/50 p-1.5 rounded-xl border border-zinc-200">
        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'architecture'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          <span>Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('database')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'database'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80 font-bold'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Database className="w-3.5 h-3.5 text-amber-600" />
          <span>DB Design</span>
        </button>

        <button
          onClick={() => setActiveTab('er')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'er'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80 font-bold'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-pink-600" />
          <span>ER Diagram</span>
        </button>

        <button
          onClick={() => setActiveTab('folders')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'folders'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80 font-bold'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5 text-sky-600" />
          <span>Folders</span>
        </button>

        <button
          onClick={() => setActiveTab('api')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'api'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80 font-bold'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-emerald-600" />
          <span>API Specs</span>
        </button>

        <button
          onClick={() => setActiveTab('modules')}
          className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-lg transition-all ${
            activeTab === 'modules'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Settings className="w-3.5 h-3.5 text-purple-605" />
          <span>Modules</span>
        </button>

        <button
          onClick={() => setActiveTab('flows')}
          className={`flex items-center justify-center gap-2 py-2 px-1 text-[11px] font-bold rounded-lg transition-all col-span-2 sm:col-span-1 ${
            activeTab === 'flows'
              ? 'bg-white text-zinc-950 shadow-xs border border-zinc-200/80'
              : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/40'
          }`}
        >
          <Activity className="w-3.5 h-3.5 text-teal-600" />
          <span>Flows</span>
        </button>
      </div>

      {/* Dynamic Display Area */}
      <div id="blueprint-content-area" className="min-h-[500px]">
        
        {/* TAB 1: SYSTEM ARCHITECTURE */}
        {activeTab === 'architecture' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-7 bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4.5 h-4.5 text-indigo-600" />
                  <h2 className="text-sm font-bold text-zinc-800">System Integration Diagram</h2>
                </div>
                <p className="text-xs text-zinc-500 mb-6">
                  Click any block inside our deployment cluster model to inspect its core functional metrics and secure protocols.
                </p>
              </div>

              {/* Grid Architecture Blocks */}
              <div className="space-y-4 my-2">
                <div className="flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[0])}
                    className={`w-full max-w-md py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'client' 
                        ? 'bg-indigo-50/50 border-indigo-500 text-indigo-900 scale-[1.01]' 
                        : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 hover:border-zinc-300'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 flex items-center justify-center gap-1">
                      <Layout className="w-3 h-3" /> Client Layer
                    </div>
                    <div className="font-bold text-xs mt-0.5">React JS Web Front-End</div>
                  </button>
                </div>

                <div className="flex justify-center my-0.5">
                  <ArrowRight className="w-4 h-4 text-zinc-300 rotate-90" />
                </div>

                <div className="flex justify-center">
                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[1])}
                    className={`w-full max-w-md py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'gateway' 
                        ? 'bg-zinc-100 border-zinc-400 text-zinc-900 scale-[1.01] shadow-xs' 
                        : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 flex items-center justify-center gap-1">
                      <Server className="w-3 h-3 text-zinc-400" /> Edge Gateway
                    </div>
                    <div className="font-bold text-xs mt-0.5">Nginx Proxy & Route Router</div>
                  </button>
                </div>

                <div className="flex justify-center">
                  <ArrowRight className="w-4 h-4 text-zinc-300 rotate-90" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[2])}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'security' 
                        ? 'bg-purple-50/50 border-purple-500 text-purple-900 scale-[1.01] shadow-xs' 
                        : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-600 flex items-center justify-center gap-1">
                      <Shield className="w-3 h-3" /> Security Filters
                    </div>
                    <div className="font-bold text-xs mt-0.5">Spring Security JWT</div>
                  </button>

                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[3])}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'app' 
                        ? 'bg-emerald-50/50 border-emerald-500 text-emerald-950 scale-[1.01] shadow-xs' 
                        : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 flex items-center justify-center gap-1">
                      <Cpu className="w-3 h-3" /> Application Hub
                    </div>
                    <div className="font-bold text-xs mt-0.5">Spring Boot 3 Web</div>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-16 md:gap-32">
                  <ArrowRight className="w-4 h-4 text-zinc-300 rotate-90" />
                  <ArrowRight className="w-4 h-4 text-zinc-300 rotate-90" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[5])}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'storage' 
                        ? 'bg-amber-50/50 border-amber-500 text-amber-950 scale-[1.01]' 
                        : 'bg-white border-zinc-200 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600 flex items-center justify-center gap-1">
                      <Database className="w-3 h-3" /> Database
                    </div>
                    <div className="font-bold text-xs mt-0.5">MySQL 8.0 Primary</div>
                  </button>

                  <button 
                    onClick={() => setSelectedArchComponent(SYSTEM_ARCH_COMPONENTS[4])}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      selectedArchComponent.id === 'ai' 
                        ? 'bg-pink-50/50 border-pink-400 text-pink-950 scale-[1.01]' 
                        : 'bg-white border-zinc-200 hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-pink-600 flex items-center justify-center gap-1">
                      <Brain className="w-3 h-3" /> Cognitive logic
                    </div>
                    <div className="font-bold text-xs mt-0.5">Gemini 2.5 Flash SDK</div>
                  </button>
                </div>
              </div>

              <div className="text-center text-[10px] text-zinc-500 bg-zinc-100 p-2 rounded-lg border border-zinc-200 font-mono mt-4">
                Virtual Network Node bridge: <span className="text-zinc-650 font-bold">dsa_mentor_network</span>
              </div>
            </div>

            <div className="lg:col-span-
5 flex flex-col gap-6">
              <div className="bg-white rounded-xl border border-zinc-200 p-5 shadow-xs">
                <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">Component Spec Sheet</span>
                <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5 mt-1">
                  {selectedArchComponent.name}
                </h3>
                
                <div className="flex flex-wrap gap-1 mt-2">
                  {selectedArchComponent.technologies.map(tech => (
                    <span key={tech} className="bg-zinc-100 text-zinc-700 text-[10px] font-mono px-2 py-0.5 rounded-md border border-zinc-200">
                      {tech}
                    </span>
                  ))}
                </div>

                <hr className="border-zinc-200 my-3.5" />
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">{selectedArchComponent.description}</p>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-mono font-bold uppercase text-zinc-500 tracking-wider">Operational Duties</h5>
                  <ul className="space-y-1.5">
                    {selectedArchComponent.responsibilities.map((resp, i) => (
                      <li key={i} className="flex gap-1.5 text-xs text-zinc-650">
                        <Check className="w-3.5 h-3.5 text-emerald-605 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: DATABASE DESIGN */}
        {activeTab === 'database' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-4 bg-white rounded-xl border border-zinc-200 p-4 flex flex-col gap-2 max-h-[600px] overflow-y-auto shadow-xs">
              <div className="p-1 mb-2">
                <h3 className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-amber-650" />
                  <span>MySQL 8 Schema Registry</span>
                </h3>
              </div>

              {DATABASE_DESIGN.map(tab => (
                <button
                  key={tab.name}
                  onClick={() => setSelectedTable(tab)}
                  className={`w-full text-left p-3 rounded-xl transition-all border outline-none ${
                    selectedTable.name === tab.name
                      ? 'bg-amber-50/50 border-amber-500'
                      : 'bg-zinc-50/30 border-zinc-100 hover:bg-zinc-100/50 text-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${selectedTable.name === tab.name ? 'text-amber-900' : 'text-zinc-800'}`}>`{tab.name}`</span>
                    <span className="bg-white text-[10px] text-zinc-500 px-1.5 py-0.2 rounded font-mono border border-zinc-200">
                      {tab.columns.length} Fields
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-5 shadow-xs">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase">Relational Entity Spec</span>
                <h3 className="text-sm font-bold text-zinc-90s mt-0.5 font-mono">`{selectedTable.name}`</h3>
                <p className="text-xs text-zinc-500 mt-1">{selectedTable.description}</p>
              </div>

              <div className="border border-zinc-200 rounded-xl overflow-hidden bg-zinc-50/30">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="bg-zinc-100 text-[10px] font-mono tracking-wider text-zinc-600 border-b border-zinc-200">
                      <th className="py-2 px-3 font-semibold">Column Name</th>
                      <th className="py-2 px-3 font-semibold">Type</th>
                      <th className="py-2 px-3 font-semibold">Rules</th>
                      <th className="py-2 px-3 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {selectedTable.columns.map(col => (
                      <tr key={col.name} className="hover:bg-zinc-100/30">
                        <td className="py-2.5 px-3 font-mono font-bold text-zinc-800">{col.name}</td>
                        <td className="py-2.5 px-3 font-mono text-zinc-600 text-[11px]">{col.type}</td>
                        <td className="py-2.5 px-3 font-mono text-zinc-400 text-[10px]">{col.constraint || '-'}</td>
                        <td className="py-2.5 px-3 text-zinc-600">{col.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MySQL Interactive Code Panel */}
              <div className="border border-zinc-200 rounded-xl overflow-hidden bg-zinc-900 text-zinc-100 flex flex-col mt-2 shadow-sm animate-fade-in">
                <div className="bg-zinc-950 px-4 py-2.5 border-b border-zinc-805 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-mono tracking-wider font-bold text-zinc-400 uppercase">MySQL SCRIPT</span>
                  </div>

                  <div className="flex p-0.5 bg-zinc-900 border border-zinc-800 rounded-lg">
                    <button
                      onClick={() => setActiveSqlTab('ddl')}
                      className={`px-2 py-1 text-[10px] font-bold rounded transiton-all outline-none ${
                        activeSqlTab === 'ddl' ? 'bg-amber-550 text-zinc-950' : 'text-zinc-400'
                      }`}
                    >
                      `{selectedTable.name}` DDL
                    </button>
                    <button
                      onClick={() => setActiveSqlTab('full')}
                      className={`px-2 py-1 text-[10px] font-bold rounded transiton-all outline-none ${
                        activeSqlTab === 'full' ? 'bg-amber-550 text-zinc-950' : 'text-zinc-400'
                      }`}
                    >
                      Full Schema
                    </button>
                    <button
                      onClick={() => setActiveSqlTab('seed')}
                      className={`px-2 py-1 text-[10px] font-bold rounded transiton-all outline-none ${
                        activeSqlTab === 'seed' ? 'bg-amber-550 text-zinc-950' : 'text-zinc-400'
                      }`}
                    >
                      Seeds
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-zinc-950/40 relative">
                  <pre className="text-[10px] font-mono text-zinc-350 overflow-auto max-h-[300px]">
                    {activeSqlTab === 'ddl' && (
                      <code>
                        {`-- DDL for table \`${selectedTable.name}\`\n`}
                        {SQL_SCHEMA_SCRIPTS[selectedTable.name]?.createTable}
                        {SQL_SCHEMA_SCRIPTS[selectedTable.name]?.indexes ? `\n\n-- Indexes:\n${SQL_SCHEMA_SCRIPTS[selectedTable.name]?.indexes}` : ''}
                      </code>
                    )}
                    {activeSqlTab === 'full' && <code>{COMPLETE_SQL_DDL_SCRIPT}</code>}
                    {activeSqlTab === 'seed' && <code>{SEED_DATA_INSERT_SCRIPT}</code>}
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: ER DIAGRAM */}
        {activeTab === 'er' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4 shadow-xs"
          >
            <div>
              <h2 className="text-sm font-bold text-zinc-800 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-pink-600" />
                <span>Logical Foreign References Topology</span>
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">Hover mapping paths to inspect database foreign connections.</p>
            </div>

            <div className="flex flex-wrap gap-2 p-3 bg-zinc-100 rounded-lg">
              <button 
                onMouseEnter={() => setHoveredRelationship('user_profile')}
                onMouseLeave={() => setHoveredRelationship(null)}
                className={`px-3 py-1 font-mono text-[10px] rounded border transition-all ${
                  hoveredRelationship === 'user_profile' ? 'bg-indigo-650 tracking-wide text-white border-indigo-600' : 'bg-white border-zinc-200 text-zinc-700'
                }`}
              >
                users (1) ─── (1) user_profiles
              </button>
              <button 
                onMouseEnter={() => setHoveredRelationship('user_solutions')}
                onMouseLeave={() => setHoveredRelationship(null)}
                className={`px-3 py-1 font-mono text-[10px] rounded border transition-all ${
                  hoveredRelationship === 'user_solutions' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-zinc-200 text-zinc-700'
                }`}
              >
                users (1) ─── (_) code_submissions
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-200 overflow-x-auto">
              {DATABASE_DESIGN.slice(0, 4).map(tab => (
                <div key={tab.name} className="bg-white border border-zinc-200 rounded-xl p-4 shadow-xs">
                  <h4 className="font-mono text-xs font-bold text-zinc-800 border-b pb-1.5 border-zinc-150 mb-2">`{tab.name}`</h4>
                  <ul className="space-y-1 font-mono text-[10px] text-zinc-500">
                    {tab.columns.map(col => (
                      <li key={col.name} className="flex justify-between">
                        <span className="font-bold text-zinc-700">{col.name}</span>
                        <span>{col.type.split(' ')[0]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 4: PROJECT DIRECTORIES TREE */}
        {activeTab === 'folders' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 border border-zinc-950 rounded-xl p-5 shadow-sm text-zinc-200"
          >
            <div className="border-b border-zinc-800 pb-3 mb-4">
              <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                <FolderOpen className="w-4 h-4 text-sky-505" />
                <span>Standard Repository Folder Structure</span>
              </h2>
              <p className="text-[11px] text-zinc-400 mt-0.5">Explore Spring Boot maven folders and React web clusters recursively.</p>
            </div>

            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-950/80 overflow-y-auto max-h-[500px]">
              <FolderTreeNode node={PROJECT_FOLDER_STRUCTURE} />
            </div>
          </motion.div>
        )}

        {/* TAB 5: REST API SPECIFICATION */}
        {activeTab === 'api' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-5 bg-white rounded-xl border border-zinc-200 p-4 space-y-3.5 shadow-xs max-h-[550px] overflow-y-auto">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter API paths..."
                  value={apiSearch}
                  onChange={e => setApiSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1 text-xs rounded-lg border border-zinc-200 focus:outline-none text-zinc-800"
                />
              </div>

              {filteredApiGroups.map(group => (
                <div key={group.name} className="space-y-1.5">
                  <h4 className="text-[10px] font-mono font-black text-zinc-400 uppercase tracking-wider">{group.name}</h4>
                  <div className="space-y-1">
                    {group.endpoints.map(ep => (
                      <button
                        key={ep.path}
                        onClick={() => setActiveEndpointPath(ep.path)}
                        className={`w-full text-left p-2 rounded-lg border font-mono text-[10px] flex items-center gap-2 transition-all ${
                          activeEndpointPath === ep.path 
                            ? 'bg-indigo-50/50 border-indigo-400 text-indigo-900 shadow-xs' 
                            : 'bg-zinc-50/30 border-zinc-100 text-zinc-700'
                        }`}
                      >
                        <span className={`px-1.5 py-0.5 rounded font-black ${
                          ep.method === 'GET' ? 'bg-emerald-50 text-emerald-700' :
                          ep.method === 'POST' ? 'bg-indigo-50 text-indigo-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>{ep.method}</span>
                        <span className="truncate">{ep.path}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-5 shadow-xs">
              <div>
                <h3 className="text-sm font-bold text-zinc-850 flex items-center gap-2 font-mono">
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                    activeEndpoint.method === 'GET' ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'
                  }`}>{activeEndpoint.method}</span>
                  <span>{activeEndpoint.path}</span>
                </h3>
                <p className="text-xs text-zinc-550 mt-1.5">{activeEndpoint.description}</p>
              </div>

              {/* Response Bodies mock snippets */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase">Mock Json Response payload</span>
                <pre className="p-4 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[10px] overflow-auto max-h-[250px]">
                  <code>{activeEndpoint.responseBody}</code>
                </pre>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 6: SPRING BOOT CODE BLUEPRINTS */}
        {activeTab === 'modules' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-4 bg-white rounded-xl border border-zinc-200 p-4 flex flex-col gap-1.5 h-[550px] overflow-y-auto shadow-xs">
              <h4 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest pb-1 border-b mb-2">Java Backend Source Catalog</h4>
              {SPRING_BOOT_DOCS.map(file => (
                <button
                  key={file.name}
                  onClick={() => setSelectedJavaFile(file)}
                  className={`w-full text-left p-2.5 rounded-lg border font-mono text-[11px] transition-all ${
                    selectedJavaFile.name === file.name 
                      ? 'bg-emerald-50/40 border-emerald-505 text-emerald-950 shadow-xs' 
                      : 'bg-zinc-50/20 border-zinc-100 text-zinc-650'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{file.name}</span>
                  </div>
                  <span className="text-[9px] text-zinc-400 leading-normal block mt-1 line-clamp-1">{file.description}</span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 bg-zinc-900 border border-zinc-950 rounded-xl p-5 flex flex-col justify-between shadow-sm text-zinc-200">
              <div>
                <div className="flex justify-between items-center border-b border-zinc-800 pb-3.5 mb-4">
                  <div>
                    <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Active File: {selectedJavaFile.path}</span>
                    <h3 className="text-xs font-bold text-white mt-1 font-mono">{selectedJavaFile.name}</h3>
                  </div>

                  <button
                    onClick={() => handleCopyJava(selectedJavaFile.code)}
                    className="bg-zinc-850 hover:bg-zinc-800 text-zinc-300 hover:text-white px-2.5 py-1.5 rounded-md text-[10px] font-mono border border-zinc-701 flex items-center gap-1 transition-all"
                  >
                    {copiedJavaCode ? <span className="text-emerald-400 font-bold">Copied!</span> : <span>Copy Source</span>}
                  </button>
                </div>

                <pre className="p-4 bg-zinc-950 rounded-xl border border-zinc-950/80 font-mono text-[10px] text-slate-300 overflow-auto max-h-[400px] leading-relaxed">
                  <code>{selectedJavaFile.code}</code>
                </pre>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 7: FLOWS */}
        {activeTab === 'flows' && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-5 shadow-xs animate-fade-in"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="text-sm font-bold text-zinc-850">System Transaction Flowcharts</h2>
                <p className="text-[11px] text-zinc-500">Explore sequences connecting client steps to SQL transactions.</p>
              </div>

              <div className="flex bg-zinc-100 p-0.5 border rounded-lg self-start sm:self-auto shadow-xs">
                <button
                  onClick={() => setActiveFlowType('user')}
                  className={`px-3 py-1 text-[11px] font-semibold rounded ${
                    activeFlowType === 'user' ? 'bg-white text-zinc-800' : 'text-zinc-500'
                  }`}
                >
                  Student Flows
                </button>
                <button
                  onClick={() => setActiveFlowType('admin')}
                  className={`px-3 py-1 text-[11px] font-semibold rounded ${
                    activeFlowType === 'admin' ? 'bg-white text-zinc-800' : 'text-zinc-500'
                  }`}
                >
                  Admin Flows
                </button>
              </div>
            </div>

            <div className="relative border-l-2 border-zinc-200 ml-2 pl-4 space-y-4">
              {(activeFlowType === 'user' ? USER_FLOW_STEPS : ADMIN_FLOW_STEPS).map(step => (
                <div key={step.stepNumber} className="relative bg-zinc-50/50 p-4 rounded-xl border border-zinc-200">
                  <div className="flex justify-between items-center border-b pb-1.5 mb-2">
                    <span className="text-[10px] font-mono text-indigo-650 font-bold uppercase">{step.actor} Step {step.stepNumber}</span>
                    {step.apiTriggered && <span className="text-[10px] bg-zinc-100 font-mono text-zinc-500 px-1.5 py-0.2 rounded border">{step.apiTriggered}</span>}
                  </div>
                  <h4 className="text-xs font-bold text-zinc-805 leading-none">{step.title}</h4>
                  <p className="text-xs text-zinc-650 leading-relaxed mt-1.5">{step.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
