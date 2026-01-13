"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getAllowedToSybauPage, getShowPopUp, clearShowPopUp } from "@/lib/utils/localStorage";
import { getWallOfShame, getNewWallOfShameEntries } from "@/lib/actions/wallOfShame";
import { getRandomSybauImage, getRandomSybauAudio } from "@/lib/utils/sybauAssets";
import NavBar from "@/components/NavBar";

interface WallEntry {
  _id: string;
  name: string;
  content: string;
  createdAt: Date;
}

const ITEMS_PER_PAGE = 5;

export default function SybauPage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [entries, setEntries] = useState<WallEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isCheckingNew, setIsCheckingNew] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [popupImage, setPopupImage] = useState<string | null>(null);
  const [popupAudio, setPopupAudio] = useState<string | null>(null);
  const [showImage, setShowImage] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Set page metadata
  useEffect(() => {
    document.title = "SYBAU";
  }, []);

  useEffect(() => {
    const isAllowed = getAllowedToSybauPage();
    const shouldShowPopUp = getShowPopUp();
    
    if (isAllowed !== true) {
      // Redirect if not allowed
      router.push("/non-existent");
    } else {
      setIsChecking(false);
      
      // Show popup if flag is set
      if (shouldShowPopUp === true) {
        const randomImage = getRandomSybauImage();
        const randomAudio = getRandomSybauAudio();
        setPopupImage(randomImage);
        setPopupAudio(randomAudio);
        setShowPopup(true);
        setShowOverlay(true);
        // Clear the popup flag from localStorage after showing
        clearShowPopUp();
        // Trigger spinning entrance animation after a brief delay
        setTimeout(() => {
          setShowImage(true);
        }, 100);
      }
    }
  }, [router]);

  // Fetch data function
  const fetchData = useCallback(async (page: number) => {
    setIsLoading(true);
    const skip = (page - 1) * ITEMS_PER_PAGE;

    try {
      const result = await getWallOfShame(skip, ITEMS_PER_PAGE);
      if (result.success && result.data) {
        setEntries(result.data);
        if (result.totalCount !== undefined) {
          setTotalCount(result.totalCount);
          setTotalPages(Math.ceil(result.totalCount / ITEMS_PER_PAGE));
        }
        setError(null);
      } else {
        setError(result.error || "Failed to fetch entries");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Check for new entries function
  const checkForNewEntries = useCallback(async () => {
    if (entries.length === 0 || isCheckingNew) return;

    setIsCheckingNew(true);
    try {
      // Get the createdAt of the first (newest) entry
      const latestEntryDate = entries[0]?.createdAt;
      if (!latestEntryDate) {
        setIsCheckingNew(false);
        return;
      }

      const result = await getNewWallOfShameEntries(new Date(latestEntryDate));
      if (result.success && result.data && result.data.length > 0) {
        // If on page 1, prepend new entries, otherwise go to page 1
        if (currentPage === 1) {
          setEntries(prev => [...result.data!, ...prev]);
        } else {
          // Go to page 1 to see new entries
          setCurrentPage(1);
          fetchData(1);
        }
      }
    } catch (err) {
      console.error("Error checking for new entries:", err);
    } finally {
      setIsCheckingNew(false);
    }
  }, [entries, currentPage, fetchData]);

  // Fetch data when page changes
  useEffect(() => {
    if (isChecking) return;
    fetchData(currentPage);
  }, [isChecking, currentPage, fetchData]);

  // Handle page navigation
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Play audio when popup shows
  useEffect(() => {
    if (showPopup && popupAudio && audioRef.current) {
      audioRef.current.play().catch(err => {
        console.error("Error playing audio:", err);
      });
    }
  }, [showPopup, popupAudio]);

  // Hide image and overlay after 5 seconds, but keep audio playing
  useEffect(() => {
    if (showImage) {
      const timer = setTimeout(() => {
        setShowImage(false);
        setShowOverlay(false); // Hide overlay so page becomes interactable
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showImage]);

  // Close popup when audio ends
  useEffect(() => {
    if (audioRef.current) {
      const handleEnded = () => {
        setShowPopup(false);
        setShowImage(false);
        setPopupImage(null);
        setPopupAudio(null);
      };
      audioRef.current.addEventListener('ended', handleEnded);
      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('ended', handleEnded);
        }
      };
    }
  }, [popupAudio]);

  // Show loading state while checking
  if (isChecking) {
    return (
      <div className="w-full min-h-screen bg-zinc-50 dark:bg-black">
        <NavBar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-zinc-600 dark:text-zinc-400">Loading...</div>
        </div>
      </div>
    );
  }

  // Page content (only shown if access is allowed)
  return (
    <>
      {/* Sybau Popup Image - only shows for 5 seconds */}
      {showOverlay && showImage && popupImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="relative">
            {/* Spinning image with entrance animation */}
            <div className="flex justify-center">
              <img
                src={popupImage}
                alt="Sybau"
                className="w-64 h-64 md:w-80 md:h-80 object-contain animate-spin-entrance"
              />
            </div>
          </div>
        </div>
      )}

      {/* Audio element - plays in background even after overlay is gone */}
      {showPopup && popupAudio && (
        <audio 
          ref={audioRef} 
          src={popupAudio} 
          autoPlay 
        />
      )}

      <div className="w-full min-h-screen bg-zinc-50 dark:bg-black">
        <NavBar />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 md:px-8 lg:px-12 py-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="relative w-full max-w-md">
              <Image
                src="/wall_of_shame.png"
                alt="Wall of Shame"
                width={500}
                height={300}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>

          {/* Check for new entries button */}
          {!isLoading && entries.length > 0 && (
            <div className="flex justify-center mb-6">
              <button
                onClick={checkForNewEntries}
                disabled={isCheckingNew}
                className="font-bungee text-base md:text-lg px-6 py-3 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
              >
                {isCheckingNew ? "Checking..." : "Check for New Entries"}
              </button>
            </div>
          )}

          {error && (
            <div className="mb-6 px-4 py-3 rounded-lg bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 text-sm md:text-base text-center">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="text-center text-zinc-600 dark:text-zinc-400">
              Loading entries...
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center text-zinc-600 dark:text-zinc-400">
              No entries yet.
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {entries.map((entry) => (
                  <div
                    key={entry._id}
                    className="p-6 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bungee text-lg md:text-xl text-black dark:text-zinc-50">
                        {entry.name}
                      </h3>
                      <span className="text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap ml-4">
                        {new Date(entry.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 text-base md:text-lg leading-relaxed">
                      {entry.content}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1 || isLoading}
                    className="font-bungee text-sm md:text-base px-4 py-2 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    Previous
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                      // Show first page, last page, current page, and pages around current
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 1 && page <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => goToPage(page)}
                            disabled={isLoading}
                            className={`font-bungee text-sm md:text-base w-10 h-10 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed ${
                              currentPage === page
                                ? "bg-[#3B82F6] text-white"
                                : "bg-zinc-200 dark:bg-zinc-800 text-black dark:text-zinc-50 hover:bg-zinc-300 dark:hover:bg-zinc-700"
                            }`}
                          >
                            {page}
                          </button>
                        );
                      } else if (
                        page === currentPage - 2 ||
                        page === currentPage + 2
                      ) {
                        return (
                          <span
                            key={page}
                            className="text-zinc-500 dark:text-zinc-400"
                          >
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages || isLoading}
                    className="font-bungee text-sm md:text-base px-4 py-2 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    Next
                  </button>
                </div>
              )}

              {/* Page info */}
              {totalCount > 0 && (
                <div className="text-center text-sm text-zinc-600 dark:text-zinc-400 mt-4">
                  Page {currentPage} of {totalPages} ({totalCount} total entries)
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
    </>
  );
}

