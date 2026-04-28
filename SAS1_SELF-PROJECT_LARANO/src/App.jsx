import { useState, useEffect, useRef } from 'react';
import './App.css';

const slides = [
  {
    id: "intro",
    eyebrow: "Final Project • SAS 1",
    title: "The Ever-Iterating Kurt.",
    subtitle: "My self-construction journey",
    theme: "theme-intro",
    audio: "/kansaete.mp3"
  },
  {
    id: "part1-status",
    eyebrow: "Part 1: Current Self Status",
    title: "Who am I right now?",
    body: "Currently, I am a mess. While I am doing better academically, I am having a hard time navigating through a burnout and a deep-seated anxiety about the not so distant future. I have spent this semester realizing that I am still carrying unhealed wounds. I tried to solve this by 'chasing happiness' through external things, and while that provided temporary relief, the underlying problem still remains. I am haunted by the fact that I know that I'm only working at a fraction of my potential because my mind is not yet clear.", 
    theme: "theme-nature",
    audio: "/countmeout.mp3"
  },
  {
    id: "part1-modules",
    eyebrow: "Part 1: Course Integration",
    title: "Synthesizing the Modules",
    isGrid: true,
    gridItems: [
      { title: "Perspectives of Self", text: "Using the lens of social constructivism, my personality is not a static trait but a fluid that adapts constantly. The demanding, eye-opening environment of UPLB has been a great catalyst for my growth. While I still remain naturally introverted, interacting with this social world has made me more vocal and a more assertive version of myself, one who can confidently stand his ground and voice his own opinions." },
      { title: "Identity Development", text: "My identity development shows the continuous evolution that I went through. Before, I used to simply conform to whatever group I was in, letting them dictate who I was as a person. However, my time in a Science High School and UP taught me how to intentionally select my 'mirrors,' not in an echo chamber sort of way, but in a 'show me your friends, and I'll tell you who you are,' type of way. I now curate a tight circle of friends who share my core values and outlook in general. Our regular discussions allows me to actively absorb the best aspects of their character into my own independent identity." },
      { title: "Body Image", text: "My current physical state is the result of the sacrifices I made for academic survival, and the consequence of how I have navigated unhealed emotional wounds. In seeking temporary relief and 'chasing happiness' to cope with my adversities, I abandoned the foundational habits that kept me healthy and fit. I am now confronting the reality that trying to deal with mental struggles takes a physical toll." },
      { title: "Culture & Ethnicity", text: "My cultural narrative diverges from the traditional Filipino customs of heavy family expectations or 'utang na loob.' Growing up in a non-traditional structure where foundational support was absent forced me into early independence. My current academic drive is entirely self-generated, which is why sometimes it's lacking...a necessary adaptation to building my future, and navigating unhealed emotional complexities, entirely on my own terms." },
      ],
    theme: "theme-modules",
    audio: "/passionfruit.mp3"
  },
{
    id: "part2-impressions",
    eyebrow: "Part 2: Impressions",
    title: "The Levels of Perception",
    isGrid: true,
    gridItems: [
      { 
        title: "The First Impression", 
        text: "To new faces, I often appear quiet, aloof, or timid. In social settings, my analytical nature betrays me and turns into a negative feedback loop of anxiety, making me overthink my nervousness until it projects an uncomfortable and intimidating presence to other people." 
      },
      { 
        title: "The Inner Circle", 
        text: "Those who make it past my initial filter see a completely different person. To my older, closer friends, I am reliable, spontaneous, and the group's 'voice of reason.' I balance playing the pessimistic devil's advocate for our plans with an unserious, and often playful dynamic." 
      },
      { 
        title: "The Core Principles", 
        text: "Newer peers recognize me as an individual firmly anchored in his convictions. Navigating through the challenging environment of this university forced me to solidify my identity, resulting in a person who stays true to his established principles and refuses to compromise them." 
      }
    ],
    theme: "theme-interviews",
    audio: "/loveyourz.mp3"
  },
{
    id: "part3-values",
    eyebrow: "Part 3a: Personal Manifesto",
    title: "Six Core Values",
    isGrid: true,
    gridItems: [
      { 
        title: "1. Authenticity", 
        text: "Showing up exactly as I am, without pretense. It is the foundation for the genuine connections I seek and ensures I never live as a hypocrite." 
      },
      { 
        title: "2. Integrity", 
        text: "Adhering strictly to my core principles regardless of external pressure. It keeps me grounded when faced with the temptation to conform or compromise." 
      },
      { 
        title: "3. Loyalty", 
        text: "Being a steadfast, dependable presence for my carefully curated inner circle. They are the family I chose, and they deserve my unwavering support." 
      },
      { 
        title: "4. Accountability", 
        text: "Taking absolute ownership of my actions and their outcomes. It is the only reliable mechanism to genuinely learn, grow, and iterate." 
      },
      { 
        title: "5. Excellence", 
        text: "Refusing to live on the surface; sucking the marrow out of life. It is the commitment to reaching the absolute maximum potential of who I am meant to be." 
      },
      { 
        title: "6. Self-Reliance", 
        text: "Trusting my own capacity to navigate challenges. Because my foundation was built on my own terms, my future trajectory is mine alone to control." 
      }
    ],
    theme: "theme-v2",
    audio: "/pt1.mp3"
  },
    {
    id: "part3-maxims",
    eyebrow: "Part 3a: Personal Manifesto",
    title: "Principles & Maxims",
    isGrid: true,
    gridItems: [
      { 
        title: "1. The Principle of Integrity", 
        text: "I will never compromise my core principles. \nMaxim: 'Principles over convenience.'" 
      },
      { 
        title: "2. The Principle of Accountability", 
        text: "I will take absolute ownership of my actions. \nMaxim: 'Own the outcome.'" 
      },
      { 
        title: "3. The Principle of Relationality", 
        text: "I will be dependably loyal to my chosen circle. \nMaxim: 'One call away, always.'" 
      },
      { 
        title: "4. The Principle of Authenticity", 
        text: "I will never succumb to hypocrisy. \nMaxim: 'Actions must match words.'" 
      },
      { 
        title: "5. The Principle of Excellence", 
        text: "I will reach the maximum potential of who I am meant to be. \nMaxim: 'Always debugging, always growing.'" 
      }
    ],
    theme: "theme-v2",
    audio: "/pt2.mp3"
  },
{
    id: "part3-worldview",
    eyebrow: "Part 3a: Personal Manifesto",
    title: "The Iterative Worldview",
    isWorldview: true, 
    subtitle: "Focusing on the Present Iteration",
    paragraphs: [
      "Stepping out of the university presents an overwhelming problem of infinite possibilities. Because the distant future is impossible to predict, my worldview is not anchored in a rigid, decades-long master plan. Rather it is rooted in purposeful daily execution.",
      "I believe that meaning is not found at the end of the road, but in how authentically I live today. By focusing entirely on the present moment, refusing to compromise my principles, staying fiercely loyal to my chosen circle, and tackling the immediate challenges in front of me, I ensure that I suck all the marrow out of each day without fail."
    ],
    status: "ITERATING",
    version: "2.0",
    theme: "theme-v2",
    audio: "/pt3.mp3"
  },
{
    id: "health-manifesto",
    eyebrow: "Part 3B: Holistic Health",
    title: "The Health Manifesto",
    isManifesto: true,
    quote: "To live deeply, I must maintain the vessel that carries me.",
    manifestoSections: [
      {
        heading: "Internal: Mental & Emotional Kernel",
        items: [
          "I will practice daily meditation and mindfulness to break negative social feedback loops.",
          "I will maintain a gratitude journal to focus on what is good rather than what is missing.",
          "I will dedicate time to reading books to foster intellectual growth beyond technical code."
        ]
      },
      {
        heading: "External: Hardware Maintenance",
        items: [
          "I will return to the gym and running to rebuild the physical resilience lost to academic survival.",
          "I will treat sleep as a non-negotiable recovery period for my system, not a luxury.",
          "I will prioritize nutritional fuel over temporary convenience to sustain my energy levels."
        ]
      }
    ],
    body: "Health Intention: I refuse to let my 'hardware' fail my 'software.' My health is the foundation that allows me to reach my maximum potential and live life with intensity.",
    theme: "theme-health",
    audio: "/candleflame.mp3"
  },
  {
    id: "outro",
    eyebrow: "Conclusion",
    title: "Keep Iterating.",
    subtitle: "I believe that we only get to truly know ourselves when we take our last breath. Until then, the self is always under construction.",
    theme: "theme-outro",
    audio: "/taolang.mp3"
  }
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Tutorial State
  const [tutStep, setTutStep] = useState(1); 
  
  // Audio States
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false); 

  const slideDuration = 30000;
  const slide = slides[current];
  const isTutorialActive = tutStep > 0;

  // 1. Audio State Manager
  useEffect(() => {
    if (!audioRef.current || !hasStarted) return;
    audioRef.current.muted = isMuted;

    if (isPaused || isTutorialActive) {
      audioRef.current.pause();
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => console.log("Audio play prevented:", error));
      }
    }
  }, [isPaused, isTutorialActive, isMuted, hasStarted]);

  // 2. Audio Switcher
  useEffect(() => {
    if (!audioRef.current || !hasStarted) return;
    audioRef.current.load();
    audioRef.current.volume = 0.3; 

    if (!isPaused && !isTutorialActive) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => console.log("Audio play prevented:", error));
      }
    }
  }, [current, hasStarted, isPaused, isTutorialActive]);

  // Keyboard navigation
  useEffect(() => {
    if (isTutorialActive) return; 

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPaused(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [current, isTutorialActive]);

  // Auto-advance logic
  useEffect(() => {
    if (isPaused || isTutorialActive) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
    }, slideDuration);
    
    return () => clearInterval(timer);
  }, [current, isPaused, isTutorialActive]);

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
      setIsPaused(false);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
      setIsPaused(false); 
    }
  };

