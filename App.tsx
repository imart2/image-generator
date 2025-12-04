import React, { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Note: In a real app we'd use a library, but here we can mock or use a simple random string if package not available. I will implement a simple helper.
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { ImageDisplay } from './components/ImageDisplay';
import { HistoryList } from './components/HistoryList';
import { generateImageFromPrompt } from './services/geminiService';
import { AspectRatio, GeneratedImage, GenerationState } from './types';

// Simple ID generator
const generateId = () => Math.random().toString(36).substring(2, 9);

const App: React.FC = () => {
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    currentImage: null,
  });

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lumina_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('lumina_history', JSON.stringify(history));
  }, [history]);

  const handleGenerate = useCallback(async (prompt: string, aspectRatio: AspectRatio) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const base64Data = await generateImageFromPrompt(prompt, aspectRatio);
      
      const newImage: GeneratedImage = {
        id: generateId(),
        prompt,
        base64: base64Data,
        timestamp: Date.now(),
        aspectRatio,
      };

      setState({
        isLoading: false,
        error: null,
        currentImage: newImage,
      });

      setHistory(prev => [newImage, ...prev]);

    } catch (err: any) {
        let errorMessage = "An unexpected error occurred.";
        if (err instanceof Error) {
            errorMessage = err.message;
        }
        // Handle Gemini API specific errors gracefully
        if (errorMessage.includes("400")) {
            errorMessage = "Invalid prompt or request parameters. Please try a different description.";
        } else if (errorMessage.includes("429")) {
            errorMessage = "Too many requests. Please wait a moment before trying again.";
        }

      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const handleSelectHistory = useCallback((image: GeneratedImage) => {
    setState(prev => ({ ...prev, currentImage: image, error: null }));
    // Scroll to top on mobile to see result
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearHistory = useCallback(() => {
      if (confirm("Are you sure you want to clear your history?")) {
          setHistory([]);
          setState(prev => ({ ...prev, currentImage: null }));
      }
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto h-[calc(100vh-64px)]">
            <div className="flex-1 flex flex-col items-center p-4 lg:p-8">
                
                {/* Image Display */}
                <div className="w-full max-w-4xl flex-1 flex flex-col justify-center min-h-[300px]">
                    <ImageDisplay 
                        image={state.currentImage} 
                        isLoading={state.isLoading} 
                        error={state.error} 
                    />
                </div>

                {/* Controls - Sticky at bottom on mobile, inline on desktop */}
                <div className="w-full mt-auto sticky bottom-0 z-10 pb-4 lg:pb-0">
                    <Controls 
                        onGenerate={handleGenerate} 
                        isGenerating={state.isLoading} 
                    />
                </div>
            </div>
            
            {/* Footer / Credits */}
            <div className="text-center p-4 text-xs text-slate-600 border-t border-slate-800/50 lg:hidden">
                LuminaGen &copy; {new Date().getFullYear()}
            </div>
        </div>

        {/* Sidebar History (Right side on Desktop, hidden or bottom on mobile - here handled by component responsively) */}
        <HistoryList 
            history={history} 
            onSelect={handleSelectHistory} 
            onClear={handleClearHistory}
            selectedId={state.currentImage?.id}
        />

      </main>
    </div>
  );
};

export default App;