import {
  FastForward,
  Fullscreen,
  Pause,
  PictureInPicture,
  Play,
  Settings,
  Tv,
  Volume2,
  VolumeX,
  RotateCcw,
  Repeat,
  Maximize2,
  HelpCircle,
  ChevronUp,
} from "lucide-react";
import React, { useEffect, useRef, useState, useCallback } from "react";
import CommentSection from "./CommentSection";

const VideoPlayer = ({ videoLink }) => {
  const videoTag = useRef(null);
  const container = useRef(null);
  const progressBar = useRef(null);
  const volumeBar = useRef(null);
  const controlsRef = useRef(null);
  const hideControlsTimeout = useRef(null);

  // State management
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  const disableRightClick = (e) => {
    e.preventDefault();
  };

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  const playAndPause = useCallback(() => {
    const player = videoTag.current;
    if (!player) return;

    if (player.paused) {
      player.play();
      setIsPlaying(true);
    } else {
      player.pause();
      setIsPlaying(false);
    }
  }, []);

  const updateTime = (player) => {
    setCurrentTime(player.currentTime);
    setProgress((player.currentTime / player.duration) * 100);
  };

  const seek = (value) => {
    const player = videoTag.current;
    if (!player) return;
    player.currentTime = Math.max(
      0,
      Math.min(player.duration, player.currentTime + value)
    );
  };

  const setVolumeLevel = (newVolume) => {
    const player = videoTag.current;
    if (!player) return;

    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
    player.volume = clampedVolume;
    setIsMuted(clampedVolume === 0);
  };

  const toggleMute = () => {
    const player = videoTag.current;
    if (!player) return;

    if (isMuted) {
      player.volume = volume;
      setIsMuted(false);
    } else {
      player.volume = 0;
      setIsMuted(true);
    }
  };

  const changePlaybackRate = (rate) => {
    const player = videoTag.current;
    if (!player) return;

    setPlaybackRate(rate);
    player.playbackRate = rate;
    setShowSettings(false);
  };

  const toggleFullScreen = useCallback(() => {
    const videoPLayerContainer = container.current;
    if (!videoPLayerContainer) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
      setIsFullscreen(false);
    } else {
      videoPLayerContainer.requestFullscreen();
      setIsFullscreen(true);
    }
  }, []);

  const toggleTheaterMode = () => {
    setIsTheaterMode(!isTheaterMode);
  };

  const toggleLoop = () => {
    const player = videoTag.current;
    if (!player) return;

    setIsLooping(!isLooping);
    player.loop = !isLooping;
  };

  const updateProgressBar = (e) => {
    const player = videoTag.current;
    const progressBarContainer = progressBar.current;
    if (!player || !progressBarContainer) return;

    const rect = progressBarContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const updatedTime = (clickX / rect.width) * duration;

    player.currentTime = updatedTime;
  };

  const updateVolumeBar = (e) => {
    const volumeBarContainer = volumeBar.current;
    if (!volumeBarContainer) return;

    const rect = volumeBarContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newVolume = clickX / rect.width;

    setVolumeLevel(newVolume);
  };

  const hideControls = useCallback(() => {
    if (hideControlsTimeout.current) {
      clearTimeout(hideControlsTimeout.current);
    }

    hideControlsTimeout.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  }, [isPlaying]);

  const showControlsTemporarily = () => {
    setShowControls(true);
    hideControls();
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const activeElement = document.activeElement;
      // If the focused element is an input, textarea, or contentEditable, skip handling shortcuts
      if (
        activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.isContentEditable
      ) {
        return;
      }
      // Prevent default if we're handling the key
      const handleKey = () => {
        switch (e.key.toLowerCase()) {
          case " ":
            e.preventDefault();
            playAndPause();
            break;
          case "f":
            e.preventDefault();
            toggleFullScreen();
            break;
          case "m":
            e.preventDefault();
            toggleMute();
            break;
          case "arrowleft":
            e.preventDefault();
            seek(-10);
            break;
          case "arrowright":
            e.preventDefault();
            seek(10);
            break;
          case "arrowup":
            e.preventDefault();
            setVolumeLevel(volume + 0.1);
            break;
          case "arrowdown":
            e.preventDefault();
            setVolumeLevel(volume - 0.1);
            break;
          case "t":
            e.preventDefault();
            toggleTheaterMode();
            break;
          case "l":
            e.preventDefault();
            toggleLoop();
            break;
          case "?":
            e.preventDefault();
            setShowKeyboardHelp(!showKeyboardHelp);
            break;
          case "escape":
            if (showKeyboardHelp) {
              setShowKeyboardHelp(false);
            }
            break;
          default:
            // Number keys for jumping to percentages
            if (e.key >= "1" && e.key <= "9") {
              e.preventDefault();
              const player = videoTag.current;
              if (player && duration) {
                const percentage = parseInt(e.key) / 10;
                player.currentTime = duration * percentage;
              }
            }
            break;
        }
      };

      handleKey();
      showControlsTemporarily();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playAndPause, toggleFullScreen, volume, duration, showKeyboardHelp]);

  // Video event listeners
  useEffect(() => {
    const player = videoTag.current;
    if (!player) return;

    const handleLoadedMetadata = () => {
      setDuration(player.duration);
    };

    const handleTimeUpdate = () => {
      updateTime(player);
    };

    const handleWaiting = () => {
      setIsBuffering(true);
    };

    const handleCanPlay = () => {
      setIsBuffering(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    player.addEventListener("loadedmetadata", handleLoadedMetadata);
    player.addEventListener("timeupdate", handleTimeUpdate);
    player.addEventListener("waiting", handleWaiting);
    player.addEventListener("canplay", handleCanPlay);
    player.addEventListener("ended", handleEnded);

    return () => {
      player.removeEventListener("loadedmetadata", handleLoadedMetadata);
      player.removeEventListener("timeupdate", handleTimeUpdate);
      player.removeEventListener("waiting", handleWaiting);
      player.removeEventListener("canplay", handleCanPlay);
      player.removeEventListener("ended", handleEnded);
    };
  }, []);

  // Auto-hide controls
  useEffect(() => {
    hideControls();
    return () => {
      if (hideControlsTimeout.current) {
        clearTimeout(hideControlsTimeout.current);
      }
    };
  }, [hideControls]);

  const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  return (
    <div className="flex gap-5 flex-col">
      <div className="mt-16 ml-2 relative">
        <div
          ref={container}
          className={`relative bg-black rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ${
            isTheaterMode ? "w-full max-w-7xl" : "w-[1080px] max-w-full"
          }`}
          onMouseMove={showControlsTemporarily}
          onMouseLeave={() => isPlaying && setShowControls(false)}
        >
          {/* Video Element */}
          <video
            ref={videoTag}
            src={videoLink}
            onContextMenu={disableRightClick}
            className="w-full h-auto"
            onClick={playAndPause}
          />

          {/* Buffering Indicator */}
          {isBuffering && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Controls Overlay */}
          <div
            ref={controlsRef}
            className={`absolute inset-0 transition-opacity duration-300 ${
              showControls ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/60 to-transparent">
              <div className="flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                  <Tv className="w-5 h-5" />
                  <h1 className="font-medium">E-Learning Video</h1>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowKeyboardHelp(!showKeyboardHelp)}
                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                    title="Keyboard shortcuts (?)"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  {/* <button
                    onClick={toggleTheaterMode}
                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                    title={`${
                      isTheaterMode ? "Exit" : "Enter"
                    } theater mode (T)`}
                  >
                    <Maximize2
                      className={`w-4 h-4 ${
                        isTheaterMode ? "text-blue-400" : ""
                      }`}
                    />
                  </button> */}
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              {/* Progress Bar */}
              <div className="mb-4">
                <div
                  onClick={updateProgressBar}
                  ref={progressBar}
                  className="h-2 bg-white/30 rounded-full cursor-pointer hover:h-3 transition-all duration-200 group"
                >
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full relative transition-all duration-200"
                    style={{ width: progress + "%" }}
                  >
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"></div>
                  </div>
                </div>
              </div>

              {/* Main Controls */}
              <div className="flex justify-between items-center text-white">
                {/* Left Controls */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => seek(-10)}
                    className="p-3 rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110"
                    title="Skip back 10s (←)"
                  >
                    <FastForward className="w-5 h-5 rotate-180" />
                  </button>

                  <button
                    onClick={playAndPause}
                    className="p-4 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-200 hover:scale-110"
                    title={`${isPlaying ? "Pause" : "Play"} (Space)`}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-1" />
                    )}
                  </button>

                  <button
                    onClick={() => seek(10)}
                    className="p-3 rounded-full hover:bg-white/20 transition-all duration-200 hover:scale-110"
                    title="Skip forward 10s (→)"
                  >
                    <FastForward className="w-5 h-5" />
                  </button>

                  {/* Volume Controls */}
                  <div className="flex items-center gap-2 group">
                    <button
                      onClick={toggleMute}
                      className="p-2 rounded-full hover:bg-white/20 transition-colors"
                      title={`${isMuted ? "Unmute" : "Mute"} (M)`}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>

                    <div className="w-0 group-hover:w-20 overflow-hidden transition-all duration-300">
                      <div
                        onClick={updateVolumeBar}
                        ref={volumeBar}
                        className="h-1 bg-white/30 rounded-full cursor-pointer hover:h-2 transition-all"
                      >
                        <div
                          className="bg-white h-full rounded-full"
                          style={{ width: (isMuted ? 0 : volume * 100) + "%" }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={toggleLoop}
                    className={`p-2 rounded-full hover:bg-white/20 transition-colors ${
                      isLooping ? "text-blue-400" : ""
                    }`}
                    title={`${isLooping ? "Disable" : "Enable"} loop (L)`}
                  >
                    <Repeat className="w-4 h-4" />
                  </button>
                </div>

                {/* Time Display */}
                <div className="text-sm font-mono">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>

                {/* Right Controls */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <button
                      onClick={() => setShowSettings(!showSettings)}
                      className={`p-2 rounded-full hover:bg-white/20 transition-colors ${
                        showSettings ? "bg-white/20" : ""
                      }`}
                      title="Settings"
                    >
                      <Settings className="w-5 h-5" />
                    </button>

                    {/* Settings Menu */}
                    {showSettings && (
                      <div className="absolute bottom-full right-0 mb-2 bg-black/90 backdrop-blur rounded-lg p-3 min-w-40">
                        <div className="text-sm text-gray-300 mb-2">
                          Playback Speed
                        </div>
                        <div className="space-y-1">
                          {playbackRates.map((rate) => (
                            <button
                              key={rate}
                              onClick={() => changePlaybackRate(rate)}
                              className={`block w-full text-left px-3 py-1 rounded text-sm hover:bg-white/20 transition-colors ${
                                playbackRate === rate ? "text-blue-400" : ""
                              }`}
                            >
                              {rate}x {rate === 1 ? "(Normal)" : ""}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                    title="Picture in Picture"
                    onClick={() => {
                      if (
                        videoTag.current &&
                        document.pictureInPictureEnabled
                      ) {
                        videoTag.current.requestPictureInPicture();
                      }
                    }}
                  >
                    <PictureInPicture className="w-5 h-5" />
                  </button>

                  <button
                    onClick={toggleFullScreen}
                    className="p-2 rounded-full hover:bg-white/20 transition-colors"
                    title={`${isFullscreen ? "Exit" : "Enter"} fullscreen (F)`}
                  >
                    <Fullscreen className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard Help Overlay */}
          {showKeyboardHelp && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur flex items-center justify-center z-50">
              <div className="bg-gray-900 rounded-xl p-6 max-w-md w-full mx-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-white text-lg font-semibold">
                    Keyboard Shortcuts
                  </h3>
                  <button
                    onClick={() => setShowKeyboardHelp(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-gray-300">
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">Space</kbd>{" "}
                      Play/Pause
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">F</kbd>{" "}
                      Fullscreen
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">M</kbd>{" "}
                      Mute/Unmute
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">T</kbd>{" "}
                      Theater Mode
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">L</kbd>{" "}
                      Loop
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">←</kbd>{" "}
                      Skip Back 10s
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">→</kbd>{" "}
                      Skip Forward 10s
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">↑/↓</kbd>{" "}
                      Volume
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">1-9</kbd>{" "}
                      Jump to %
                    </div>
                    <div>
                      <kbd className="bg-gray-700 px-2 py-1 rounded">?</kbd>{" "}
                      Help
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="ml-2 ">
        <CommentSection />
      </div>
    </div>
  );
};

export default VideoPlayer;
