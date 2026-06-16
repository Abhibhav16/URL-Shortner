import React, { useState } from 'react'
import { createShortUrl } from '../api/shortUrl.api'
import { useSelector } from 'react-redux'
import { QueryClient } from '@tanstack/react-query'
import { queryClient } from '../main'

const UrlForm = () => {
  
  const [url, setUrl] = useState("https://www.google.com")
  const [shortUrl, setShortUrl] = useState()
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState(null)
  const [customSlug, setCustomSlug] = useState("")
  const {isAuthenticated} = useSelector((state) => state.auth)

  const handleSubmit = async () => {
    try{
      const shortUrl = await createShortUrl(url,customSlug)
      setShortUrl(shortUrl)
      queryClient.invalidateQueries({queryKey: ['userUrls']})
      setError(null)
    }catch(err){
      setError(err.message)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    
    // Reset the copied state after 2 seconds
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="bg-black/40 backdrop-blur-xl border border-red-950/80 rounded-[2rem] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden text-left w-full hover:border-red-900/40 transition-all duration-300">
      <div className="absolute top-[-50px] left-[-50px] w-28 h-28 bg-red-600/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="space-y-6">
        <div>
          <label htmlFor="url" className="block text-red-400/80 text-xs font-semibold mb-2 uppercase tracking-wide">
            Enter your destination URL
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onInput={(event)=>setUrl(event.target.value)}
            placeholder="https://example.com"
            required
            className="w-full bg-black/60 border border-red-950/80 text-white placeholder-neutral-600 rounded-2xl py-3.5 px-4 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/30 transition-all duration-200 text-base"
          />
        </div>

        {isAuthenticated && (
          <div>
            <label htmlFor="customSlug" className="block text-red-400/80 text-xs font-semibold mb-2 uppercase tracking-wide">
              Custom Alias (optional)
            </label>
            <input
              type="text"
              id="customSlug"
              value={customSlug}
              onChange={(event) => setCustomSlug(event.target.value)}
              placeholder="e.g. my-promo"
              className="w-full bg-black/60 border border-red-950/80 text-white placeholder-neutral-600 rounded-2xl py-3.5 px-4 focus:outline-none focus:border-red-500/70 focus:ring-1 focus:ring-red-500/30 transition-all duration-200 text-base"
            />
          </div>
        )}

        <button
          onClick={handleSubmit}
          type="submit"
          className="w-full bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] cursor-pointer flex justify-center items-center border border-red-500/20"
        >
          Shorten URL
        </button>

        {error && (
          <div className="p-4 bg-red-950/40 text-red-400 border border-red-900/40 rounded-2xl text-sm">
            {error}
          </div>
        )}

        {shortUrl && (
          <div className="mt-6 pt-6 border-t border-red-950/60">
            <h2 className="text-sm font-semibold mb-3 text-red-400/80 uppercase tracking-wide">Your shortened URL:</h2>
            <div className="flex items-stretch bg-black/50 border border-red-950/80 rounded-2xl p-1.5 focus-within:border-red-500/60 transition-all duration-300">
              <input
                type="text"
                readOnly
                value={shortUrl}
                className="flex-1 bg-transparent text-white px-4 py-3 focus:outline-none text-base border-none"
              />
              <button
                onClick={handleCopy}
                className={`px-6 rounded-xl font-bold transition-all duration-200 cursor-pointer shadow-md ${
                  copied 
                    ? 'bg-red-700 text-white shadow-[0_0_10px_rgba(185,28,28,0.4)]' 
                    : 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_10px_rgba(220,38,38,0.3)]'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default UrlForm