import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  ImagePlus,
  Instagram,
  Mail,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  ALL_SERVICE_NAMES,
  DEFAULT_PORTRAIT_URL,
  DESIGNER_PROFILE,
  INITIAL_WORKS,
  PRICING_GROUPS,
  REMINDER_PARAGRAPHS,
  SKILLS,
  SOFTWARE_TOOLS,
  WORK_CATEGORIES,
  type PortfolioWork,
  type WorkCategory,
} from './data/portfolio';
import { FloatingNav } from './components/FloatingNav';
import { Lightbox } from './components/Lightbox';
import {
  MagneticButton,
  MagneticFrame,
  MagneticLinkButton,
} from './components/Magnetic';
import { SoftwareLogo } from './components/SoftwareLogos';

const PORTRAIT_STORAGE_KEY = 'jhaizel_portfolio_portrait_v1';
const PORTRAIT_FRAMING_KEY = 'jhaizel_portfolio_portrait_framing_v2';
const CUSTOM_WORKS_STORAGE_KEY = 'jhaizel_portfolio_custom_works_v2';
const WORK_IMAGES_MAP_KEY = 'jhaizel_portfolio_work_images_v1';

interface PortraitFraming {
  zoom: number;
  x: number;
  shiftY: number;
}

const DEFAULT_CUSTOM_FRAMING: PortraitFraming = { zoom: 1.0, x: 80, shiftY: 12 };
const DEFAULT_STUDIO_FRAMING: PortraitFraming = { zoom: 1.0, x: 50, shiftY: 8 };

type CurrencyMode = 'both' | 'php' | 'usd';

function formatPhp(amount: number): string {
  return `${amount.toLocaleString('en-PH')} PHP`;
}

