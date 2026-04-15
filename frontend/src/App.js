import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from './components/ui/sonner';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { MissionPanel } from './components/MissionPanel';
import { StatusBar } from './components/StatusBar';
import { PlannerPanel } from './components/PlannerPanel';
import { ActivityPanel } from './components/ActivityPanel';
import { LogsPanel } from './components/LogsPanel';
import { ResultPanel } from './components/ResultPanel';

// Mock demos
const MOCK_DEMOS = [
  'Gmail Composer',
  'YouTube Search',
  'HN Summarizer',
  'Twitter Scraper'
];

// Mock plan generator
const generateMockPlan = (goal) => {
  return `Step 1: Navigate to target URL
Step 2: Wait for page load and identify key elements
Step 3: ${goal.includes('email') ? 'Locate compose button and fill email fields' : 
           goal.includes('search') ? 'Find search box and enter query' :
           goal.includes('summarize') ? 'Extract top stories and generate summary' :
           'Identify and interact with relevant elements'}
Step 4: Execute primary action (${goal.includes('email') ? 'send email' :
                                   goal.includes('search') ? 'execute search' :
                                   goal.includes('summarize') ? 'compile results' :
                                   'complete task'})
Step 5: Verify completion and return results`;
};

// Mock activity types
const MOCK_TOOLS = [
  'open_url',
  'click_element',
  'fill_text',
  'wait_for_element',
  'get_text_content',
  'screenshot',
  'search_google',
  'scroll_page'
];

