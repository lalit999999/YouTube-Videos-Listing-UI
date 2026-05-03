import { useEffect, useRef, useState } from "react";
import { VideoListing } from "./VideoListing";
import "../styles/Channel.css";

export function Channel() {
  const [activeTab, setActiveTab] = useState("videos");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubscribeAnimating, setIsSubscribeAnimating] = useState(false);
  const subscribeAnimationTimer = useRef(null);

  const channelData = {
    name: "Hitesh Choudhary",
    handle: "@HiteshCodeLab",
    subscribers: "1.03M",
    videosCount: "1.7K",
    description:
      "I write code inspiring millions. Learn web development, programming, and more.",
    website: "https://hiteshchoudhary.com",
    bannerImage:
      "https://yt3.googleusercontent.com/kemZJqQd_ZA3UUzyk5SaISkeWdY1zwcDTq0y2NQLBQEl6iHNWcJy3K-EMg2gE9W7bGNuIb9ahqI=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
    profileImage:
      "https://yt3.googleusercontent.com/arHIKjc6JTqF_b4QJKPHhQC_Jr8q0XfI7LEpJ0-VuiI0ZRz9xFNz94TWl4CLOcozLx-iAhV_=s120-c-k-c0x00ffffff-no-rj",
  };

  const tabs = [
    "Home",
    "Videos",
    "Shorts",
    "Live",
    "Podcasts",
    "Playlists",
    "Posts",
  ];

  const handleSubscribeToggle = () => {
    setIsSubscribed((current) => !current);
    setIsSubscribeAnimating(true);

    if (subscribeAnimationTimer.current) {
      window.clearTimeout(subscribeAnimationTimer.current);
    }

    subscribeAnimationTimer.current = window.setTimeout(() => {
      setIsSubscribeAnimating(false);
    }, 320);
  };

  useEffect(() => {
    return () => {
      if (subscribeAnimationTimer.current) {
        window.clearTimeout(subscribeAnimationTimer.current);
      }
    };
  }, []);

  return (
    <div className="channel-page-wrapper">
      {/* Sidebar */}
      <div className="channel-sidebar">
        <div className="sidebar-header">
          <img
            src={channelData.profileImage}
            alt={channelData.name}
            className="sidebar-avatar"
          />
          <div className="sidebar-info">
            <h2>{channelData.name}</h2>
            <p>{channelData.handle}</p>
            <span className="subscriber-badge">
              {channelData.subscribers} subscribers
            </span>
          </div>
        </div>
        <button
          className={`sidebar-subscribe ${isSubscribed ? "is-subscribed" : ""} ${isSubscribeAnimating ? "is-animating" : ""}`}
          onClick={handleSubscribeToggle}
          type="button"
        >
          {isSubscribed ? "Unsubscribe" : "Subscribe"}
        </button>
      </div>

      {/* Main Content */}
      <div className="channel-page">
        {/* Banner */}
        <div className="channel-banner">
          <img
            src={channelData.bannerImage}
            alt="Channel Banner"
            className="banner-image"
          />
        </div>

        {/* Channel Info Section */}
        <div className="channel-header-container">
          <div className="channel-header">
            {/* Profile Avatar */}
            <div className="channel-avatar-container">
              <img
                src={channelData.profileImage}
                alt={channelData.name}
                className="channel-avatar"
              />
            </div>

            {/* Channel Info */}
            <div className="channel-info">
              <div className="channel-name-section">
                <h1 className="channel-name">{channelData.name}</h1>
                <span className="verify-badge" title="Verified">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </span>
              </div>
              <p className="channel-handle">{channelData.handle}</p>
              <p className="channel-stats">
                {channelData.subscribers} subscribers •{" "}
                {channelData.videosCount} videos
              </p>
              <p className="channel-description">{channelData.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="channel-actions">
              <button
                className={`btn-subscribe ${isSubscribed ? "is-subscribed" : ""} ${isSubscribeAnimating ? "is-animating" : ""}`}
                onClick={handleSubscribeToggle}
                type="button"
              >
                {isSubscribed ? "Unsubscribe" : "Subscribe"}
              </button>
              <button className="btn-join">Join</button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="channel-tabs">
          <div className="tabs-container">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`tab ${activeTab === tab.toLowerCase() ? "active" : ""}`}
                onClick={() => setActiveTab(tab.toLowerCase())}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="channel-content">
          {activeTab === "videos" && <VideoListing />}
          {activeTab === "home" && (
            <div className="tab-content">
              <p>Welcome to the channel!</p>
            </div>
          )}
          {activeTab !== "videos" && activeTab !== "home" && (
            <div className="tab-content">
              <p>Content coming soon for {activeTab}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
