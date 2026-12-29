/**
 * Vikram Kasu (@Sukuna-sama-code) — Portfolio Dataset (v2 High-End Editorial Edition)
 * Surface copy: Simple, clear, zero-jargon human descriptions for effortless scanning.
 * Deep-dive data: Revealed ONLY inside the centered Case-Study Modal when clicked.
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
      index: "01",
      tag: "AI Assistant & Fact-Checker",
      title: "Aster v3.0",
      image: "assets/card-aster.png",
      simpleSummary: "A private AI workspace that automatically double-checks answers against live web search and includes built-in scientific math tools.",
      pills: ["React & TypeScript", "Google ADK", "Local AI"],
      liveUrl: "https://asterslm.onrender.com",
      repoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Frontend",
      secondaryRepoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Auditor_Backend",
      secondaryRepoLabel: "Auditor Backend Repo",
      modalOverview: "Standard chatbots often sound confident even when stating wrong facts. Aster v3.0 solves this by drafting answers locally with Ollama and sending claims through a two-agent Google ADK fact-checker that searches the web, flags inaccuracies, and attaches real citations—while also offering a 100% offline mode and high-precision scientific calculators.",
      metrics: [
        { value: "2-Agent Audit", label: "Critic + Reviser fact-checking" },
        { value: "100 Digits", label: "Deterministic offline math suite" },
        { value: "Local RAG", label: "In-browser document search" }
      ],
      howItWorks: [
        "Drafts an initial response locally via Ollama (or takes a direct prompt) with optional local document context.",
        "The Google ADK Critic Agent breaks the draft into individual factual claims and verifies them via Google Search.",
        "The Reviser Agent corrects any inaccurate statements and attaches clickable source links.",
        "Displays a side-by-side Audit Report alongside LaTeX math rendering and interactive SVG function plots."
      ],
      validation: [
        "Automatic cloud session negotiation and recovery with 1-click Strict Offline privacy toggle.",
        "Five built-in offline scientific tools: Symbolic Calculator, Unit Converter, Exact Statistics, Root Finder, and 401-sample Function Plotter.",
        "Browser-side BM25 + Cosine RAG lets users ground answers on up to 5 local files without uploading data externally."
      ],
      stack: ["React 19", "TypeScript", "Python 3.11", "Google ADK", "Ollama SLM", "Tailwind CSS", "KaTeX", "PWA"]
    },
    {
      id: "aetheris",
      index: "02",
      tag: "Medical Image AI",
      title: "Aetheris Pathology",
      image: "assets/card-aetheris.png",
      simpleSummary: "A browser-based medical imaging tool that detects cancer patterns in microscope tissue scans and visually highlights what the AI sees.",
      pills: ["PyTorch & ONNX", "WebAssembly", "Medical Vision"],
      liveUrl: "https://huggingface.co/spaces/Sukuna-sama-code/Pcam-Cancer-Detector",
      repoUrl: "https://github.com/Sukuna-sama-code/PCam-Cancer-Detector",
      modalOverview: "Aetheris brings deep-learning pathology inspection directly into a standard web browser with zero server costs. By compressing a custom Center-Aware ResNet-34 neural network into a 20.76 MB WebAssembly module, it analyzes lymph-node tissue patches locally on the user's device and generates Grad-CAM heatmaps showing exact regions of concern.",
      metrics: [
        { value: "98.8% Accuracy", label: "500-patch blind benchmark" },
        { value: "0.9998 AUC", label: "4× rotational test-time aug." },
        { value: "100% Browser", label: "20.76 MB INT8 ONNX WASM" }
      ],
      howItWorks: [
        "Loads standard images or raw .tiff microscopy slides right in the browser with 6× clarity enhancement for human viewing.",
        "Evaluates 4 rotated views (0°, 90°, 180°, 270°) through an INT8-quantized Center-Aware ResNet-34 neural network.",
        "Computes exact Layer-4 Grad-CAM heatmaps in a single pass to highlight critical cellular regions.",
        "Pairs an interactive before/after optical curtain with cohort CSV batch auditing and a 3D nuclear biomarker explorer."
      ],
      validation: [
        "Verified on a 500-patch blind evaluation: 100.0% sensitivity (204 true positives, 0 false negatives) and 97.97% specificity.",
        "Custom 3×3 stride-1 stem + central 32×32 ROI dual pooling preserves fine cellular detail lost by standard ResNet stems.",
        "Includes an exported 180-tree Wisconsin Breast Cancer Random Forest running at zero latency in WebGL 3D."
      ],
      stack: ["PyTorch", "ONNX Runtime Web", "WebAssembly SIMD", "ResNet-34", "Grad-CAM", "Plotly WebGL", "Hugging Face"]
    },
    {
      id: "marksecure",
      index: "03",
      tag: "Digital Security & Research",
      title: "MarkSecure Studio",
      image: "assets/card-marksecure.png",
      simpleSummary: "Protects certificates and media with invisible tamper-evident watermarks, forensic verification, and published IEEE research.",
      pills: ["Steganography", "C2PA Security", "IEEE Paper"],
      liveUrl: "https://marksecurestudio.ai.studio/",
      repoUrl: "https://github.com/Sukuna-sama-code/vibe_coded_watermark_embedder_GAIStudio",
      secondaryLiveUrl: "https://github.com/Sukuna-sama-code/vibe_coded_watermark_embedder_GAIStudio/tree/main/public/research",
      secondaryLiveLabel: "Read IEEE Paper",
      modalOverview: "MarkSecure Studio is a complete digital authenticity platform for protecting credentials, certificates, and high-resolution media. It combines smart visible watermarks with invisible 5-sector steganographic data, tamper heatmaps, and C2PA provenance manifests—backed by an IEEE conference research paper and formal software copyright filings.",
      metrics: [
        { value: "5-Sector LSB", label: "Crop-resilient hidden payload" },
        { value: "500-Item Batch", label: "CSV roster to ZIP issuance" },
        { value: "IEEE + IP", label: "Research paper & Form XIV" }
      ],
      howItWorks: [
        "Analyzes image edges and visual complexity to place visible watermarks, metallic foil seals, and QR codes cleanly.",
        "Uses background Web Workers to embed redundant encrypted payloads across 5 spatial regions of the image.",
        "Simulates cropping, compression, and AI removal attacks to test whether ownership data survives.",
        "Runs Error Level Analysis (ELA) heatmaps and inspects C2PA manifests to pinpoint unauthorized pixel edits."
      ],
      validation: [
        "Documented in an IEEE research manuscript (ICCT 2026 presentation) alongside Indian Copyright Office Rule 70(5) / Form XIV filings.",
        "Includes a bitstream-compatible Python, OpenCV, and Streamlit reference engine supporting video frame watermarking.",
        "Ships with 300 built-in 4K photo and procedural certificate templates plus instant Ctrl+K studio search."
      ],
      stack: ["React 19", "TypeScript", "Web Workers", "Canvas Shaders", "C2PA", "Python", "OpenCV", "Streamlit"]
    },
    {
      id: "moematch",
      index: "04",
      tag: "Machine Learning Engine",
      title: "MoeMatch",
      image: "assets/card-moematch.png",
      simpleSummary: "A fast recommendation engine that searches and blends tastes across nearly 20,000 titles in under 50 milliseconds.",
      pills: ["FastAPI & Python", "scikit-learn", "Docker"],
      liveUrl: "https://moematch-anime-engine.onrender.com/",
      repoUrl: "https://github.com/Sukuna-sama-code/MoeMatch",
      modalOverview: "MoeMatch is a CPU-efficient hybrid machine learning recommender covering 19,956 anime across 21 genres and 52 themes. Instead of heavy GPU servers or noisy single-tag matches, it blends plot semantics, themes, genres, and Bayesian user-rating priors inside a compact sparse matrix to deliver explainable picks in under 50 ms.",
      metrics: [
        { value: "< 50 ms", label: "Pure CPU recommendation speed" },
        { value: "19,956 Titles", label: "1,566-D sparse feature matrix" },
        { value: "21 / 21 Tests", label: "Automated ML & API suite" }
      ],
      howItWorks: [
        "Combines 4 weighted feature channels: Plot TF-IDF SVD (36%), Themes (30%), Genres (22%), and Era/Studio context (12%).",
        "Lets users blend 1–3 favorite titles or pick mood presets, averaging their feature vectors in 1,566-D space.",
        "Deduplicates sequels and movies automatically so results always point cleanly to Season-1 entry points.",
        "Balances pure content similarity against a Bayesian rating-quality prior via an interactive Hidden Gems <-> Mainstream slider."
      ],
      validation: [
        "Sub-3ms bilingual English and Romaji instant search with per-channel explainability bars.",
        "Includes lightweight SQLite PBKDF2 authentication for syncing watchlists alongside zero-friction guest persistence.",
        "Verified by 12 automated ML/data invariant checks and 9 FastAPI integration tests inside a portable Docker setup."
      ],
      stack: ["Python 3.13", "FastAPI", "scikit-learn", "SciPy Sparse", "Parquet", "SQLite", "Docker"]
    }
  ],

  moreWorks: [
    {
      id: "marksecure-android",
      tag: "Mobile Security · Kotlin",
      category: "security",
      title: "MarkSecure for Android",
      repoName: "Mark-Secure-Studio-Android",
      simpleSummary: "Native Android edition that signs watermarked images using hardware-protected Android Keystore cryptographic keys.",
      pills: ["Kotlin", "Android Keystore", "ECDSA P-256"],
      repoUrl: "https://github.com/Sukuna-sama-code/Mark-Secure-Studio-Android",
      modalOverview: "Brings MarkSecure Studio to Android (SDK 30–37) by combining a spatial offline mobile workspace with hardware-backed digital signatures (MS36 specification). Signing keys live inside the phone's non-exportable Android Keystore hardware module and never enter JavaScript.",
      metrics: [
        { value: "ECDSA P-256", label: "Hardware Keystore signatures" },
        { value: "WebCrypto", label: "Self-contained verification" },
        { value: "Offline Ready", label: "Bundled 4K & batch ZIP engine" }
      ],
      howItWorks: [
        "Users customize visible watermarks, logos, and metadata inside an offline mobile-optimized React workspace.",
        "On export, the Kotlin native bridge signs the canonical ownership record via Android Keystore (ECDSA P-256 / SHA-256).",
        "Embeds the public key, SHA-256 fingerprint, and 64-byte signature directly inside the PNG steganographic payload.",
        "Verifies authenticity via WebCrypto while cleanly distinguishing signed MS36 files from legacy unsigned exports."
      ],
      validation: [
        "Strict hardware key isolation ensures private signing keys cannot be extracted by web scripts.",
        "Memory-safe batch CSV credential exporter guarded at 60 megapixels aggregate throughput.",
        "Transparently documents cryptographic threat boundaries between self-contained key signatures and external identity registries."
      ],
      stack: ["Kotlin", "Android SDK 37", "Android Keystore", "ECDSA P-256", "WebCrypto", "TypeScript", "React"]
    },
    {
      id: "aster-auditor",
      tag: "AI Agents · Python",
      category: "ai",
      title: "Google ADK Fact-Checker Service",
      repoName: "AsterSLM_Auditor_Backend",
      simpleSummary: "Backend multi-agent pipeline that verifies AI-generated statements against live Google Search results and rewrites errors.",
      pills: ["Google ADK", "Vertex AI", "Multi-Agent"],
      liveUrl: "https://asterslm.onrender.com",
      liveLabel: "Try in Aster v3.0",
      repoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Auditor_Backend",
      modalOverview: "The cloud verification engine powering Aster v3.0. Built on Google's Agent Development Kit (ADK), it coordinates a Critic Agent and a Reviser Agent to systematically audit language-model answers against live web evidence before returning them to users.",
      metrics: [
        { value: "Multi-Agent", label: "Sequential Critic -> Reviser" },
        { value: "Live Search", label: "Built-in Google Search tool" },
        { value: "Evaluated", label: "Pytest + ADK AgentEvaluator" }
      ],
      howItWorks: [
        "Receives a user question and an unverified draft response over its REST session endpoint.",
        "Critic Agent extracts specific, testable claims and checks each against live Google Search results.",
        "Generates an itemized verdict report explaining which claims are accurate, misleading, or false.",
        "Reviser Agent produces a clean, corrected response grounded strictly in the verified findings."
      ],
      validation: [
        "Supports both Google Cloud Vertex AI (Application Default Credentials) and Gemini API deployments.",
        "Tested with automated pytest runnability checks and ADK AgentEvaluator benchmark suites managed via uv."
      ],
      stack: ["Python 3.11", "Google ADK", "Vertex AI", "Gemini API", "Google Search", "Pytest", "uv"]
    },
    {
      id: "jjk-vision-studio",
      tag: "Computer Vision · Multimodal",
      category: "ai",
      title: "Fine-Grained Character Vision Studio",
      repoName: "JJK_character_predictor_GAI",
      simpleSummary: "Computer vision workbench designed to tell apart 80 visually similar anime and black-and-white manga characters.",
      pills: ["TypeScript", "Gemini Vision", "PyTorch ResNet-50"],
      repoUrl: "https://github.com/Sukuna-sama-code/JJK_character_predictor_GAI",
      modalOverview: "Standard image classifiers struggle on monochrome manga panels and near-identical sibling or costume designs. This workbench pairs domain-guided Gemini Vision micro-feature reasoning with an instant offline HTML5 Canvas edge/color kernel and an exportable PyTorch Cosine-Margin ResNet-50 training suite.",
      metrics: [
        { value: "80 Classes", label: "Fine-grained visual roster" },
        { value: "< 15 ms", label: "Offline GPU Canvas fallback" },
        { value: "ArcFace Head", label: "CosineMargin ResNet-50 suite" }
      ],
      howItWorks: [
        "Accepts color anime frames, black-and-white manga scans, or cropped fanart.",
        "Applies structural line-art and visual invariant checks to separate look-alike characters.",
        "Falls back automatically to a <15ms local Sobel-edge & HSV color kernel whenever offline or running without an API key.",
        "Visualizes ResNet-50 Layer-3 and Layer-4 tensor bottlenecks alongside exportable PyTorch training code."
      ],
      validation: [
        "Handles monochrome line-art scans where traditional color-histogram classifiers fail.",
        "Client-side Bring-Your-Own-Key override allows zero-redeploy testing in any static or Node host."
      ],
      stack: ["React 19", "TypeScript", "Gemini Vision API", "PyTorch", "ResNet-50", "HTML5 Canvas", "Express"]
    },
    {
      id: "skin-triage-rnd",
      tag: "Clinical Vision · Private R&D",
      category: "research",
      title: "Smartphone Skin Screening & Triage",
      repoName: "AI-Skin-Screening-Triage",
      isPrivate: true,
      simpleSummary: "Research AI that combines smartphone skin photos with patient symptoms to estimate dermatology referral urgency safely.",
      pills: ["PyTorch ConvNeXt", "OpenCV", "Clinical AI"],
      modalOverview: "An end-to-end multimodal dermatology research pipeline built on the PAD-UFES-20 smartphone dataset. It checks photo quality first, cleans hair/lighting artifacts, fuses visual features with 8 patient-reported symptoms, and calibrates uncertainty so ambiguous cases safely abstain rather than guessing.",
      metrics: [
        { value: "82.6% Peak", label: "Multimodal validation accuracy" },
        { value: "T = 1.432", label: "L-BFGS confidence calibration" },
        { value: "6 Classes", label: "5-tier clinical urgency matrix" }
      ],
      howItWorks: [
        "OpenCV gatekeeper rejects blurry or flash-glare photos before running morphological hair removal and lighting normalization.",
        "Fuses a ConvNeXt-Tiny visual backbone (4× TTA) with a 22-D patient symptom vector (supporting photo-only inputs via modality dropout).",
        "Calibrates probabilities via Temperature Scaling and flags high-entropy predictions as Inconclusive.",
        "Maps cumulative malignancy risk and symptom red flags to clear dermatologist referral timelines with Grad-CAM heatmaps."
      ],
      validation: [
        "Improved baseline smartphone lesion accuracy from 70.2% to 80.7% (4× TTA) / 82.6% peak validation on PAD-UFES-20.",
        "Safety-first triage triggers priority evaluation whenever cumulative high-risk probability reaches 25% or higher."
      ],
      stack: ["PyTorch", "ConvNeXt-Tiny", "OpenCV", "Multimodal Fusion", "Temperature Scaling", "Grad-CAM"]
    },
    {
      id: "jjk-onnx-wasm",
      tag: "Browser Deep Learning · Benchmark",
      category: "research",
      title: "Pure Browser ONNX ResNet-50",
      repoName: "JJK_neural_network-only-64-char-Qoder",
      isPrivate: true,
      simpleSummary: "A locally trained ResNet-50 compressed from 93 MB to 25 MB to run 64-class image recognition entirely inside the browser.",
      pills: ["ONNX INT8", "WebAssembly", "PyTorch"],
      liveUrl: "https://southeast-t693zdtll72.qoder.website",
      modalOverview: "A strict neural-network engineering benchmark running zero external AI APIs. Trained from scratch via transfer learning on 3,841 curated frames (filtered from 13,460 raw captures) and quantized to INT8 QDQ ONNX for pure client-side WebAssembly execution.",
      metrics: [
        { value: "93 -> 25 MB", label: "INT8 QDQ ONNX compression" },
        { value: "81.8% Top-5", label: "Held-out 391-frame test split" },
        { value: "Zero APIs", label: "100% local WASM neural net" }
      ],
      howItWorks: [
        "Filtered 13,460 raw character captures down to 3,841 clean deduplicated anime frames across train, validation, and test splits.",
        "Fine-tuned a PyTorch ResNet-50 model using AdamW and cosine learning-rate scheduling.",
        "Quantized weights to static INT8 QDQ ONNX with parity verification so inference runs directly inside browser WebAssembly.",
        "Exposes real held-out test metrics and preserves negative baseline experiments (like CLIP linear probing) transparently."
      ],
      validation: [
        "Retains 80.8% Top-5 / 62.7% Top-1 accuracy in 25 MB browser INT8 WASM versus 81.8% Top-5 / 63.4% Top-1 in 93 MB FP32."
      ],
      stack: ["PyTorch", "ONNX Quantization", "ONNX Runtime Web", "TypeScript", "React"]
    },
    {
      id: "paws-whiskers",
      tag: "Rapid Prototyping · Web App",
      category: "research",
      title: "Paws & Whiskers",
      repoName: "Pets-",
      simpleSummary: "A playful rapid-prototyping web experiment exploring single-prompt AI application generation.",
      pills: ["Rapid Prototyping", "Base44", "Web UI"],
      liveUrl: "https://paws-and-whiskers.base44.app/",
      repoUrl: "https://github.com/Sukuna-sama-code/Pets-",
      modalOverview: "A lightweight creative experiment testing how quickly a complete, interactive consumer web app can be synthesized and deployed from a structured single-prompt specification.",
      metrics: [
        { value: "Zero-to-One", label: "Single-prompt app synthesis" },
        { value: "Live Cloud", label: "Hosted on Base44" },
        { value: "Open Repo", label: "Public experiment log" }
      ],
      howItWorks: [
        "Designed a concise single-prompt functional specification covering layout, state, and playful interactions.",
        "Synthesized and deployed the live web application on Base44 as a rapid prototyping benchmark."
      ],
      validation: [
        "Included in the public repository catalog to showcase both deep systems engineering and fast creative prototyping."
      ],
      stack: ["Agentic Prototyping", "Base44", "Responsive Web"]
    }
  ]
};
