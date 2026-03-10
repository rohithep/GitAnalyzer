import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Code, Cpu, Layers, GitCommit, FileCode, CheckCircle, ChevronRight, Server, Linkedin } from 'lucide-react';
import axios from 'axios';

interface AnalysisResult {
  repoInfo: {
    name: string;
    description: string;
    stars: number;
    forks: number;
  };
  summary: string;
  architecture: string;
  folderStructure?: string;
  techStack?: string[];
  suggestions?: string[];
}

function App() {
  const [repoUrl, setRepoUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  // Parallax setup
  const { scrollYProgress } = useScroll();
  const yFloating1 = useTransform(scrollYProgress, [0, 1], ['0%', '150%']);
  const yFloating2 = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);
  const yFloating3 = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const yFloating4 = useTransform(scrollYProgress, [0, 1], ['0%', '-150%']);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;

    setAnalyzing(true);
    setError('');

    try {
      const { data } = await axios.post('http://localhost:3001/api/analyze', { repoUrl });
      setResult(data);
      // Optional: scroll to result smoothly
      setTimeout(() => {
        document.getElementById('result-dashboard')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error('Analysis error:', err);
      setError('Failed to analyze repository. Please check the URL and try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleExample = (url: string) => {
    setRepoUrl(url);
    // You can optionally trigger the form submission here
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden relative">
      {/* Background gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] rounded-full bg-blue-600/10 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full">
        {/* Navigation */}
        <nav className="container mx-auto px-4 py-8 max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-2 z-50">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
              <Github className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">GitAnalyzer</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400 z-50">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="https://github.com/rohithep" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-full transition-all border border-zinc-700/50">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/rohith-ep" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-full shadow-lg shadow-indigo-500/20 transition-all border border-indigo-500/50">
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex flex-col items-center pt-10 px-4">

          {/* Floating parallax code elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden max-w-7xl mx-auto w-full">
            <motion.div style={{ y: yFloating1 }} className="absolute top-[15%] left-[10%] opacity-20 hidden md:block">
              <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-indigo-400 font-mono text-sm shadow-xl whitespace-nowrap animate-float-slow">
                const app = express()
              </div>
            </motion.div>
            <motion.div style={{ y: yFloating2 }} className="absolute top-[25%] right-[15%] opacity-20 hidden md:block">
              <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-blue-400 font-mono text-sm shadow-xl whitespace-nowrap animate-float-medium">
                {"import { useState } from 'react'"}
              </div>
            </motion.div>
            <motion.div style={{ y: yFloating3 }} className="absolute bottom-[20%] left-[20%] opacity-20 hidden md:block">
              <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 font-mono text-sm shadow-xl whitespace-nowrap animate-float-fast">
                git commit -m 'init'
              </div>
            </motion.div>
            <motion.div style={{ y: yFloating4 }} className="absolute bottom-[30%] right-[25%] opacity-20 hidden md:block">
              <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-400 font-mono text-sm shadow-xl whitespace-nowrap animate-float-slow">
                npm install axios
              </div>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center text-center w-full max-w-4xl mx-auto z-10"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-8 border border-indigo-500/20">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Powered by AI
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent leading-[1.1]">
              Understand Any GitHub <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500 drop-shadow-sm">Repository Instantly</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 font-light">
              Paste a repository link and let AI explain the project structure, tech stack, and architecture in seconds.
            </motion.p>

            <motion.form variants={itemVariants} onSubmit={handleAnalyze} className="w-full max-w-2xl relative group mb-10">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative flex items-center bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/50 rounded-2xl p-2 shadow-2xl">
                <div className="pl-4">
                  <Github className="w-5 h-5 text-zinc-400" />
                </div>
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/user/project"
                  className="w-full bg-transparent border-none text-white px-4 py-3 focus:outline-none placeholder:text-zinc-600 md:text-lg"
                  required
                />
                <button
                  type="submit"
                  disabled={analyzing}
                  className="bg-indigo-600 text-white hover:bg-indigo-500 font-semibold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap shadow-lg shadow-indigo-500/20"
                >
                  {analyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <span className="sparkle mb-0.5">✨</span> Analyze
                    </>
                  )}
                </button>
              </div>
              {error && <p className="text-red-400 mt-4 text-sm font-medium absolute w-full text-center">{error}</p>}
            </motion.form>

            <motion.div variants={itemVariants} className="flex flex-wrap justify-center items-center gap-6 text-sm text-zinc-500">
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Free to use</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> No signup required</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Instant results</span>
            </motion.div>
          </motion.div>
        </section>

        {/* Powerful Features Section */}
        <section id="features" className="py-24 px-4 relative z-10 bg-zinc-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Powerful <span className="text-indigo-400">Features</span></h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">Everything you need to understand any GitHub repository quickly and efficiently.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <span className="text-xl">✨</span>, title: "AI Repository Explanation", desc: "Get intelligent summaries of any codebase with AI-powered analysis that understands context and purpose.", color: "bg-blue-500", shadow: "shadow-blue-500/20" },
                { icon: <Code className="w-5 h-5 text-white" />, title: "Tech Stack Detection", desc: "Automatically identify programming languages, frameworks, and dependencies used in the project.", color: "bg-fuchsia-500", shadow: "shadow-fuchsia-500/20" },
                { icon: <Layers className="w-5 h-5 text-white" />, title: "Architecture Analysis", desc: "Understand the project structure, design patterns, and architectural decisions at a glance.", color: "bg-emerald-500", shadow: "shadow-emerald-500/20" },
                { icon: <GitCommit className="w-5 h-5 text-white" />, title: "Dependency Insights", desc: "Analyze package.json, requirements.txt, and other dependency files to understand project requirements.", color: "bg-orange-500", shadow: "shadow-orange-500/20" },
                { icon: <FileCode className="w-5 h-5 text-white" />, title: "Developer Friendly Reports", desc: "Receive well-formatted, easy-to-read reports with code snippets and structured information.", color: "bg-cyan-500", shadow: "shadow-cyan-500/20" },
                { icon: <ChevronRight className="w-5 h-5 text-white" />, title: "Folder Structure Visualization", desc: "See the complete directory structure with important files and folders highlighted.", color: "bg-purple-500", shadow: "shadow-purple-500/20" }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-zinc-900/60 p-8 rounded-2xl border border-zinc-800/80 hover:bg-zinc-800/80 hover:border-zinc-700 transition duration-300 shadow-xl"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-6 shadow-lg ${feature.shadow}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">How It <span className="text-indigo-400">Works</span></h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">Four simple steps to understand any codebase.</p>
            </div>

            <div className="space-y-0 relative">
              <div className="absolute left-1/2 md:left-[calc(50%-1px)] top-0 bottom-0 w-[2px] bg-zinc-800/80 hidden md:block" />

              {[
                { step: "01", title: "Paste GitHub Repo URL", desc: "Simply copy and paste any public GitHub repository link into the input field.", icon: <Github className="w-6 h-6 text-white" />, color: "bg-indigo-500", gradientFrom: "from-indigo-500", shadow: "shadow-indigo-500/40", align: "left" },
                { step: "02", title: "System Fetches Repository", desc: "Our backend calls the GitHub API to retrieve repository data, files, and structure.", icon: <Server className="w-6 h-6 text-white" />, color: "bg-blue-600", gradientFrom: "from-blue-600", shadow: "shadow-blue-600/40", align: "right" },
                { step: "03", title: "Ollama AI Analyzes", desc: "The local Ollama LLM processes the repository data and generates insights.", icon: <Cpu className="w-6 h-6 text-white" />, color: "bg-violet-500", gradientFrom: "from-violet-500", shadow: "shadow-violet-500/40", align: "left" },
                { step: "04", title: "Receive Detailed Explanation", desc: "Get a comprehensive breakdown of the project with tech stack and architecture.", icon: <span className="text-xl">✨</span>, color: "bg-fuchsia-500", gradientFrom: "from-fuchsia-500", shadow: "shadow-fuchsia-500/40", align: "right" }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`flex flex-col md:flex-row items-center w-full my-8 ${item.align === 'right' ? 'md:justify-end' : 'md:justify-start'} relative`}
                >

                  {/* Step Connector Node */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-zinc-900 border-4 border-zinc-950 items-center justify-center z-10 transition-transform">
                    <div className={`w-10 h-10 rounded-full ${item.color} ${item.shadow} shadow-[0_0_15px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center`}>
                      {item.icon}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className={`glass-panel w-full md:w-[45%] bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-8 shadow-xl ${item.align === 'right' ? 'md:ml-auto' : 'md:mr-auto'}`}>
                    <div className="flex flex-col md:flex-col items-start gap-4">
                      <span className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b ${item.gradientFrom} to-zinc-800/50`}>{item.step}</span>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>

                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Try It Now Section */}
        <section className="py-24 px-4 relative z-10 mb-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Try It <span className="text-indigo-400">Now</span></h2>
              <p className="text-zinc-400">Enter a GitHub repository URL and get instant AI analysis.</p>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-8 md:p-12 shadow-2xl">
              <form onSubmit={handleAnalyze} className="relative flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-2 mb-8">
                <div className="pl-4">
                  <Github className="w-5 h-5 text-zinc-500" />
                </div>
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/user/project"
                  className="w-full bg-transparent border-none text-white px-4 py-3 focus:outline-none placeholder:text-zinc-600 text-sm"
                  required
                />
                <button
                  type="submit"
                  disabled={analyzing}
                  className="bg-indigo-600 text-white hover:bg-indigo-500 font-semibold py-3 px-6 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center shrink-0"
                >
                  {analyzing ? 'Analyzing...' : <>✨ Analyze Project</>}
                </button>
              </form>

              <div>
                <p className="text-sm font-medium text-zinc-500 mb-4 tracking-wide">Or try an example:</p>
                <div className="flex flex-wrap gap-3">
                  {['github.com/facebook/react', 'github.com/vercel/next.js', 'github.com/microsoft/vscode'].map((url, i) => (
                    <button
                      key={i}
                      onClick={() => handleExample(`https://${url}`)}
                      className="px-4 py-2 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-lg text-sm transition-all"
                    >
                      {url.replace('github.com/', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        {result && (
          <motion.section
            id="result-dashboard"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-24 px-4 overflow-hidden"
          >
            <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-2xl max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-10 pb-8 border-b border-zinc-800">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Github className="w-8 h-8 text-zinc-300" />
                    <h2 className="text-3xl font-bold">{result.repoInfo.name}</h2>
                  </div>
                  <p className="text-zinc-400 max-w-xl">{result.repoInfo.description}</p>
                </div>
                <div className="flex gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800/50">
                  <div className="text-center px-4">
                    <p className="text-2xl font-bold text-white">{result.repoInfo.stars || 0}</p>
                    <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Stars</p>
                  </div>
                  <div className="w-px bg-zinc-800" />
                  <div className="text-center px-4">
                    <p className="text-2xl font-bold text-white">{result.repoInfo.forks || 0}</p>
                    <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Forks</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-indigo-400" />
                      AI Summary
                    </h3>
                    <div className="p-6 bg-zinc-950/50 rounded-2xl border border-zinc-800/50 leading-relaxed text-zinc-300 whitespace-pre-wrap">
                      {result.summary}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Layers className="w-5 h-5 text-blue-400" />
                      Architecture
                    </h3>
                    <div className="p-6 bg-zinc-950/50 rounded-2xl border border-zinc-800/50 leading-relaxed text-zinc-300 whitespace-pre-wrap">
                      {result.architecture}
                    </div>
                  </div>

                  {result.folderStructure && (
                    <div>
                      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Code className="w-5 h-5 text-purple-400" />
                        Folder Structure
                      </h3>
                      <div className="p-4 bg-[#0d1017] rounded-xl border border-zinc-800/60 font-mono text-xs leading-relaxed text-emerald-400/80 whitespace-pre overflow-x-auto shadow-inner">
                        {result.folderStructure}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-emerald-400" />
                      Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {result.techStack?.map((tech: string, i: number) => (
                        <span key={i} className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-zinc-200 font-medium flex items-center gap-2">
                          <Code className="w-3 h-3 text-emerald-400" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-amber-400" />
                      Suggestions
                    </h3>
                    <ul className="space-y-3">
                      {result.suggestions?.map((suggestion: string, i: number) => (
                        <li key={i} className="flex gap-3 items-start p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl relative overflow-hidden group">
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500/50 group-hover:bg-amber-400 transition-colors" />
                          <ChevronRight className="w-4 h-4 text-amber-500 mt-1 shrink-0" />
                          <span className="text-sm text-zinc-300">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* Footer */}
        <footer className="py-8 border-t border-zinc-800 bg-[#09090b] relative z-20">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Github className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-white tracking-wide">GitHub Analyzer</span>
            </div>
            <div className="text-xs text-zinc-500 flex gap-6">
              <a href="#" className="flex items-center gap-1 hover:text-zinc-300 transition-colors"><Github className="w-3 h-3" /> GitHub</a>
              <a href="#" className="flex items-center gap-1 hover:text-zinc-300 transition-colors"><FileCode className="w-3 h-3" /> Documentation</a>
              <a href="#" className="hover:text-zinc-300 transition-colors">About</a>
            </div>
          </div>
          <p className="text-center text-xs text-zinc-600 mt-6 md:mt-0 font-medium tracking-widest">
            Powered by Ollama AI • Built by Rohith Ep
          </p>
        </footer>

      </div>
    </div>
  );
}

export default App;
