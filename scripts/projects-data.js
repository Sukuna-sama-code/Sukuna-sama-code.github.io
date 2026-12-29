/**
 * Vikram Kasu (@Sukuna-sama-code) — Portfolio Dataset
 * - Real in-app screenshots for Aster v3.0, Aetheris Pathology, MarkSecure Studio, and MoeMatch.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Vikram Kasu",
    handle: "Sukuna-sama-code",
    email: "nsmxa45vikram@gmail.com",
    githubUrl: "https://github.com/Sukuna-sama-code",
    portfolioRepoUrl: "https://github.com/Sukuna-sama-code/Sukuna-sama-code.github.io"
  },

  flagship: [
    {
      id: "aster",
      title: "Aster v3.0",
      outcomeBadge: "Web-verified AI · 100-digit math",
      domain: "Hybrid AI & Science Workspace",
      accentTheme: "sky",
      simpleSummary: "A private local-and-web AI workspace that verifies answers via Google ADK search auditing and runs 100-digit offline scientific math.",
      previewImage: "assets/screens/aster-chat.jpg",
      previewAlt: "Aster v3.0 workspace interface showing Quiet clarity Verified knowledge chat and Online Verified ADK Auditor mode",
      screenshots: [
        {
          src: "assets/screens/aster-chat.jpg",
          caption: "Aster v3.0 Chat Workspace — Local Ollama runtime paired with Online Verified Google ADK auditing"
        },
        {
          src: "assets/screens/aster-calc.jpg",
          caption: "Deterministic Offline Math & Science Engine — Symbolic calculus, matrices & stats up to 100 digits"
        }
      ],
      liveUrl: "https://asterslm.onrender.com",
      repoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Frontend",
      secondaryRepoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Auditor_Backend",
      secondaryRepoLabel: "ADK Auditor Backend Repo",
      modalOverview: "Standard chatbots often state wrong facts confidently. Aster v3.0 pairs a local Ollama Small Language Model with a cloud Google ADK multi-agent auditor (Critic + Reviser agents) that checks factual claims against live Google Search and attaches real citations—alongside a 100% offline scientific calculation engine and local document RAG.",
      metrics: [
        { value: "2-Agent ADK", label: "Critic + Reviser search verification" },
        { value: "15–100 Digits", label: "Deterministic symbolic math suite" },
        { value: "Local RAG", label: "Private in-browser document search" }
      ],
      howItWorks: [
        "Drafts responses locally via Ollama (aster:latest) or cloud input, optionally grounded on up to 5 local documents via browser BM25 + Cosine RAG.",
        "Routes answers through the deployed Google ADK Auditor backend, where critic_agent checks claims against live Google Search.",
        "Reviser agent rewrites inaccurate claims cleanly and attaches clickable source references inside an expandable Audit Report drawer.",
        "Includes 5 independent offline scientific tools: Symbolic Calculator, Unit Converter, Exact Statistics, Root Finder, and 401-Sample Function Plotter."
      ],
      validation: [
        "Full-stack architecture spanning AsterSLM_Frontend (React 19 PWA) and AsterSLM_Auditor_Backend (Python 3.11 + Google ADK + Vertex AI/Gemini).",
        "Supports 1-click Strict Offline Mode for zero network traffic while keeping exact symbolic math and local RAG active.",
        "Backend verified with automated pytest integration checks and ADK AgentEvaluator test suites."
      ],
      stack: ["React 19", "TypeScript", "Python 3.11", "Google ADK", "Ollama SLM", "Tailwind CSS", "KaTeX", "PWA"]
    },
    {
      id: "aetheris",
      title: "Aetheris Pathology",
      outcomeBadge: "98.8% accuracy · Runs in browser",
      domain: "Medical Computer Vision",
      accentTheme: "amber",
      simpleSummary: "Inspects microscope lymph-node biopsy scans directly in the browser with 4× rotational consensus and Layer-4 Grad-CAM heatmaps.",
      previewImage: "assets/screens/aetheris-hero.jpg",
      previewAlt: "Aetheris PCam Pathology v2 interface showing 98.80% blind accuracy, 0.9998 ROC-AUC, and tissue analysis controls",
      screenshots: [
        {
          src: "assets/screens/aetheris-hero.jpg",
          caption: "Aetheris PCam Pathology v2 — In-browser WebAssembly ResNet-34 workstation & verified 500-patch metrics"
        },
        {
          src: "assets/screens/aetheris-optics.jpg",
          caption: "Dual Optical Viewports — 6× Lanczos-4 H&E brightfield beside Layer-4 Grad-CAM activation & 4× TTA telemetry"
        }
      ],
      liveUrl: "https://huggingface.co/spaces/Sukuna-sama-code/Pcam-Cancer-Detector",
      repoUrl: "https://github.com/Sukuna-sama-code/PCam-Cancer-Detector",
      modalOverview: "Aetheris brings computational pathology inspection into any standard browser with zero server GPU cost. By compressing a custom Center-Aware ResNet-34 neural network into a 20.76 MB WebAssembly module, it evaluates H&E histopathology patches locally on the user's device and generates analytical Layer-4 Grad-CAM heatmaps in real time.",
      metrics: [
        { value: "0.9998 AUC", label: "500-patch blind benchmark (4× TTA)" },
        { value: "100% Sens.", label: "204 true positives · 0 false negatives" },
        { value: "20.76 MB", label: "INT8 ONNX WebAssembly SIMD model" }
      ],
      howItWorks: [
        "Loads standard images or raw .tif/.tiff microscopy slides locally in the browser with 6× Lanczos-4 HD display optics.",
        "Evaluates 4 rotated orientations (0°, 90°, 180°, 270°) through an INT8-quantized Center-Aware ResNet-34 network.",
        "Renders synced H&E brightfield and Layer-4 Grad-CAM viewports with spatial center-32×32 ROI attribution telemetry.",
        "Includes multi-slide cohort batch screening and an interactive WebGL 3D nuclear morphometry Random Forest explorer."
      ],
      validation: [
        "Blind 500-patch evaluation achieved 98.80% accuracy, 0.9998 ROC-AUC, 100.00% sensitivity (0 FN), and 97.97% specificity.",
        "Custom 3×3 stride-1 stem + central 32×32 ROI dual pooling preserves fine nuclear detail lost by standard ResNet stems.",
        "Exports all 180 Wisconsin Breast Cancer Random Forest trees for zero-latency client-side 3D biomarker exploration."
      ],
      stack: ["PyTorch", "ONNX Runtime Web", "WebAssembly SIMD", "ResNet-34", "Grad-CAM", "Plotly WebGL", "Hugging Face"]
    },
    {
      id: "marksecure",
      title: "MarkSecure Studio",
      outcomeBadge: "5-sector stego · C2PA & Foil seals",
      domain: "Digital Watermarking & Forensics",
      accentTheme: "berry",
      simpleSummary: "Secures certificates and high-res media with metallic foil shaders, anti-inpaint saliency anchoring, and invisible 5-sector steganography.",
      previewImage: "assets/screens/marksecure-foil.png",
      previewAlt: "MarkSecure Studio showing Hologram metallic foil watermarking, QR seal, and anti-inpaint saliency anchoring",
      screenshots: [
        {
          src: "assets/screens/marksecure-foil.png",
          caption: "Hologram Foil & Saliency Protection — Live metallic foil shader, QR seal & anti-inpaint optimal zone anchoring"
        },
        {
          src: "assets/screens/marksecure-workspace.jpg",
          caption: "MarkSecure 3-Column Studio — Dynamic credential tags, 300 built-in 4K/certificate samples & forensic controls"
        }
      ],
      liveUrl: "https://marksecurestudio.ai.studio/",
      repoUrl: "https://github.com/Sukuna-sama-code/vibe_coded_watermark_embedder_GAIStudio",
      modalOverview: "MarkSecure Studio is a client-side media authenticity suite built to protect credentials, certificates, and photography. It pairs content-aware visible watermarks and hot-stamped metallic foil shaders (24K Gold, Rose Gold, Hologram, Obsidian) with redundant invisible steganography, tamper heatmaps, and C2PA provenance manifests.",
      metrics: [
        { value: "5-Sector LSB", label: "Crop-resilient Web Worker payloads" },
        { value: "500-Row CSV", label: "High-speed batch ZIP issuance" },
        { value: "300 Samples", label: "Built-in 4K, web & certificate library" }
      ],
      howItWorks: [
        "Analyzes image edges and entropy saliency to auto-snap visible watermarks, brand seals, metallic foil shaders, and QR codes.",
        "Offloads 5-quadrant redundant steganographic encoding to background Web Workers so hidden ownership survives cropping.",
        "Simulates cropping, recompression, and AI remover passes to verify payload survivability before distribution.",
        "Inspects suspect files using Error Level Analysis (ELA) pixel heatmaps, canary honeytokens, and C2PA manifests."
      ],
      validation: [
        "Includes formal Indian Copyright Office Rule 70(5) / Form XIV software documentation and architectural specifications.",
        "Accompanied by a bitstream-compatible Python, OpenCV, and MoviePy reference backend for desktop and video workflows.",
        "60 FPS offscreen canvas engine with 400% magnifier loupe, before/after split, and Ctrl+K universal studio search."
      ],
      stack: ["React 19", "TypeScript", "Web Workers", "Canvas Shaders", "C2PA", "Python", "OpenCV", "Streamlit"]
    },
    {
      id: "moematch",
      title: "MoeMatch",
      outcomeBadge: "19,956 titles · < 50ms speed",
      domain: "Hybrid ML Recommender",
      accentTheme: "indigo",
      simpleSummary: "Blends plot, themes, and user ratings to recommend across nearly 20,000 anime titles in under 50 milliseconds on pure CPU.",
      previewImage: "assets/screens/moematch-hero.png",
      previewAlt: "MoeMatch live web app showing 3D anime discovery stage, genre filters, and sub-50ms search",
      screenshots: [
        {
          src: "assets/screens/moematch-hero.png",
          caption: "MoeMatch Discovery Stage — 19,956 indexed titles, 3D cover cards, bilingual search & genre pills"
        },
        {
          src: "assets/screens/moematch-picks.png",
          caption: "Hybrid Multi-Seed Blending — Calibrated Match % rings and zero-sequel Season-1 recommendations"
        }
      ],
      liveUrl: "https://moematch-anime-engine.onrender.com/",
      repoUrl: "https://github.com/Sukuna-sama-code/MoeMatch",
      modalOverview: "MoeMatch is a fast, explainable machine learning discovery engine covering 19,956 titles across 21 genres and 52 themes. Using a compact 19,956 × 1,566 sparse matrix rather than heavy GPU servers, it blends multi-title tastes and mood vectors while automatically collapsing sequel clutter into clean Season-1 entry points.",
      metrics: [
        { value: "< 50 ms", label: "CPU retrieval (< 3ms instant search)" },
        { value: "19,956 × 1,566", label: "CSR sparse multi-channel vectors" },
        { value: "21 / 21 Tests", label: "Automated ML & FastAPI checks" }
      ],
      howItWorks: [
        "Combines 4 normalized channels: Synopsis SVD (36%), Themes (30%), Genres (22%), and Studio/Era context (12%).",
        "Allows blending 1–3 seed titles or mood presets by averaging unit vectors in 1,566-dimensional space.",
        "Applies franchise deduplication and canonical Season-1 resolution so sequels never flood results.",
        "Balances content similarity with a Bayesian rating-quality prior via a live Hidden Gems <-> Mainstream slider."
      ],
      validation: [
        "Every recommendation includes calibrated Match % rings and per-channel similarity breakdowns.",
        "Ships with lightweight SQLite PBKDF2 user authentication, guest persistence, and cached live airing metadata.",
        "Verified by 12 data/ML invariant checks and 9 FastAPI endpoint tests inside a single-command Docker container."
      ],
      stack: ["Python 3.13", "FastAPI", "scikit-learn", "SciPy Sparse", "Parquet", "SQLite", "Docker"]
    }
  ],

  archive: [
    {
      id: "marksecure-android",
      title: "MarkSecure for Android",
      category: "security",
      accentTheme: "berry",
      domain: "Kotlin · Hardware Keystore",
      simpleSummary: "Native Android app that signs watermarked images using hardware-isolated Android Keystore ECDSA P-256 keys.",
      repoUrl: "https://github.com/Sukuna-sama-code/Mark-Secure-Studio-Android",
      modalOverview: "Extends MarkSecure Studio to Android (SDK 30–37) by bridging an offline mobile workspace with hardware-backed cryptographic signing (MS36 specification). Private keys are generated inside the device's non-exportable Android Keystore hardware module and never enter JavaScript.",
      metrics: [
        { value: "ECDSA P-256", label: "Hardware Keystore digital signatures" },
        { value: "WebCrypto", label: "Embedded public-key verification" },
        { value: "SDK 30–37", label: "Offline 4K & batch ZIP support" }
      ],
      howItWorks: [
        "Customizes visible watermarks, logos, and credential metadata inside a spatial mobile interface.",
        "Calls the native Kotlin bridge on export to sign the canonical ownership record via Android Keystore.",
        "Embeds the public key, SHA-256 fingerprint, and 64-byte P1363 signature into the PNG steganographic payload.",
        "Verifies signature integrity via WebCrypto while clearly distinguishing legacy unsigned exports."
      ],
      validation: [
        "Private signing keys remain hardware-isolated and cannot be exported by web scripts.",
        "Includes 60-megapixel memory guardrails for safe multi-recipient CSV batch ZIP generation on mobile devices."
      ],
      stack: ["Kotlin", "Android SDK 37", "Android Keystore", "ECDSA P-256", "WebCrypto", "TypeScript", "React"]
    },
    {
      id: "jjk-vision-studio",
      title: "Fine-Grained Character Vision Studio",
      category: "ai",
      accentTheme: "indigo",
      domain: "TypeScript · Multimodal Vision",
      simpleSummary: "Vision workbench distinguishing 80 look-alike anime and monochrome manga characters with an offline GPU fallback.",
      repoUrl: "https://github.com/Sukuna-sama-code/JJK_character_predictor_GAI",
      modalOverview: "Generic vision models frequently misclassify monochrome manga line-art and near-identical character designs. This workbench combines domain-invariant Gemini Vision micro-feature analysis with an instant <15ms offline HTML5 Canvas edge/color kernel and an exportable PyTorch Cosine-Margin ResNet-50 suite.",
      metrics: [
        { value: "80 Classes", label: "Fine-grained character disambiguation" },
        { value: "< 15 ms", label: "Offline GPU Canvas spatial kernel" },
        { value: "CosineMargin", label: "ArcFace/CosFace ResNet-50 suite" }
      ],
      howItWorks: [
        "Evaluates color keyframes, black-and-white manga panels, or partial crops using structural line-art invariants.",
        "Switches seamlessly to a <15ms local Sobel-edge and HSV color extractor when offline or running without an API key.",
        "Exposes interactive ResNet-50 Layer-3 and Layer-4 tensor bottleneck diagnostics and exportable PyTorch code."
      ],
      validation: [
        "Maintains disambiguation on monochrome scans where color-histogram classifiers fail.",
        "Client-side Bring-Your-Own-Key drawer allows instant browser testing without server redeploys."
      ],
      stack: ["React 19", "TypeScript", "Gemini Vision API", "PyTorch", "ResNet-50", "HTML5 Canvas", "Express"]
    },
    {
      id: "skin-triage-rnd",
      title: "Smartphone Skin Screening & Triage",
      category: "research",
      accentTheme: "amber",
      domain: "PyTorch · Clinical Vision R&D",
      isPrivate: true,
      simpleSummary: "Multimodal research pipeline fusing smartphone lesion photos with patient symptoms to estimate dermatology urgency safely.",
      modalOverview: "A 5-stage pre-diagnostic dermatology screening prototype trained on the PAD-UFES-20 smartphone dataset. It filters out blurry or glare-heavy photos, removes hair/lighting artifacts, fuses ConvNeXt-Tiny visual features with 8 clinical symptoms, and calibrates confidence so uncertain cases safely abstain.",
      metrics: [
        { value: "82.6% Peak", label: "Multimodal validation accuracy" },
        { value: "T = 1.432", label: "L-BFGS confidence calibration" },
        { value: "5-Tier Matrix", label: "Safety-first referral urgency" }
      ],
      howItWorks: [
        "OpenCV quality gatekeeper rejects out-of-focus or flash-glare images before DullRazor hair inpainting and color constancy.",
        "Fuses a ConvNeXt-Tiny visual branch (4× TTA) with a 22-D patient symptom vector (15% modality dropout supports photo-only inputs).",
        "Applies Temperature Scaling and Shannon entropy thresholding to trigger an Inconclusive state on ambiguous lesions.",
        "Generates pixel-level Grad-CAM heatmaps and escalates referral whenever cumulative high-risk probability reaches 25%."
      ],
      validation: [
        "Raised smartphone lesion classification accuracy from 70.2% baseline to 80.7% (4× TTA) / 82.6% peak validation.",
        "Designed strictly as a pre-diagnostic decision-support research study with calibrated uncertainty abstention."
      ],
      stack: ["PyTorch", "ConvNeXt-Tiny", "OpenCV", "Multimodal Fusion", "Temperature Scaling", "Grad-CAM"]
    },
    {
      id: "paws-whiskers",
      title: "Paws & Whiskers",
      category: "research",
      accentTheme: "sky",
      domain: "Rapid Web Prototype",
      simpleSummary: "Playful single-prompt web application experiment exploring fast zero-to-one agentic UI generation.",
      liveUrl: "https://paws-and-whiskers.base44.app/",
      repoUrl: "https://github.com/Sukuna-sama-code/Pets-",
      modalOverview: "A lightweight creative web prototype testing how rapidly an interactive consumer app can be synthesized and shipped live from a structured single-prompt specification.",
      metrics: [
        { value: "Zero-to-One", label: "Single-prompt app synthesis" },
        { value: "Live Cloud", label: "Hosted on Base44" },
        { value: "Open Repo", label: "Public experimentation archive" }
      ],
      howItWorks: [
        "Defined layout, state, and interaction goals inside a single structured prompt.",
        "Synthesized and deployed the live responsive web app on Base44."
      ],
      validation: [
        "Maintained in the public archive alongside flagship engineering systems to reflect rapid creative iteration."
      ],
      stack: ["Rapid Prototyping", "Base44", "Responsive Web UI"]
    }
  ]
};
