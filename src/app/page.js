// pages/index.js
'use client'
import { useState, useRef } from 'react';
import Head from 'next/head';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const fileInputRef = useRef(null);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResults(null);
    }
  };

  const analyzeLeaf = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    
    // Simulate API call to ML model (replace with actual endpoint)
    setTimeout(() => {
      const mockResults = {
        leafType: "Tomato Leaf",
        disease: "Early Blight",
        confidence: "92%",
        infectedPercentage: "35%",
        pesticide: "Chlorothalonil",
        amount: "2 tbsp per gallon of water",
        treatmentPlan: "Apply every 7-10 days until symptoms disappear"
      };
      setResults(mockResults);
      setIsAnalyzing(false);
    }, 3000);
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-emerald-50 to-green-100 text-gray-800'}`}>
      {/* Leaf Background */}
      <div className="fixed inset-0 z-0 opacity-20 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMGI0NWYiIHN0cm9rZS13aWR0aD0iMC41IiBzdHJva2Utb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMjUgMTVjLTguMjgzIDAtMTUgNi43MTctMTUgMTVzNi43MTcgMTUgMTUgMTVjOC4yODMgMCAxNS02LjcxNyAxNS0xNXMtNi43MTctMTUtMTUtMTV6Ii8+PHBhdGggZD0iTTY1IDE1Yy04LjI4MyAwLTE1IDYuNzE3LTE1IDE1czYuNzE3IDE1IDE1IDE1YzguMjgzIDAgMTUtNi43MTcgMTUtMTVzLTYuNzE3LTE1LTE1LTE1eiIvPjxwYXRoIGQ9Ik00NSAzMGMtOC4yODMgMC0xNSA2LjcxNy0xNSAxNXM2LjcxNyAxNSAxNSAxNWM4LjI4MyAwIDE1LTYuNzE3IDE1LTE1cy02LjcxNy0xNS0xNS0xNXoiLz48cGF0aCBkPSJNMjUgNjVjLTguMjgzIDAtMTUgNi43MTctMTUgMTVzNi43MTcgMTUgMTUgMTVjOC4yODMgMCAxNS02LjcxNyAxNS0xNXMtNi43MTctMTUtMTUtMTV6Ii8+PHBhdGggZD0iTTY1IDY1Yy04LjI4MyAwLTE1IDYuNzE3LTE1IDE1czYuNzE3IDE1IDE1IDE1YzguMjgzIDAgMTUtNi43MTcgMTUtMTVzLTYuNzE3LTE1LTE1LTE1eiIvPjwvZz48L3N2Zz4=')]"></div>
      </div>

      {/* Large decorative leaves */}
      <div className="fixed -left-20 -top-20 w-72 h-72 opacity-10 dark:opacity-5 z-0">
        <svg viewBox="0 0 24 24" fill="currentColor" className="text-emerald-600 dark:text-emerald-800 w-full h-full">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
      <div className="fixed -right-20 -bottom-20 w-80 h-80 opacity-10 dark:opacity-5 z-0 rotate-45">
        <svg viewBox="0 0 24 24" fill="currentColor" className="text-green-600 dark:text-green-800 w-full h-full">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>

      <Head>
        <title>LeafGuard AI | Plant Disease Detection</title>
        <meta name="description" content="AI-powered plant disease detection and treatment recommendation" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-md flex items-center justify-center transition-all duration-300 hover:scale-110"
        aria-label="Toggle theme"
      >
        {isDarkMode ? (
          <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
          </svg>
        ) : (
          <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
          </svg>
        )}
      </button>

      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="inline-block relative">
            <div className={`absolute -inset-4 rounded-full blur-lg ${isDarkMode ? 'bg-emerald-800/30' : 'bg-emerald-400/20'}`}></div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 relative transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              LeafGuard <span className={isDarkMode ? 'text-green-400' : 'text-green-600'}>AI</span>
            </h1>
          </div>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto mt-4 md:mt-6 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>
            Upload a leaf image to detect diseases, get treatment recommendations, and save your plants
          </p>
        </header>

        {/* Upload Section */}
        <section className="max-w-4xl mx-auto mb-12 md:mb-16">
          <div className={`rounded-2xl shadow-2xl p-6 md:p-8 transition-colors duration-300 ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}`}>
            <div className="text-center mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-semibold mb-2">Leaf Analysis</h2>
              <p className={isDarkMode ? 'text-green-400' : 'text-green-600'}>Upload a clear image of a plant leaf for diagnosis</p>
            </div>
            
            <div className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg ${isDarkMode ? 'border-green-700 bg-emerald-900/30 hover:bg-green-900/30' : 'border-green-300 bg-emerald-50/50 hover:bg-green-50/70'}`}>
              {previewUrl ? (
                <div className="mb-4 md:mb-6 text-center">
                  <div className="relative inline-block transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <img 
                      src={previewUrl} 
                      alt="Leaf preview" 
                      className="h-40 w-40 md:h-48 md:w-48 object-contain rounded-lg shadow-md border-4 border-white dark:border-gray-800"
                    />
                    <div className={`absolute -inset-2 border-2 rounded-lg transform rotate-6 -z-10 ${isDarkMode ? 'border-green-600' : 'border-green-400'}`}></div>
                  </div>
                </div>
              ) : (
                <svg className="w-20 h-20 md:w-24 md:h-24 mb-4 md:mb-6 transform hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              )}
              
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageUpload} 
                className="hidden" 
                ref={fileInputRef}
                id="leaf-upload"
              />
              
              <label 
                htmlFor="leaf-upload" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-full cursor-pointer transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-sm md:text-base"
              >
                {selectedImage ? 'Change Image' : 'Select Leaf Image'}
              </label>
              
              <p className={`text-xs md:text-sm mt-2 md:mt-4 ${isDarkMode ? 'text-green-500' : 'text-green-600'}`}>Supported formats: JPG, PNG, JPEG</p>
            </div>
            
            {selectedImage && !results && (
              <div className="mt-6 md:mt-8 text-center">
                <button 
                  onClick={analyzeLeaf} 
                  disabled={isAnalyzing}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 md:py-3 px-6 md:px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                >
                  {isAnalyzing ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 md:h-5 md:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </span>
                  ) : 'Analyze Leaf'}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Results Section */}
        {results && (
          <section className="max-w-4xl mx-auto mb-12 md:mb-16">
            <div className={`rounded-2xl shadow-2xl overflow-hidden ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}`}>
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                  <h2 className="text-2xl md:text-3xl font-semibold">Analysis Results</h2>
                  <button 
                    onClick={resetAnalysis}
                    className={`font-semibold transition-colors duration-300 flex items-center text-sm md:text-base ${isDarkMode ? 'text-green-400 hover:text-green-300' : 'text-green-600 hover:text-green-800'}`}
                  >
                    Analyze Another Leaf
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="transform rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className={`rounded-xl p-4 md:p-6 border-l-4 border-emerald-500 shadow-md ${isDarkMode ? 'bg-green-900/30' : 'bg-green-50/70'}`}>
                      <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center">
                        Diagnosis
                      </h3>
                      <div className="space-y-3 md:space-y-4">
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Leaf Type</p>
                          <p className="text-base md:text-lg font-medium">{results.leafType}</p>
                        </div>
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Disease Detected</p>
                          <p className="text-base md:text-lg font-medium">{results.disease}</p>
                        </div>
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Confidence Level</p>
                          <p className="text-base md:text-lg font-medium">{results.confidence}</p>
                        </div>
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Infected Area</p>
                          <p className="text-base md:text-lg font-medium">{results.infectedPercentage}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className={`rounded-xl p-4 md:p-6 border-l-4 border-green-500 shadow-md ${isDarkMode ? 'bg-emerald-900/30' : 'bg-emerald-50/70'}`}>
                      <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 flex items-center">
                        Treatment Plan
                      </h3>
                      <div className="space-y-3 md:space-y-4">
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Recommended Pesticide</p>
                          <p className="text-base md:text-lg font-medium">{results.pesticide}</p>
                        </div>
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Application Amount</p>
                          <p className="text-base md:text-lg font-medium">{results.amount}</p>
                        </div>
                        <div>
                          <p className={`text-xs md:text-sm ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Treatment Instructions</p>
                          <p className="text-base md:text-lg font-medium">{results.treatmentPlan}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 md:mt-8 text-center">
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 md:py-3 px-6 md:px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md text-sm md:text-base">
                    Save Full Report
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* How It Works Section */}
        <section className="max-w-4xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6 md:mb-8">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className={`rounded-2xl p-4 md:p-6 text-center shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}`}>
              <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-xl md:text-2xl font-bold text-emerald-700 dark:text-emerald-300">1</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">Upload Image</h3>
              <p className={`text-sm md:text-base ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Take a clear photo of a plant leaf and upload it to our system</p>
            </div>
            
            <div className={`rounded-2xl p-4 md:p-6 text-center shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}`}>
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-xl md:text-2xl font-bold text-green-700 dark:text-green-300">2</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">AI Analysis</h3>
              <p className={`text-sm md:text-base ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Our advanced ML model analyzes the leaf for diseases and defects</p>
            </div>
            
            <div className={`rounded-2xl p-4 md:p-6 text-center shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ${isDarkMode ? 'bg-gray-800/95' : 'bg-white/95'}`}>
              <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                <span className="text-xl md:text-2xl font-bold text-emerald-700 dark:text-emerald-300">3</span>
              </div>
              <h3 className="text-lg md:text-xl font-semibold mb-2">Get Recommendations</h3>
              <p className={`text-sm md:text-base ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>Receive detailed treatment plan with specific pesticide recommendations</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`py-6 md:py-8 ${isDarkMode ? 'bg-gray-800/95' : 'bg-emerald-800/95'} backdrop-blur-sm`}>
        <div className="container mx-auto px-4 text-center text-white">
          <p className="text-sm md:text-base">© {new Date().getFullYear()} LeafGuard AI. All rights reserved.</p>
          <p className="mt-1 md:mt-2 text-emerald-200 text-xs md:text-sm">Helping gardeners and farmers protect their plants with AI technology</p>
        </div>
      </footer>
    </div>
  );
}