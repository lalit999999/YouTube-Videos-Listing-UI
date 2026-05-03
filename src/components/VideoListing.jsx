import { useState, useEffect } from "react";
import "../styles/VideoListing.css";

export function VideoListing() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/youtube/videos",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch videos");
        }

        const data = await response.json();

        if (data.success && data.data && Array.isArray(data.data.data)) {
          const processedVideos = data.data.data.map((video) => ({
            _id: video.items?.id || Math.random().toString(),
            title: video.items?.snippet?.title || "Untitled",
            thumbnail:
              video.items?.snippet?.thumbnails?.high?.url ||
              video.items?.snippet?.thumbnails?.medium?.url ||
              "https://via.placeholder.com/320x180?text=No+Image",
            channelName:
              video.items?.snippet?.channelTitle || "Unknown Channel",
            views: video.items?.statistics?.viewCount || 0,
            uploadedAt: video.items?.snippet?.publishedAt || null,
            duration: video.items?.contentDetails?.duration || null,
            description: video.items?.snippet?.description || "",
            channelAvatar:
              "https://yt3.googleusercontent.com/arHIKjc6JTqF_b4QJKPHhQC_Jr8q0XfI7LEpJ0-VuiI0ZRz9xFNz94TWl4CLOcozLx-iAhV_=s120-c-k-c0x00ffffff-no-rj",
          }));
          setVideos(processedVideos);
          setError(null);
        } else {
          throw new Error("Invalid data format");
        }
      } catch (err) {
        setError(err.message);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) {
    return (
      <div className="video-listing">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="video-listing">
        <div className="error-container">
          <p className="error-message">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="retry-button"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="video-listing">
      <div className="listing-header">
        <h1>YouTube Videos</h1>
        <p className="video-count">Showing {videos.length} videos</p>
      </div>

      {videos.length === 0 ? (
        <div className="no-videos">
          <p>No videos found</p>
        </div>
      ) : (
        <div className="videos-grid">
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}

function VideoCard({ video }) {
  const [imageError, setImageError] = useState(false);

  const getChannelName = () => {
    return video.channel?.name || video.channelName || "Unknown Channel";
  };

  const getChannelHandle = () => {
    return video.channel?.handle || video.channelHandle || "@channel";
  };

  const getChannelInitial = () => {
    return getChannelName().charAt(0).toUpperCase();
  };

  const getChannelBadge = () => {
    return video.channel?.isVerified || true;
  };

  const getViewCount = () => {
    const views = video.views || 0;
    if (views >= 1000000) {
      return (views / 1000000).toFixed(1) + "M";
    } else if (views >= 1000) {
      return (views / 1000).toFixed(1) + "K";
    }
    return views.toString();
  };

  const getUploadedDate = () => {
    if (!video.uploadedAt) return "Recently";
    const date = new Date(video.uploadedAt);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const parseDuration = (isoDuration) => {
    if (!isoDuration) return null;
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return null;

    const hours = parseInt(match[1] || 0, 10);
    const minutes = parseInt(match[2] || 0, 10);
    const seconds = parseInt(match[3] || 0, 10);

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="video-card">
      <div className="video-thumbnail">
        <img
          src={
            video.thumbnail ||
            "https://via.placeholder.com/320x180?text=No+Image"
          }
          alt={video.title}
          className="thumbnail-img"
        />
        {video.duration && (
          <div className="video-duration">{parseDuration(video.duration)}</div>
        )}
      </div>

      <div className="video-info">
        <div className="video-channel-avatar">
          {!imageError && (
            <img
              src={video.channel?.avatar || video.channelAvatar}
              alt={getChannelName()}
              className="video-avatar-img"
              onError={() => setImageError(true)}
            />
          )}
          {imageError && (
            <div className="video-avatar-img avatar-placeholder">
              {getChannelInitial()}
            </div>
          )}
        </div>

        <div className="video-details">
          <h3 className="video-title" title={video.title}>
            {video.title}
          </h3>

          <div className="channel-row">
            <div className="channel-name-row">
              <span className="video-channel-name">{getChannelName()}</span>
              {getChannelBadge() && (
                <span className="video-channel-verified">✓</span>
              )}
            </div>

            <div className="video-meta">
              <span className="views">{getViewCount()} views</span>
              <span className="separator">•</span>
              <span className="upload-date">{getUploadedDate()}</span>
            </div>
          </div>
        </div>

        <div className="video-menu">
          <button className="menu-button" title="More options">
            ⋮
          </button>
        </div>
      </div>
    </div>
  );
}