const MOCK_THOUGHTS = [
  'Analyzing page structure...',
  'Identifying interactive elements...',
  'Waiting for dynamic content to load...',
  'Validating form fields...',
  'Checking for error messages...',
  'Preparing to extract results...'
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cdnStatus, setCdnStatus] = useState('connecting');
  const [isRunning, setIsRunning] = useState(false);
  const [formData, setFormData] = useState({
    url: '',
    goal: '',
    credentials: '',
    manualWait: ''
  });
  
  const [pipeline, setPipeline] = useState([
    { id: 'planner', status: 'waiting' },
    { id: 'executor', status: 'waiting' },
    { id: 'recovery', status: 'waiting' }
  ]);
  
  const [statusBar, setStatusBar] = useState({ show: false, status: 'info', message: '' });
  const [plan, setPlan] = useState('');
  const [showPlan, setShowPlan] = useState(false);
  const [activities, setActivities] = useState([]);
  const [showActivities, setShowActivities] = useState(false);
  const [toolCount, setToolCount] = useState(0);
  const [logs, setLogs] = useState([]);
  const [showLogs, setShowLogs] = useState(false);
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [history, setHistory] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  
  const simulationRef = useRef(null);

  // Simulate CDN connection
  useEffect(() => {
    const timer = setTimeout(() => {
      setCdnStatus('online');
      addLog('INFO', 'Server connection established');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const addLog = (level, message) => {
    setLogs(prev => [...prev, { 
      level, 
      message, 
      timestamp: new Date() 
    }]);
  };

  const addActivity = (type, name, args = '', text = '') => {
    setActivities(prev => [...prev, {
      type,
      name,
      args,
      text,
      timestamp: new Date()
    }]);
    if (type === 'tool') {
      setToolCount(prev => prev + 1);
    }
  };

  const updatePipeline = (stage, status) => {
    setPipeline(prev => prev.map(p => 
      p.id === stage ? { ...p, status } : p
    ));
  };

  const resetExecution = () => {
    setPipeline([
      { id: 'planner', status: 'waiting' },
      { id: 'executor', status: 'waiting' },
      { id: 'recovery', status: 'waiting' }
    ]);
    setPlan('');
    setShowPlan(false);
    setActivities([]);
    setShowActivities(false);
    setToolCount(0);
    setLogs([]);
    setShowLogs(true);
    setResult(null);
    setShowResult(false);
  };

  const simulateExecution = async (taskData) => {
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    try {
      // Phase 1: Planner
      setStatusBar({ show: true, status: 'info', message: 'Planner drafting steps…' });
      updatePipeline('planner', 'active');
      addLog('INFO', '[PLANNER] Starting plan generation');
      
      await delay(1500);
      
      const generatedPlan = generateMockPlan(taskData.goal || 'Complete task');
      setPlan(generatedPlan);
      setShowPlan(true);
      updatePipeline('planner', 'done');
      addLog('INFO', '[PLANNER] Plan generated successfully');
      
      await delay(800);
      
      // Phase 2: Executor
      setStatusBar({ show: true, status: 'info', message: 'Executor running…' });
      updatePipeline('executor', 'active');
      setShowActivities(true);
      addLog('INFO', '[EXECUTOR] Starting execution');
      
      // Simulate 8-12 activities
      const numActivities = 8 + Math.floor(Math.random() * 5);
      
      for (let i = 0; i < numActivities; i++) {
        if (!simulationRef.current) break; // Check if stopped
        
        const isThought = Math.random() < 0.3;
        
        if (isThought) {
          const thought = MOCK_THOUGHTS[Math.floor(Math.random() * MOCK_THOUGHTS.length)];
          addActivity('think', '', '', thought);
          addLog('INFO', `[THINK] ${thought}`);
        } else {
          const tool = MOCK_TOOLS[Math.floor(Math.random() * MOCK_TOOLS.length)];
          const args = `selector="${i % 3 === 0 ? '#main-content' : '.btn-primary'}", value="test"`;
          addActivity('tool', tool, args);
          addLog('INFO', `[TOOL] Calling ${tool}(${args})`);
        }
        
        // Random browser log
        if (Math.random() < 0.4) {
          addLog('INFO', `[BROWSER] Page interaction completed`);
        }
        
        await delay(400 + Math.random() * 600);
      }
      
      if (!simulationRef.current) {
        // Stopped by user
        setStatusBar({ show: true, status: 'error', message: 'Stopped by user' });
        addLog('WARNING', '[USER] Execution stopped');
        return;
      }
      
      updatePipeline('executor', 'done');
      
      await delay(500);
      
      // Phase 3: Result (randomly succeed or fail for demo)
      const success = Math.random() > 0.2; // 80% success rate
      
      if (success) {
        setStatusBar({ show: true, status: 'success', message: 'Completed successfully' });
        const mockAnswer = taskData.goal.includes('email') 
          ? 'Email composed and sent successfully to alice@company.com with subject "Hello" and body "Nice to meet you".'
          : taskData.goal.includes('search')
          ? `Search completed. Found 5 results for query. Top results:\n1. Tutorial: Complete React Guide 2024\n2. React Hooks Explained\n3. State Management in React\n4. React Performance Tips\n5. Building Modern Apps with React`
          : taskData.goal.includes('summarize')
          ? 'Top 10 Hacker News stories summarized:\n\n1. New AI breakthrough in language models\n2. Startup raises $50M for developer tools\n3. Discussion: The future of remote work\n4. Tutorial: Building scalable systems\n5. Show HN: My new open-source project\n6. Ask HN: Best practices for API design\n7. Analysis: Tech industry trends 2024\n8. Review: Latest programming languages\n9. Guide: Database optimization techniques\n10. News: Major tech company acquisition'
          : `Task completed successfully. All specified actions were executed and verified. Results extracted and validated.`;
        
        setResult({ status: 'success', answer: mockAnswer });
        addLog('INFO', '[RESULT] Task completed successfully');
        
        // Update history
        setHistory(prev => prev.map(h => 
          h === currentTask ? { ...h, status: 'success' } : h
        ));
      } else {
        setStatusBar({ show: true, status: 'error', message: 'Failed — see logs' });
        updatePipeline('executor', 'fail');
        updatePipeline('recovery', 'fail');
        
        const errorMsg = 'Failed to complete task. Error: Element not found after timeout. The page structure may have changed or the selector is incorrect.';
        setResult({ status: 'error', answer: errorMsg });
        addLog('ERROR', '[EXECUTOR] Task failed: Element not found');
        addLog('ERROR', '[RECOVERY] Retry attempts exhausted');
        
        // Update history
        setHistory(prev => prev.map(h => 
          h === currentTask ? { ...h, status: 'error' } : h
        ));
      }
      
      setShowResult(true);
      
    } catch (error) {
      console.error('Simulation error:', error);
      setStatusBar({ show: true, status: 'error', message: 'Unexpected error occurred' });
      addLog('ERROR', `[ERROR] ${error.message}`);
    } finally {
      setIsRunning(false);
      simulationRef.current = null;
    }
  };

  const handleRun = () => {
    if (!formData.url && !formData.goal) {
      setStatusBar({ 
        show: true, 
        status: 'error', 
        message: 'Add a URL and/or goal.' 
      });
      return;
    }
    
    resetExecution();
    setIsRunning(true);
    simulationRef.current = true;
    
    // Add to history
    const newTask = {
      url: formData.url,
      goal: formData.goal,
      status: 'running',
      timestamp: new Date()
    };
    setHistory(prev => [newTask, ...prev]);
    setCurrentTask(newTask);
    
    setStatusBar({ show: true, status: 'info', message: 'Connecting…' });
    
    // Start simulation
    setTimeout(() => {
      simulateExecution(formData);
    }, 500);
  };

  const handleStop = () => {
    simulationRef.current = null;
    setIsRunning(false);
    setStatusBar({ show: true, status: 'error', message: 'Stopped by user' });
    addLog('WARNING', '[USER] Stream closed (browser may still run in background)');
  };

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDemoClick = (demo) => {
    const demoData = {
      'Gmail Composer': {
        url: 'https://mail.google.com',
        goal: "Compose email to alice@company.com, subject 'Hello', body 'Nice to meet you'"
      },
      'YouTube Search': {
        url: 'https://youtube.com',
        goal: "Search for 'React tutorial 2024' and list top 5 videos"
      },
      'HN Summarizer': {
        url: 'https://news.ycombinator.com',
        goal: 'Open Hacker News and summarize the top 10 stories'
      },
      'Twitter Scraper': {
        url: 'https://twitter.com',
        goal: 'Log in and scrape the first page of trending topics'
      }
    };
    
    const selected = demoData[demo] || { url: '', goal: demo };
    setFormData(prev => ({
      ...prev,
      url: selected.url,
      goal: selected.goal
    }));
  };

  const handleRetry = () => {
    handleRun();
  };

  const handleSelectHistory = (item) => {
    setFormData({
      url: item.url || '',
      goal: item.goal || '',
      credentials: '',
      manualWait: ''
    });
    setCurrentTask(item);
  };

  return (
    <div className="min-h-screen min-h-dvh flex flex-col lg:flex-row">
      <Toaster position="top-right" />
      
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        pipeline={pipeline}
        history={history}
        currentTask={currentTask}
        onSelectHistory={handleSelectHistory}
        cdnStatus={cdnStatus}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <MobileHeader 
          onMenuClick={() => setSidebarOpen(true)}
          cdnStatus={cdnStatus}
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 lg:px-8 py-5 lg:py-7">
          <div className="max-w-5xl mx-auto">
            <MissionPanel
              formData={formData}
              onFormChange={handleFormChange}
              onRun={handleRun}
              onStop={handleStop}
              isRunning={isRunning}
              demos={MOCK_DEMOS}
              onDemoClick={handleDemoClick}
            />
            
            <AnimatePresence>
              {statusBar.show && (
                <StatusBar
                  show={statusBar.show}
                  status={statusBar.status}
                  message={statusBar.message}
                />
              )}
            </AnimatePresence>
            
            <PlannerPanel show={showPlan} plan={plan} />
            
            <ActivityPanel 
              show={showActivities} 
              activities={activities}
              toolCount={toolCount}
            />
            
            <LogsPanel show={showLogs} logs={logs} />
            
            <ResultPanel 
              show={showResult} 
              result={result}
              onRetry={handleRetry}
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
