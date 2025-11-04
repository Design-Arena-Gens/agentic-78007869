'use client'

import { useState } from 'react'
import axios from 'axios'

interface CodeResponse {
  code: string
  language: string
  explanation: string
}

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [language, setLanguage] = useState('python')
  const [response, setResponse] = useState<CodeResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setLoading(true)
    setError('')
    setResponse(null)

    try {
      const result = await axios.post('/api/generate', {
        prompt,
        language
      })
      setResponse(result.data)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate code')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (response?.code) {
      navigator.clipboard.writeText(response.code)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
            Devine AI Code
          </h1>
          <p className="text-xl text-gray-300">
            AI-powered code generation with Python backend
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="mb-6">
            <label className="block text-white text-sm font-semibold mb-2">
              Programming Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="java">Java</option>
              <option value="typescript">TypeScript</option>
              <option value="cpp">C++</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-white text-sm font-semibold mb-2">
              Describe what you want to code
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Create a function that sorts an array using quicksort algorithm"
              className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-32"
              rows={4}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
          >
            {loading ? 'Generating...' : 'Generate Code'}
          </button>

          {error && (
            <div className="mt-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
              {error}
            </div>
          )}

          {response && (
            <div className="mt-8 space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-2xl font-bold text-white">Generated Code</h2>
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Copy Code
                  </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto border border-gray-700">
                  <code>{response.code}</code>
                </pre>
              </div>

              {response.explanation && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Explanation</h3>
                  <div className="bg-gray-800/50 text-gray-200 p-6 rounded-lg border border-gray-700">
                    {response.explanation}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Powered by AI • Backend: Python FastAPI • Frontend: Next.js</p>
        </div>
      </div>
    </main>
  )
}
