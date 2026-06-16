import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAllUserUrls } from '../api/user.api'
import { deleteShortUrl } from '../api/shortUrl.api'
import { queryClient } from '../main'

const UserUrl = () => {
  const { data: urls, isLoading, isError, error } = useQuery({
    queryKey: ['userUrls'],
    queryFn: getAllUserUrls,
    refetchInterval: 30000, // Refetch every 30 seconds to update click counts
    staleTime: 0, // Consider data stale immediately so it refetches when invalidated
  })
  
  const [copiedId, setCopiedId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    
    // Reset the copied state after 2 seconds
    setTimeout(() => {
      setCopiedId(null)
    }, 2000)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this short URL?")) {
      setDeletingId(id)
      try {
        await deleteShortUrl(id)
        queryClient.invalidateQueries({ queryKey: ['userUrls'] })
      } catch (err) {
        alert(err.message || "Failed to delete Short URL")
      } finally {
        setDeletingId(null)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-transparent border-t-red-400 border-r-red-400 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="bg-red-500/10 border border-red-500/25 text-red-400 p-4 rounded-2xl my-4 text-sm">
        Error loading your URLs: {error.message}
      </div>
    )
  }

  if (!urls.urls || urls.urls.length === 0) {
    return (
      <div className="text-center text-gray-400 py-12 px-6 bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[2rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-[-50px] right-[-50px] w-24 h-24 bg-red-500/10 rounded-full blur-xl pointer-events-none"></div>
        <svg className="w-12 h-12 mx-auto text-gray-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
        <p className="text-base font-semibold text-white">No links shortened yet</p>
        <p className="text-sm text-gray-500 mt-1">Shorten your first URL to see live stats and tracking here.</p>
      </div>
    )
  }

  return (
    <div className="bg-black/40 backdrop-blur-xl border border-red-950/80 rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative w-full">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-red-950/40">
          <thead className="bg-black/60">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-red-400/80 uppercase tracking-wider">
                Destination URL
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-red-400/80 uppercase tracking-wider">
                Short URL
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-red-400/80 uppercase tracking-wider">
                Clicks
              </th>
              <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-red-400/80 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-red-950/20 bg-transparent">
            {[...urls.urls].reverse().map((url) => (
              <tr key={url._id} className="hover:bg-red-950/5 transition-colors duration-150">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-300 truncate max-w-[200px] md:max-w-xs font-medium" title={url.full_url}>
                    {url.full_url}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <a 
                      href={`http://localhost:3000/${url.short_url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-red-500 hover:text-red-400 font-semibold hover:underline transition-colors duration-150"
                    >
                      {`localhost:3000/${url.short_url}`}
                    </a>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm">
                    <span className="px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-950/40 text-red-400 border border-red-900/60 shadow-[0_0_8px_rgba(239,68,68,0.15)]">
                      {url.clicks} {url.clicks === 1 ? 'click' : 'clicks'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <div className="flex items-center justify-end space-x-2">
                    <button
                      onClick={() => handleCopy(`http://localhost:3000/${url.short_url}`, url._id)}
                      className={`inline-flex items-center px-4 py-2 border rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-md ${
                        copiedId === url._id
                          ? 'bg-red-600/20 text-red-400 border-red-500/50 hover:bg-red-600/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                          : 'bg-black/40 hover:bg-red-950/30 text-white border-red-950/80 hover:border-red-500/30'
                      }`}
                    >
                      {copiedId === url._id ? (
                        <>
                          <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5 mr-1 text-red-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                          </svg>
                          Copy Link
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(url._id)}
                      disabled={deletingId === url._id}
                      className={`inline-flex items-center px-4 py-2 border rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-md ${
                        deletingId === url._id
                          ? 'bg-red-900/40 text-red-400 border-red-500/30 cursor-not-allowed'
                          : 'bg-black/40 hover:bg-red-950/40 text-red-500 border-red-950/80 hover:border-red-500/50 hover:shadow-[0_0_10px_rgba(239,68,68,0.2)]'
                      }`}
                      title="Delete Short URL"
                    >
                      {deletingId === url._id ? (
                        <>
                          <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-transparent border-t-red-400 border-r-red-400 mr-1"></div>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserUrl