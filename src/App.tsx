import { useEffect, useState } from "react";
import "./App.css";

// Random photo images from picsum.photos
const IMAGE_URLS = [
  "https://picsum.photos/id/1/400/400",
  "https://picsum.photos/id/10/400/400",
  "https://picsum.photos/id/11/400/400",
  "https://picsum.photos/id/12/400/400",
  "https://picsum.photos/id/13/400/400",
  "https://picsum.photos/id/14/400/400",
  "https://picsum.photos/id/15/400/400",
  "https://picsum.photos/id/16/400/400",
  "https://picsum.photos/id/17/400/400",
  "https://picsum.photos/id/18/400/400",
  "https://picsum.photos/id/19/400/400",
  "https://picsum.photos/id/2/400/400",
  "https://picsum.photos/id/20/400/400",
  "https://picsum.photos/id/21/400/400",
  "https://picsum.photos/id/22/400/400",
  "https://picsum.photos/id/23/400/400",
  "https://picsum.photos/id/24/400/400",
  "https://picsum.photos/id/25/400/400",
  "https://picsum.photos/id/26/400/400",
  "https://picsum.photos/id/27/400/400",
  "https://picsum.photos/id/28/400/400",
  "https://picsum.photos/id/29/400/400",
  "https://picsum.photos/id/3/400/400",
  "https://picsum.photos/id/30/400/400",
  "https://picsum.photos/id/31/400/400",
  "https://picsum.photos/id/32/400/400",
  "https://picsum.photos/id/33/400/400",
  "https://picsum.photos/id/34/400/400",
  "https://picsum.photos/id/35/400/400",
  "https://picsum.photos/id/36/400/400",
  "https://picsum.photos/id/37/400/400",
  "https://picsum.photos/id/38/400/400",
];

const themes = ["dark", "neon", "pastel", "sunset", "cyber"];
const shapes = ["rounded", "circle", "hexagon", "glass"];

function shuffle(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function App() {
  const [images, setImages] = useState<string[]>([]);
  const [theme, setTheme] = useState(randomItem(themes));
  const [shape, setShape] = useState(randomItem(shapes));
  const [autoSwitch, setAutoSwitch] = useState(true);
  const [size, setSize] = useState("medium");

  useEffect(() => {
    // Load photo images from picsum.photos
    setImages(shuffle(IMAGE_URLS));
  }, []);

  useEffect(() => {
    if (!autoSwitch) return;
    
    const interval = setInterval(() => {
      setTheme(randomItem(themes));
      setShape(randomItem(shapes));
      setImages((prev) => shuffle(prev));
    }, 5000);

    return () => clearInterval(interval);
  }, [autoSwitch]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
  };

  const handleShapeChange = (newShape: string) => {
    setShape(newShape);
  };

  const handleShuffle = () => {
    setImages((prev) => shuffle(prev));
  };

  return (
    <div className={`container ${theme}`}>
      {/* Control Panel */}
      <div className="control-panel">
        <h1 className="title">Gallery</h1>
        
        <div className="controls">
          {/* Theme Selector */}
          <div className="control-group">
            <label>Theme:</label>
            <div className="button-group">
              {themes.map((t) => (
                <button
                  key={t}
                  className={`btn ${theme === t ? "active" : ""}`}
                  onClick={() => handleThemeChange(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Shape Selector */}
          <div className="control-group">
            <label>Shape:</label>
            <div className="button-group">
              {shapes.map((s) => (
                <button
                  key={s}
                  className={`btn ${shape === s ? "active" : ""}`}
                  onClick={() => handleShapeChange(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="control-group">
            <label>Size:</label>
            <div className="button-group">
              <button
                className={`btn ${size === "small" ? "active" : ""}`}
                onClick={() => setSize("small")}
              >
                Small
              </button>
              <button
                className={`btn ${size === "medium" ? "active" : ""}`}
                onClick={() => setSize("medium")}
              >
                Medium
              </button>
              <button
                className={`btn ${size === "large" ? "active" : ""}`}
                onClick={() => setSize("large")}
              >
                Large
              </button>
              <button
                className={`btn ${size === "xlarge" ? "active" : ""}`}
                onClick={() => setSize("xlarge")}
              >
                XL
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="control-group">
            <button className="btn btn-primary" onClick={handleShuffle}>
              🔀 Shuffle
            </button>
            <button 
              className={`btn btn-secondary ${autoSwitch ? "on" : "off"}`}
              onClick={() => setAutoSwitch(!autoSwitch)}
            >
              {autoSwitch ? "⏸ Auto" : "▶ Auto"}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Images */}
      {images.slice(0, 30).map((url, index) => (
        <img
          key={index}
          src={url}
          className={`floating-image ${shape} ${size}`}
          style={{
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 85}%`,
            animationDelay: `${Math.random() * 3}s`,
            position: "absolute"
          }}
          alt="Gallery"
        />
      ))}
    </div>
  );
}

export default App;