function formatUsd(amount: number): string {
  return `${amount.toLocaleString('en-US')} USD`;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>('both');

  // Portrait upload state (allows Jhaizel to drop in her exact photo immediately)
  const [portraitUrl, setPortraitUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(PORTRAIT_STORAGE_KEY) || DEFAULT_PORTRAIT_URL;
    } catch {
      return DEFAULT_PORTRAIT_URL;
    }
  });
  const [isCustomPortrait, setIsCustomPortrait] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(PORTRAIT_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [portraitDragActive, setPortraitDragActive] = useState(false);
  const [portraitAdjustOpen, setPortraitAdjustOpen] = useState(false);
  const [portraitFraming, setPortraitFraming] = useState<PortraitFraming>(() => {
    try {
      const saved = localStorage.getItem(PORTRAIT_FRAMING_KEY);
      if (saved) return JSON.parse(saved) as PortraitFraming;
      return localStorage.getItem(PORTRAIT_STORAGE_KEY)
        ? DEFAULT_CUSTOM_FRAMING
        : DEFAULT_STUDIO_FRAMING;
    } catch {
      return DEFAULT_STUDIO_FRAMING;
    }
  });
  const portraitInputRef = useRef<HTMLInputElement>(null);

  // Per-work uploaded image overrides (persisted in localStorage)
  const [workImages, setWorkImages] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(WORK_IMAGES_MAP_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const singleWorkInputRef = useRef<HTMLInputElement>(null);
  const targetWorkIdRef = useRef<string | null>(null);
  const [dragOverWorkId, setDragOverWorkId] = useState<string | null>(null);

  // Extra custom works added via bulk uploader
  const [customWorks, setCustomWorks] = useState<PortfolioWork[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_WORKS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as PortfolioWork[]) : [];
    } catch {
      return [];
    }
  });
  const workInputRef = useRef<HTMLInputElement>(null);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [heroLightboxOpen, setHeroLightboxOpen] = useState(false);
  const [heroZoomBurst, setHeroZoomBurst] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // Image load fallbacks
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Contact & inquiry state
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryService, setInquiryService] = useState(ALL_SERVICE_NAMES[0]);
  const [inquiryCurrency, setInquiryCurrency] = useState<'PHP' | 'USD'>('PHP');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const allWorks = useMemo(() => {
    const mergedInitial = INITIAL_WORKS.map((work) => ({
      ...work,
      imageUrl: workImages[work.id] || work.imageUrl,
    }));
    return [...customWorks, ...mergedInitial];
  }, [customWorks, workImages]);

  const filteredWorks = useMemo(() => {
    if (activeCategory === 'All') return allWorks;
    return allWorks.filter((work) => work.category === activeCategory);
  }, [activeCategory, allWorks]);

  const selectedWorkIndex = useMemo(
    () => filteredWorks.findIndex((item) => item.id === selectedWorkId),
    [filteredWorks, selectedWorkId]
  );
  const selectedWork =
    selectedWorkIndex >= 0 ? filteredWorks[selectedWorkIndex] : null;

  // Track active navigation section on scroll
  useEffect(() => {
    const sectionIds = ['home', 'about', 'works', 'pricing', 'connect'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showTempNotice = (message: string) => {
    setUploadNotice(message);
    window.setTimeout(() => {
      setUploadNotice((current) => (current === message ? null : current));
    }, 3500);
  };

  const updatePortraitFraming = (patch: Partial<PortraitFraming>) => {
    setPortraitFraming((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PORTRAIT_FRAMING_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const applyPortraitFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      showTempNotice('Please choose an image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setPortraitUrl(result);
      setIsCustomPortrait(true);
      setFailedImages((prev) => ({ ...prev, hero: false }));
      // Auto-frame wide landscape portraits toward the subject on the right, shifted down below the navbar
      const probe = new Image();
      probe.onload = () => {
        const isWide = probe.naturalWidth / Math.max(1, probe.naturalHeight) > 1.25;
        const framing: PortraitFraming = isWide
          ? { zoom: 1.0, x: 80, shiftY: 12 }
          : { zoom: 1.0, x: 50, shiftY: 8 };
        setPortraitFraming(framing);
        try {
          localStorage.setItem(PORTRAIT_FRAMING_KEY, JSON.stringify(framing));
        } catch {
          // ignore storage errors
        }
      };
      probe.src = result;
      try {
        localStorage.setItem(PORTRAIT_STORAGE_KEY, result);
        showTempNotice('Your portrait has been placed on the homepage.');
      } catch {
        showTempNotice('Portrait loaded for this session.');
      }
    };
    reader.readAsDataURL(file);
  };

  const resetPortrait = () => {
    setPortraitUrl(DEFAULT_PORTRAIT_URL);
    setIsCustomPortrait(false);
    setPortraitFraming(DEFAULT_STUDIO_FRAMING);
    setPortraitAdjustOpen(false);
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
      localStorage.removeItem(PORTRAIT_FRAMING_KEY);
    } catch {
      // ignore storage errors
    }
    showTempNotice('Restored default studio portrait.');
  };

  const attachImageToWork = (workId: string, file: File) => {
    if (!file.type.startsWith('image/')) {
      showTempNotice('Please choose an image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      setWorkImages((prev) => {
        const next = { ...prev, [workId]: result };
        try {
          localStorage.setItem(WORK_IMAGES_MAP_KEY, JSON.stringify(next));
          showTempNotice('Artwork attached and saved.');
        } catch {
          showTempNotice('Artwork loaded for this session.');
        }
        return next;
      });
      setFailedImages((prev) => ({ ...prev, [workId]: false }));
    };
    reader.readAsDataURL(file);
  };

  const triggerAttachForWork = (workId: string) => {
    targetWorkIdRef.current = workId;
    singleWorkInputRef.current?.click();
  };

  const handleSingleWorkFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const workId = targetWorkIdRef.current;
    if (file && workId) {
      attachImageToWork(workId, file);
    }
    e.target.value = '';
  };

  const handleWorkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    files.forEach((file, idx) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        if (!result) return;
        const cleanTitle =
          file.name
            .replace(/\.[^.]+$/, '')
            .replace(/[-_]+/g, ' ')
            .trim() || `Design Artwork ${idx + 1}`;
        const newWork: PortfolioWork = {
          id: `custom-${Date.now()}-${idx}`,
          title: cleanTitle,
          category:
            activeCategory === 'All' ? 'Posters & Flyers' : activeCategory,
          year: '2026',
          summary: 'Uploaded directly to your portfolio gallery.',
          deliverable: 'Custom Uploaded Artwork',
          imageUrl: result,
          palette: {
            bg: 'linear-gradient(145deg, #f8f6f7 0%, #ede3e5 100%)',
            accent: '#7A101E',
            text: '#111113',
            subtext: '#45454B',
          },
          aspectClass: 'aspect-[4/3]',
          spanClass: 'md:col-span-4',
          isCustomUpload: true,
        };
        setCustomWorks((prev) => {
          const next = [newWork, ...prev];
          try {
            localStorage.setItem(
              CUSTOM_WORKS_STORAGE_KEY,
              JSON.stringify(next)
            );
          } catch {
            // ignore quota errors
          }
          return next;
        });
        showTempNotice(`Added "${cleanTitle}" to Recent Works.`);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const removeCustomWork = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCustomWorks((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(CUSTOM_WORKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    if (selectedWorkId === id) setSelectedWorkId(null);
  };

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => {
        setCopiedField((cur) => (cur === key ? null : cur));
      }, 2200);
    } catch {
      showTempNotice(`Copy manually: ${value}`);
    }
  };

  const handleServiceInquiry = (serviceName: string) => {
    setInquiryService(serviceName);
    setInquirySubmitted(false);
    const el = document.getElementById('connect');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    const subject = encodeURIComponent(
      `Design Inquiry: ${inquiryService} — ${inquiryName}`
    );
    const body = encodeURIComponent(
      `Hi Jhai,\n\nI would love to work with you on: ${inquiryService}\nPreferred currency: ${inquiryCurrency}\n\nName: ${inquiryName}\nEmail: ${inquiryEmail}\n\nProject Details:\n${inquiryMessage}\n`
    );
    window.location.href = `mailto:${DESIGNER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleHeroImageClick = () => {
    setHeroZoomBurst(true);
    window.setTimeout(() => {
      setHeroLightboxOpen(true);
      window.setTimeout(() => setHeroZoomBurst(false), 240);
    }, 110);
  };

  const heroWorkObject: PortfolioWork = {
    id: 'hero-portrait',
    title: DESIGNER_PROFILE.fullName,
    category: 'Posters & Flyers',
    year: '2026',
    summary:
      'Philippines-based graphic designer creating typography, brand identities, promotional layouts, and covers.',
    deliverable: 'Designer Portrait',
    imageUrl: portraitUrl,
    palette: {
      bg: 'linear-gradient(155deg, #f8f6f7 0%, #f1e6e8 48%, #d8c2c6 100%)',
      accent: '#7A101E',
      text: '#111113',
      subtext: '#45454B',
    },
    aspectClass: 'aspect-[3/4]',
    spanClass: '',
  };

  return (
    <div className="min-h-screen ambient-canvas text-[#111113]">
      <FloatingNav activeSection={activeSection} />

      {/* Hidden input used by per-card artwork attach */}
      <input
        ref={singleWorkInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleSingleWorkFileChange}
      />

      {/* Subtle transient upload toast */}
      {uploadNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-nav rounded-full px-5 py-2.5 text-xs font-medium text-[#111113] shadow-lg"
        >
          {uploadNotice}
        </div>
      )}

      <main>
        {/* ================= HOME: HALF-SCREEN GRADIENT HERO ================= */}
        <section
          id="home"
          className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-20 lg:pt-0"
        >
          <div className="grid lg:grid-cols-2 flex-1 items-stretch w-full">
            {/* Left half: Editorial typography & full name */}
            <div className="relative z-10 flex flex-col justify-center px-6 sm:px-10 lg:pl-16 xl:pl-24 lg:pr-12 pt-8 pb-10 lg:py-28">
              <div className="max-w-xl space-y-6 lg:space-y-8">
                <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#7A101E]">
                  Philippines-Based Graphic Designer
                </p>

                <div className="space-y-4">
                  <h1 className="font-display text-[clamp(2.85rem,6vw,5.25rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#111113] text-balance">
                    Jhaizel Jacela
                  </h1>
                  <p className="text-base sm:text-lg leading-[1.7] text-[#45454B] max-w-[48ch]">
                    Turning simple ideas into meaningful, eye-catching visuals —
                    from expressive typography and brand identities to
                    promotional layouts and covers.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticLinkButton href="#works" variant="primary" size="lg">
                    View Recent Works
                    <ArrowDownRight className="w-4 h-4" />
                  </MagneticLinkButton>
                  <MagneticLinkButton
                    href="#connect"
                    variant="secondary"
                    size="lg"
                  >
                    Let’s Connect
                  </MagneticLinkButton>
                </div>
              </div>
            </div>

            {/* Right half: Half-screen full-bleed gradient portrait frame */}
            <div
              className={`relative min-h-[68vh] lg:min-h-[100svh] w-full overflow-hidden transition-colors ${
                portraitDragActive ? 'ring-2 ring-inset ring-[#7A101E]' : ''
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setPortraitDragActive(true);
              }}
              onDragLeave={() => setPortraitDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setPortraitDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) applyPortraitFile(file);
              }}
            >
              {/* Soft radiant backlight behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: isCustomPortrait
                    ? 'linear-gradient(155deg, #f8f6f7 0%, #f1e6e8 48%, #d8c2c6 100%)'
                    : 'radial-gradient(ellipse 75% 70% at 58% 42%, rgba(122,16,30,0.16) 0%, rgba(163,29,46,0.06) 45%, rgba(255,255,255,0) 76%)',
                }}
              />

              {/* Subtle glowing halo directly behind portrait silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[8%] top-[12%] w-[78%] h-[78%] rounded-full opacity-55"
                style={{
                  background:
                    'radial-gradient(circle, rgba(122,16,30,0.22) 0%, rgba(255,255,255,0.6) 46%, transparent 72%)',
                  filter: 'blur(42px)',
                }}
              />

              <button
                type="button"
                onClick={handleHeroImageClick}
                aria-label="Zoom portrait of Jhaizel Jacela"
                className={`group absolute inset-0 z-10 w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A101E] transition-transform duration-300 ease-out overflow-hidden ${
                  heroZoomBurst ? 'click-zoom-active' : 'hover:scale-[1.015]'
                }`}
              >
                {failedImages.hero ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F7F2F3] via-white to-[#EFE4E6] text-center p-8">
                    <span className="font-display text-3xl text-[#111113]">
                      {DESIGNER_PROFILE.fullName}
                    </span>
                    <span className="mt-2 text-xs text-[#45454B]">
                      Graphic Designer
                    </span>
                  </div>
                ) : (
                  <img
                    src={portraitUrl}
                    alt={`${DESIGNER_PROFILE.fullName}, Graphic Designer`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, hero: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 ease-out"
                    style={{
                      objectPosition: `${portraitFraming.x}% top`,
                      transformOrigin: `${portraitFraming.x}% top`,
                      transform: `translate3d(0, ${portraitFraming.shiftY}%, 0) scale(${portraitFraming.zoom})`,
                    }}
                  />
                )}
              </button>

              {/* Seamless gradient fade blending portrait edge into white canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 hero-portrait-fade"
              />

              {/* Discreet portrait framing & upload controls */}
              <div className="absolute bottom-6 right-6 left-6 lg:left-auto z-20 flex flex-col items-end gap-2.5">
                {portraitAdjustOpen && (
                  <div className="glass-nav rounded-2xl p-4 w-64 space-y-3 text-xs text-[#111113]">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Adjust Photo Fit</span>
                      <button
                        type="button"
                        onClick={() =>
                          updatePortraitFraming(
                            isCustomPortrait
                              ? DEFAULT_CUSTOM_FRAMING
                              : DEFAULT_STUDIO_FRAMING
                          )
                        }
                        className="text-[#7A101E] hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[#45454B]">
                        <span>Size</span>
                        <span className="tabular-nums">
                          {portraitFraming.zoom.toFixed(2)}×
                        </span>
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={2.4}
                        step={0.05}
                        value={portraitFraming.zoom}
                        onChange={(e) =>
                          updatePortraitFraming({
                            zoom: parseFloat(e.target.value),
                          })
                        }
                        className="w-full accent-[#7A101E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[#45454B]">
                        <span>Left / Right</span>
                        <span className="tabular-nums">
                          {portraitFraming.x}%
                        </span>
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={portraitFraming.x}
                        onChange={(e) =>
                          updatePortraitFraming({
                            x: parseInt(e.target.value, 10),
                          })
                        }
                        className="w-full accent-[#7A101E]"
                      />
                    </label>
                    <label className="block space-y-1">
                      <span className="flex justify-between text-[#45454B]">
                        <span>Up / Down</span>
                        <span className="tabular-nums">
                          {portraitFraming.shiftY > 0 ? `+${portraitFraming.shiftY}` : portraitFraming.shiftY}%
                        </span>
                      </span>
                      <input
                        type="range"
                        min={-20}
                        max={40}
                        step={1}
                        value={portraitFraming.shiftY}
                        onChange={(e) =>
                          updatePortraitFraming({
                            shiftY: parseInt(e.target.value, 10),
                          })
                        }
                        className="w-full accent-[#7A101E]"
                      />
                    </label>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <input
                    ref={portraitInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) applyPortraitFile(file);
                      e.target.value = '';
                    }}
                  />
                  <MagneticButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPortraitAdjustOpen((prev) => !prev)}
                    aria-label="Adjust portrait size and position"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#7A101E]" />
                    <span>Adjust Fit</span>
                  </MagneticButton>
                  <MagneticButton
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => portraitInputRef.current?.click()}
                    aria-label="Upload your own portrait photo"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#7A101E]" />
                    <span>
                      {isCustomPortrait ? 'Change Photo' : 'Place Your Photo'}
                    </span>
                  </MagneticButton>
                  {isCustomPortrait && (
                    <MagneticButton
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={resetPortrait}
                      aria-label="Restore default portrait"
                      className="!px-3"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width quiet glass summary bar below the split */}
          <div className="relative z-20 border-t border-black/[0.06] bg-white/65 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs sm:text-sm text-[#45454B]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-medium text-[#111113]">
                  6+ Years Creative Journey
                </span>
                <span aria-hidden="true" className="text-[#7A101E]">
                  ·
                </span>
                <span>Typography</span>
                <span aria-hidden="true" className="text-[#7A101E]">
                  ·
                </span>
                <span>Brand Identity</span>
                <span aria-hidden="true" className="text-[#7A101E]">
                  ·
                </span>
                <span>Promotional Layouts</span>
                <span aria-hidden="true" className="text-[#7A101E]">
                  ·
                </span>
                <span>Covers</span>
              </div>
              <span className="text-xs text-[#45454B]">
                Also known as{' '}
                <strong className="font-semibold text-[#111113]">Jhai</strong>
              </span>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ME ================= */}
        <section id="about" className="relative py-24 md:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Section Heading Column */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#7A101E]">
                    About Me
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111113] leading-[1.12] text-balance">
                    Get to Know Your Designer
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#45454B]">
                  Philippines-based graphic designer, proud mom of two toddlers,
                  and lifelong believer in creativity without a finish line.
                </p>

                {/* Quiet portrait thumbnail inside About */}
                <MagneticFrame
                  onClick={handleHeroImageClick}
                  ariaLabel="View portrait larger"
                  className="max-w-[260px] hidden lg:block"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#F7F2F3] via-white to-[#EFE4E6]">
                    <img
                      src={portraitUrl}
                      alt={DESIGNER_PROFILE.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      style={{
                        objectPosition: `${portraitFraming.x}% top`,
                      }}
                    />
                  </div>
                </MagneticFrame>
              </div>

              {/* Story Column */}
              <div className="lg:col-span-8 space-y-10">
                <div className="glass-surface rounded-3xl p-7 sm:p-10 lg:p-12 space-y-5">
                  {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`${
                        idx === 0
                          ? 'font-display text-xl sm:text-2xl text-[#111113] font-medium leading-snug'
                          : 'text-[15px] sm:text-base leading-[1.8] text-[#35353A]'
                      } max-w-[68ch]`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* A Little Reminder block */}
                  <div className="mt-8 pt-8 border-t border-black/[0.08] space-y-4">
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#7A101E]">
                      A Little Reminder
                    </p>
                    <div className="rounded-2xl bg-gradient-to-br from-[#7A101E]/[0.04] via-white/75 to-white/40 border border-[#7A101E]/12 p-6 sm:p-7 space-y-4">
                      {REMINDER_PARAGRAPHS.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-[15px] leading-[1.78] text-[#2A2A2E] max-w-[64ch]"
                        >
                          {paragraph}
                        </p>
                      ))}
                      <div className="pt-2">
                        <p className="text-sm text-[#45454B]">
                          With creativity and passion,
                        </p>
                        <p className="font-display text-lg font-semibold text-[#111113] mt-0.5">
                          Jhai | Graphic Designer
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills & Expertise */}
                <div className="space-y-6 pt-2">
                  <div className="flex items-end justify-between gap-4 border-b border-black/[0.07] pb-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111113]">
                      Skills &amp; Expertise
                    </h3>
                    <span className="text-xs text-[#45454B] hidden sm:inline">
                      Core Design Disciplines
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                    {SKILLS.map((skill, idx) => (
                      <div
                        key={skill.name}
                        className="glass-card-subtle rounded-2xl p-6 space-y-2 transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <span className="text-xs font-medium text-[#7A101E] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <h4 className="font-display text-xl font-semibold text-[#111113]">
                          {skill.name}
                        </h4>
                        <p className="text-sm leading-relaxed text-[#45454B]">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Apps & Softwares with exact brand logos */}
                <div className="space-y-6 pt-2">
                  <div className="flex items-end justify-between gap-4 border-b border-black/[0.07] pb-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#111113]">
                      Apps &amp; Softwares
                    </h3>
                    <span className="text-xs text-[#45454B] hidden sm:inline">
                      Daily Creative Toolkit
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SOFTWARE_TOOLS.map((tool) => (
                      <MagneticFrame
                        key={tool.id}
                        strength={0.05}
                        innerClassName="!bg-white/65"
                      >
                        <div className="flex items-center gap-4 p-5">
                          <div className="shrink-0 rounded-2xl p-1 bg-white shadow-[0_8px_20px_-8px_rgba(17,17,19,0.18)]">
                            <SoftwareLogo id={tool.id} className="w-12 h-12" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-base font-semibold text-[#111113] truncate">
                              {tool.name}
                            </h4>
                            <p className="text-xs text-[#45454B] mt-0.5 leading-snug">
                              {tool.role}
                            </p>
                          </div>
                        </div>
                      </MagneticFrame>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle editorial marquee ribbon divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-black/[0.06] bg-white/55 backdrop-blur-md py-4"
        >
          <div className="marquee-track text-xs tracking-[0.2em] text-[#45454B]/75">
            {Array.from({ length: 2 }).map((_, dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                <span>TYPOGRAPHY</span>
                <span className="text-[#7A101E]">·</span>
                <span>BRAND IDENTITY</span>
                <span className="text-[#7A101E]">·</span>
                <span>PROMOTIONAL LAYOUTS</span>
                <span className="text-[#7A101E]">·</span>
                <span>INVITATION CARDS</span>
                <span className="text-[#7A101E]">·</span>
                <span>BUSY BOOKS &amp; BROCHURES</span>
                <span className="text-[#7A101E]">·</span>
                <span>VISUAL STORYTELLING</span>
                <span className="text-[#7A101E]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RECENT WORKS ================= */}
        <section id="works" className="relative py-24 md:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#7A101E]">
                  Recent Works
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#111113] leading-[1.1] text-balance">
                  Selected Visual Archive
                </h2>
                <p className="text-sm sm:text-base text-[#45454B] leading-relaxed">
                  Browse all {allWorks.length} featured pieces across posters,
                  invitations, busy books, and typography. Drop an image onto
                  any card or use Upload to display the original file right in
                  your browser.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <input
                  ref={workInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleWorkUpload}
                />
                <MagneticButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => workInputRef.current?.click()}
                >
                  <ImagePlus className="w-4 h-4 text-[#7A101E]" />
                  <span>Add Artwork</span>
                </MagneticButton>
              </div>
            </div>

            {/* Interactive category filter controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full glass-card-subtle w-fit max-w-full">
              {WORK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] ${
                      isActive
                        ? 'bg-[#7A101E] text-white shadow-[0_6px_18px_-6px_rgba(122,16,30,0.48)]'
                        : 'text-[#45454B] hover:text-[#111113] hover:bg-black/[0.04]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Bento Grid of Magnetic Click-to-Zoom Works */}
            {filteredWorks.length === 0 ? (
              <div className="glass-surface rounded-3xl p-12 text-center space-y-3">
                <p className="font-display text-xl text-[#111113]">
                  No works in this category yet.
                </p>
                <p className="text-sm text-[#45454B]">
                  Choose another filter or add your artwork above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
                {filteredWorks.map((work) => {
                  const hasImage =
                    Boolean(work.imageUrl) && !failedImages[work.id];
                  const isDragOver = dragOverWorkId === work.id;
                  return (
                    <div
                      key={work.id}
                      className={`${work.spanClass} flex flex-col`}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverWorkId(work.id);
                      }}
                      onDragLeave={() => setDragOverWorkId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverWorkId(null);
                        const file = e.dataTransfer.files?.[0];
                        if (file) attachImageToWork(work.id, file);
                      }}
                    >
                      <MagneticFrame
                        ariaLabel={`Open ${work.title}`}
                        onClick={() => setSelectedWorkId(work.id)}
                        className="flex flex-col h-full"
                        innerClassName={`flex flex-col h-full ${
                          isDragOver ? 'ring-2 ring-[#7A101E]' : ''
                        }`}
                      >
                        <div className="relative w-full h-[320px] sm:h-[340px] lg:h-[360px] overflow-hidden">
                          {hasImage ? (
                            <img
                              src={work.imageUrl}
                              alt={work.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [work.id]: true,
                                }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                            />
                          ) : (
                            <div
                              className="w-full h-full p-7 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                              style={{ background: work.palette.bg }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="text-[11px] font-medium tracking-[0.12em] uppercase"
                                  style={{ color: work.palette.subtext }}
                                >
                                  {work.deliverable}
                                </span>
                                <span
                                  className="text-[11px] tabular-nums"
                                  style={{ color: work.palette.subtext }}
                                >
                                  {work.year}
                                </span>
                              </div>

                              <div className="space-y-3 my-auto py-4">
                                <h4
                                  className="font-display text-2xl sm:text-[1.65rem] font-semibold leading-tight text-balance"
                                  style={{ color: work.palette.text }}
                                >
                                  {work.title}
                                </h4>
                                <p
                                  className="text-xs leading-relaxed line-clamp-3 max-w-[36ch]"
                                  style={{ color: work.palette.subtext }}
                                >
                                  {work.summary}
                                </p>
                              </div>

                              <div className="flex items-center justify-between pt-2">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    triggerAttachForWork(work.id);
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-medium text-[#111113] shadow-sm hover:bg-[#7A101E] hover:text-white transition-colors cursor-pointer"
                                >
                                  <Upload className="w-3 h-3" />
                                  <span>Attach File</span>
                                </button>
                              </div>
                            </div>
                          )}

                          {work.isCustomUpload && (
                            <button
                              type="button"
                              onClick={(e) => removeCustomWork(work.id, e)}
                              aria-label={`Remove ${work.title}`}
                              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/85 backdrop-blur-md text-[#111113] hover:bg-[#7A101E] hover:text-white transition-colors shadow-sm cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        <div className="p-5 sm:p-6 flex items-end justify-between gap-4 bg-white/60">
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2 text-xs text-[#45454B]">
                              <span>{work.category}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{work.year}</span>
                            </div>
                            <h3 className="font-display text-xl font-semibold text-[#111113] truncate">
                              {work.title}
                            </h3>
                          </div>
                          <span
                            aria-hidden="true"
                            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 text-[#111113] group-hover:bg-[#7A101E] group-hover:border-[#7A101E] group-hover:text-white transition-all duration-200"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </MagneticFrame>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ================= PRICING ================= */}
        <section id="pricing" className="relative py-24 md:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#7A101E]">
                  Pricing
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#111113] leading-[1.1] text-balance">
                  Transparent Design Rates
                </h2>
                <p className="text-sm sm:text-base text-[#45454B] leading-relaxed">
                  Clear starting rates for both local and international clients.
                  Select any service to send a quick inquiry.
                </p>
              </div>

              {/* Currency Segmented Control */}
              <div
                role="group"
                aria-label="Currency display"
                className="flex items-center gap-1 p-1 rounded-full glass-card-subtle w-fit shrink-0"
              >
                {(
                  [
                    { id: 'both', label: 'PHP & USD' },
                    { id: 'php', label: 'PHP' },
                    { id: 'usd', label: 'USD' },
                  ] as const
                ).map((option) => {
                  const active = currencyMode === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCurrencyMode(option.id)}
                      className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] ${
                        active
                          ? 'bg-[#7A101E] text-white shadow-[0_6px_16px_-6px_rgba(122,16,30,0.45)]'
                          : 'text-[#45454B] hover:text-[#111113]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pricing Categories Grid */}
            <div className="space-y-8">
              {PRICING_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="glass-surface rounded-3xl p-6 sm:p-9 lg:p-10"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-6 border-b border-black/[0.08]">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#111113]">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#45454B] max-w-md">
                      {group.subtitle}
                    </p>
                  </div>

                  <ul className="divide-y divide-black/[0.06]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6"
                      >
                        <span className="text-[15px] sm:text-base font-medium text-[#111113]">
                          {item.name}
                        </span>

                        <div className="flex items-center justify-between sm:justify-end gap-5 sm:gap-7">
                          <div className="flex items-center gap-2.5 text-sm sm:text-[15px] font-semibold text-[#111113] tabular-nums whitespace-nowrap">
                            {(currencyMode === 'both' ||
                              currencyMode === 'php') && (
                              <span>{formatPhp(item.php)}</span>
                            )}
                            {currencyMode === 'both' && (
                              <span
                                aria-hidden="true"
                                className="text-[#7A101E]/55 font-normal"
                              >
                                /
                              </span>
                            )}
                            {(currencyMode === 'both' ||
                              currencyMode === 'usd') && (
                              <span
                                className={
                                  currencyMode === 'both'
                                    ? 'text-[#45454B] font-medium'
                                    : ''
                                }
                              >
                                {formatUsd(item.usd)}
                              </span>
                            )}
                          </div>

                          <MagneticButton
                            type="button"
                            variant="primary"
                            size="sm"
                            onClick={() => handleServiceInquiry(item.name)}
                            className="!px-4 !py-1.5"
                          >
                            Inquire
                          </MagneticButton>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Pricing notes & Mode of Payments strip */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card-subtle rounded-2xl p-6 sm:p-7 space-y-2">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A101E]">
                  Important Notes
                </p>
                <p className="text-sm sm:text-[15px] text-[#111113] leading-relaxed">
                  Prices may vary depending on sizes and changes.
                </p>
                <p className="text-sm sm:text-[15px] text-[#45454B] leading-relaxed">
                  Up to 2–3 Revisions only.
                </p>
              </div>

              <div className="glass-card-subtle rounded-2xl p-6 sm:p-7 space-y-2">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#7A101E]">
                  Mode of Payments
                </p>
                <div className="space-y-1.5 text-sm sm:text-[15px] text-[#111113]">
                  <p>
                    <span className="font-semibold">USD:</span>{' '}
                    <span className="text-[#45454B]">PayPal</span>
                  </p>
                  <p>
                    <span className="font-semibold">PHP:</span>{' '}
                    <span className="text-[#45454B]">
                      Maya and Philippine banks
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= LET'S CONNECT ================= */}
        <section id="connect" className="relative py-24 md:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Direct Contact Channels */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#7A101E]">
                    Let’s Connect
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight text-[#111113] leading-[1.08] text-balance">
                    Want to work with me?
                  </h2>
                  <p className="text-sm sm:text-base text-[#45454B] leading-relaxed max-w-[44ch]">
                    Share your idea, vision, or project timeline. I’m excited to
                    collaborate and turn simple ideas into memorable designs.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Email */}
                  <div className="glass-surface rounded-2xl p-5 flex items-center justify-between gap-4">
                    <a
                      href={`mailto:${DESIGNER_PROFILE.email}`}
                      className="flex items-center gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] rounded-lg"
                    >
                      <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A101E]/10 text-[#7A101E]">
                        <Mail className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[#45454B]">Email</p>
                        <p className="text-sm sm:text-[15px] font-medium text-[#111113] truncate group-hover:text-[#7A101E] transition-colors">
                          {DESIGNER_PROFILE.email}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(DESIGNER_PROFILE.email, 'email')}
                      aria-label="Copy email address"
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#45454B] hover:text-[#111113] hover:bg-black/[0.05] transition-colors cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-4 h-4 text-[#7A101E]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Facebook */}
                  <div className="glass-surface rounded-2xl p-5 flex items-center justify-between gap-4">
                    <a
                      href={DESIGNER_PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] rounded-lg"
                    >
                      <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A101E]/10 text-[#7A101E]">
                        <Facebook className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[#45454B]">Facebook</p>
                        <p className="text-sm sm:text-[15px] font-medium text-[#111113] truncate group-hover:text-[#7A101E] transition-colors">
                          {DESIGNER_PROFILE.facebookName}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(DESIGNER_PROFILE.facebookName, 'facebook')
                      }
                      aria-label="Copy Facebook name"
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#45454B] hover:text-[#111113] hover:bg-black/[0.05] transition-colors cursor-pointer"
                    >
                      {copiedField === 'facebook' ? (
                        <Check className="w-4 h-4 text-[#7A101E]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Instagram */}
                  <div className="glass-surface rounded-2xl p-5 flex items-center justify-between gap-4">
                    <a
                      href={DESIGNER_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A101E] rounded-lg"
                    >
                      <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#7A101E]/10 text-[#7A101E]">
                        <Instagram className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-[#45454B]">Instagram</p>
                        <p className="text-sm sm:text-[15px] font-medium text-[#111113] truncate group-hover:text-[#7A101E] transition-colors">
                          {DESIGNER_PROFILE.instagramHandle}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          DESIGNER_PROFILE.instagramHandle,
                          'instagram'
                        )
                      }
                      aria-label="Copy Instagram handle"
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#45454B] hover:text-[#111113] hover:bg-black/[0.05] transition-colors cursor-pointer"
                    >
                      {copiedField === 'instagram' ? (
                        <Check className="w-4 h-4 text-[#7A101E]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Project Inquiry Glass Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleInquirySubmit}
                  className="glass-surface rounded-3xl p-7 sm:p-10 space-y-6"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-semibold text-[#111113]">
                      Start a Project
                    </h3>
                    <p className="text-xs sm:text-sm text-[#45454B]">
                      Fill out the details below to draft an email directly to{' '}
                      <span className="text-[#111113] font-medium">
                        {DESIGNER_PROFILE.email}
                      </span>
                      .
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium text-[#111113]"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Maria Santos"
                        className="w-full rounded-xl bg-white/80 border border-black/[0.1] px-4 py-3 text-sm text-[#111113] placeholder:text-[#45454B]/55 focus:outline-none focus:ring-2 focus:ring-[#7A101E]/40 focus:border-[#7A101E]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium text-[#111113]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-white/80 border border-black/[0.1] px-4 py-3 text-sm text-[#111113] placeholder:text-[#45454B]/55 focus:outline-none focus:ring-2 focus:ring-[#7A101E]/40 focus:border-[#7A101E]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div className="sm:col-span-2 space-y-2">
                      <label
                        htmlFor="inquiry-service"
                        className="block text-xs font-medium text-[#111113]"
                      >
                        Service Needed
                      </label>
                      <select
                        id="inquiry-service"
                        value={inquiryService}
                        onChange={(e) => setInquiryService(e.target.value)}
                        className="w-full rounded-xl bg-white/80 border border-black/[0.1] px-4 py-3 text-sm text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#7A101E]/40 focus:border-[#7A101E]"
                      >
                        {ALL_SERVICE_NAMES.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-[#111113]">
                        Payment Currency
                      </span>
                      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/75 border border-black/[0.08]">
                        {(['PHP', 'USD'] as const).map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => setInquiryCurrency(cur)}
                            className={`py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                              inquiryCurrency === cur
                                ? 'bg-[#7A101E] text-white'
                                : 'text-[#45454B] hover:text-[#111113]'
                            }`}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-medium text-[#111113]"
                    >
                      Tell Me About Your Idea
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      required
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Share your brand name, preferred style, size/dimensions, and target deadline..."
                      className="w-full rounded-xl bg-white/80 border border-black/[0.1] px-4 py-3 text-sm text-[#111113] placeholder:text-[#45454B]/55 focus:outline-none focus:ring-2 focus:ring-[#7A101E]/40 focus:border-[#7A101E] resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <MagneticButton type="submit" variant="primary" size="lg">
                      Send Inquiry
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>
                    {inquirySubmitted && (
                      <p className="text-xs text-[#7A101E] font-medium">
                        Opening your email app with your project brief ready to
                        send.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= QUIET FOOTER ================= */}
      <footer className="border-t border-black/[0.06] bg-white/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#45454B]">
          <p className="font-display text-base text-[#111113]">
            {DESIGNER_PROFILE.fullName}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#home"
              className="hover:text-[#7A101E] transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a
              href="#about"
              className="hover:text-[#7A101E] transition-colors whitespace-nowrap"
            >
              About Me
            </a>
            <a
              href="#works"
              className="hover:text-[#7A101E] transition-colors whitespace-nowrap"
            >
              Recent Works
            </a>
            <a
              href="#pricing"
              className="hover:text-[#7A101E] transition-colors whitespace-nowrap"
            >
              Pricing
            </a>
            <a
              href="#connect"
              className="hover:text-[#7A101E] transition-colors whitespace-nowrap"
            >
              Let’s Connect
            </a>
          </div>
          <p>© {new Date().getFullYear()} Jhai · Graphic Designer</p>
        </div>
      </footer>

      {/* Lightbox for Recent Works */}
      <Lightbox
        work={selectedWork}
        onClose={() => setSelectedWorkId(null)}
        onAttachImage={triggerAttachForWork}
        onPrev={
          filteredWorks.length > 1
            ? () => {
                const nextIdx =
                  (selectedWorkIndex - 1 + filteredWorks.length) %
                  filteredWorks.length;
                setSelectedWorkId(filteredWorks[nextIdx].id);
              }
            : undefined
        }
        onNext={
          filteredWorks.length > 1
            ? () => {
                const nextIdx = (selectedWorkIndex + 1) % filteredWorks.length;
                setSelectedWorkId(filteredWorks[nextIdx].id);
              }
            : undefined
        }
      />

      {/* Lightbox for Hero Portrait */}
      <Lightbox
        work={heroLightboxOpen ? heroWorkObject : null}
        onClose={() => setHeroLightboxOpen(false)}
      />
    </div>
  );
}
