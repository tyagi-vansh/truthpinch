import {
  ExternalLink,
  Play,
  Radio,
  Youtube,
} from "lucide-react";

import "./YouTubeSidebar.css";

const youtubeVideos = [
  {
    id: "video-1",
    title: "आज की 10 बड़ी खबरें",
    category: "TRUTH PINCH NEWS",
    views: "12K views",
    time: "2 घंटे पहले",
    thumbnail:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80",
    url: "https://www.youtube.com/",
  },
  {
    id: "video-2",
    title: "गाजियाबाद ग्राउंड रिपोर्ट",
    category: "GROUND REPORT",
    views: "8.4K views",
    time: "5 घंटे पहले",
    thumbnail:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=900&q=80",
    url: "https://www.youtube.com/",
  },
  {
    id: "video-3",
    title: "दिल्ली NCR की बड़ी खबर",
    category: "NCR NEWS",
    views: "6.8K views",
    time: "7 घंटे पहले",
    thumbnail:
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=900&q=80",
    url: "https://www.youtube.com/",
  },
  {
    id: "video-4",
    title: "खास इंटरव्यू और एक्सक्लूसिव बातचीत",
    category: "EXCLUSIVE",
    views: "5.1K views",
    time: "कल",
    thumbnail:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80",
    url: "https://www.youtube.com/",
  },
];

function YouTubeSidebar() {
  return (
    <aside className="youtube-sidebar">

      {/* ==========================================
          LIVE VIDEO
      =========================================== */}

      <section className="youtube-live-card">

        <div className="youtube-section-heading">

          <div className="youtube-heading-title">
            <span className="live-dot" />

            <div>
              <span className="youtube-kicker">
                TRUTH PINCH
              </span>

              <h2>
                LIVE
              </h2>
            </div>
          </div>

          <Radio
            size={18}
            className="live-icon"
          />

        </div>

        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noreferrer"
          className="youtube-live-player"
        >

          <div className="live-placeholder">
            <span>
              TRUTH PINCH
            </span>

            <strong>
              LIVE
            </strong>
          </div>

          <div className="live-play-button">
            <Play
              size={18}
              fill="currentColor"
            />
          </div>

          <div className="live-overlay">
            <span>
              LIVE NOW
            </span>
          </div>

        </a>

        <div className="youtube-live-footer">

          <div>
            <strong>
              Truth Pinch Live
            </strong>

            <span>
              लाइव न्यूज़ और ब्रेकिंग अपडेट
            </span>
          </div>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="watch-live"
          >
            Watch
          </a>

        </div>

      </section>


      {/* ==========================================
          LATEST VIDEOS
      =========================================== */}

      <section className="youtube-videos-card">

        <div className="youtube-section-heading">

          <div className="youtube-heading-title">
            <Youtube
              size={19}
              className="youtube-logo-icon"
            />

            <div>
              <span className="youtube-kicker">
                WATCH
              </span>

              <h2>
                Latest Videos
              </h2>
            </div>
          </div>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="youtube-view-all"
          >
            View all
            <ExternalLink size={13} />
          </a>

        </div>


        <div className="youtube-video-list">

          {youtubeVideos.map((video) => (

            <a
              href={video.url}
              target="_blank"
              rel="noreferrer"
              className="youtube-video-item"
              key={video.id}
            >

              <div className="youtube-thumbnail">

                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                />

                <span className="thumbnail-play">
                  <Play
                    size={13}
                    fill="currentColor"
                  />
                </span>

                <span className="video-duration">
                  08:42
                </span>

              </div>


              <div className="youtube-video-info">

                <span className="youtube-video-category">
                  {video.category}
                </span>

                <h3>
                  {video.title}
                </h3>

                <div className="youtube-video-meta">
                  <span>
                    {video.views}
                  </span>

                  <span>
                    •
                  </span>

                  <span>
                    {video.time}
                  </span>
                </div>

              </div>

            </a>

          ))}

        </div>

      </section>


      {/* ==========================================
          CHANNEL
      =========================================== */}

      <section className="youtube-channel-card">

        <div className="channel-icon">
          <Youtube size={22} />
        </div>

        <div className="channel-content">

          <span>
            TRUTH PINCH
          </span>

          <h3>
            हमारे YouTube चैनल से जुड़ें
          </h3>

          <p>
            लाइव न्यूज़, ग्राउंड रिपोर्ट और
            एक्सक्लूसिव वीडियो सीधे YouTube पर।
          </p>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            className="subscribe-button"
          >
            <Youtube size={15} />
            Subscribe
          </a>

        </div>

      </section>

    </aside>
  );
}

export default YouTubeSidebar;