return (
    <div className={`desktop-story-container ${slide.theme}`}>
      
      {isTutorialActive && <div className="tutorial-backdrop" />}
      
      {isTutorialActive && (
        <div className="tooltip-container">
          {tutStep === 1 && (
            <div className="tut-tooltip tut-top">
              <h3>⏱ Control the Pace</h3>
              <p>Use the <strong>Pause</strong> button or <strong>Spacebar</strong> to stop the timer and read at your own speed.</p>
              <button onClick={() => setTutStep(2)}>Next</button>
            </div>
          )}

          {tutStep === 2 && (
            <div className="tut-tooltip tut-center">
              <h3>👆 Navigation Zones</h3>
              <p>These dashed areas are your click zones. Click the left side to go back, and the right side to go forward.</p>
              <button onClick={() => {
                setTutStep(0);
                setHasStarted(true); 
                if (audioRef.current) {
                  audioRef.current.volume = 0.3; 
                  audioRef.current.play().catch(e => console.error("Browser blocked audio:", e));
                }
              }}>Start Exploring</button>
            </div>
          )}
        </div>
      )}

      {/* Progress Bar Header */}
      <div className={`progress-container ${tutStep === 1 ? 'tutorial-highlight' : ''}`}>
        {slides.map((_, index) => {
          let statusClass = '';
          if (index < current) statusClass = 'completed';
          if (index === current) statusClass = 'active';

          return (
            <div key={index} className="progress-track">
              <div 
                className={`progress-fill ${statusClass} ${(isPaused || isTutorialActive) ? 'paused' : ''}`} 
                style={{ animationDuration: `${slideDuration}ms` }}
              />
            </div>
          );
        })}
      </div>

      {/* Play/Pause Button */}
      <button 
        className={`pause-button ${tutStep === 1 ? 'tutorial-highlight' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          if (!isTutorialActive) setIsPaused(!isPaused);
        }}
      >
        {isPaused ? '▶ Play' : '⏸ Pause'}
      </button>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={slide.audio} loop />

      {/* Music Toggle Button */}
      <button 
        className={`music-button ${tutStep === 1 ? 'tutorial-highlight' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          setIsMuted(!isMuted); 
        }}
      >
        {isMuted ? '🔇 Unmute' : '🔊 Mute'}
      </button>

      {/* Invisible Click Zones */}
      <div className={`click-zones ${tutStep === 2 ? 'active-tutorial-layer' : ''}`}>
        <div 
          className={`zone prev-zone ${tutStep === 2 ? 'tutorial-highlight show-zone-outline' : ''}`} 
          onClick={() => !isTutorialActive && handlePrev()} 
        />
        <div 
          className={`zone next-zone ${tutStep === 2 ? 'tutorial-highlight show-zone-outline' : ''}`} 
          onClick={() => !isTutorialActive && handleNext()} 
        />
      </div>

      {/* Main Slide Content */}
      <div className="slide-content" key={current}>
        <div className="content-wrapper">
          {slide.eyebrow && <h4 className="eyebrow">{slide.eyebrow}</h4>}
          {slide.title && <h1 className="title">{slide.title}</h1>}
          
          {/* Hide the default subtitle if it's the worldview slide, as it uses a custom styled one */}
          {slide.subtitle && !slide.isWorldview && <p className="subtitle">{slide.subtitle}</p>}
          
          {slide.body && <p className="body-text" style={{ whiteSpace: 'pre-line' }}>{slide.body}</p>}

          {/* 1. GRID LAYOUT */}
          {slide.isGrid && (
            <div className={slide.gridItems.length === 6 ? "info-grid grid-3-col" : "info-grid"}>
              {slide.gridItems.map((item, idx) => (
                <div key={idx} className="grid-card">
                  <h3>{item.title}</h3>
                  <p style={{ whiteSpace: 'pre-line' }}>{item.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* 2. MANIFESTO LAYOUT (The Split View) */}
          {slide.isManifesto && (
            <div className="manifesto-container">
              <p className="manifesto-quote">"{slide.quote}"</p>
              
              <div className="manifesto-split">
                {slide.manifestoSections.map((section, idx) => (
                  <div key={idx} className="manifesto-section">
                    <h4>{section.heading}</h4>
                    <ul className="manifesto-list">
                      {section.items.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. WORLDVIEW LAYOUT (The Final Slide) */}
          {slide.isWorldview && (
            <div className="worldview-container">
              <h3 className="worldview-subtitle">{slide.subtitle}</h3>
              
              {slide.paragraphs.map((text, index) => (
                <p key={index} className="worldview-text">{text}</p>
              ))}
              
              <div className="worldview-footer">
                <span className="status-badge">STATUS: {slide.status}</span>
                <span className="version-badge">VERSION: {slide.version}</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}