/**
 * Vikram Kasu (@Sukuna-sama-code) — v3 Atelier Edition Dataset
 * - Surface level: Ultra-concise, plain-English 1-sentence clarity + single outcome badge (YC 5-Second Filter)
 * - Deep level: Structured Overview, How It Works, and Verified Benchmarks revealed inside the morphing Case-Study Modal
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
      outcomeBadge: "Web-verified AI answers",
      domain: "AI Workspace & Fact Checker",
      simpleSummary: "A private AI assistant that checks its own claims against live Google Search before answering, paired with offline scientific math tools.",
      sceneType: "aster",
      liveUrl: "https://asterslm.onrender.com",
      repoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Frontend",
      secondaryRepoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Auditor_Backend",
      secondaryRepoLabel: "Auditor Backend Repo",
      modalOverview: "Standard chatbots often state wrong facts confidently. Aster v3.0 drafts responses locally with Ollama and routes factual claims through a two-agent Google ADK verification service that searches the web, flags inaccuracies, and attaches real source links—while keeping a 1-click Strict Offline toggle and built-in scientific calculators.",
      metrics: [
        { value: "2-Agent Audit", label: "Critic + Reviser search verification" },
        { value: "100 Digits", label: "Exact offline symbolic math engine" },
        { value: "Local RAG", label: "Private in-browser document search" }
      ],
      howItWorks: [
        "Generates an initial draft locally via Ollama (or cloud prompt) with optional context from local user documents.",
        "The Google ADK Critic Agent isolates testable factual claims and checks each against live Google Search results.",
        "The Reviser Agent corrects any refuted statements and attaches clickable reference citations.",
        "Renders an expandable Claim Audit Report alongside LaTeX equations and a 401-sample SVG function plotter."
      ],
      validation: [
        "Automatic cloud session recovery paired with a zero-network Strict Offline privacy mode.",
        "Includes 5 deterministic math tools: Symbolic Calculator, Unit Converter, Exact Rational Stats, Root Finder, and Function Plotter.",
        "Browser-side BM25 + Cosine RAG indexes up to 5 local files without uploading documents to external servers."
      ],
      stack: ["React 19", "TypeScript", "Python 3.11", "Google ADK", "Ollama SLM", "Tailwind CSS", "KaTeX", "PWA"]
    },
    {
      id: "aetheris",
      title: "Aetheris Pathology",
      outcomeBadge: "98.8% accuracy · Runs in browser",
      domain: "Medical Computer Vision",
      simpleSummary: "Analyzes microscope lymph-node tissue scans directly inside a web browser and highlights regions of concern with visual heatmaps.",
      sceneType: "aetheris",
      liveUrl: "https://huggingface.co/spaces/Sukuna-sama-code/Pcam-Cancer-Detector",
      repoUrl: "https://github.com/Sukuna-sama-code/PCam-Cancer-Detector",
      modalOverview: "Aetheris brings computational pathology inspection into any standard browser with zero server GPU cost. By compressing a custom Center-Aware ResNet-34 neural network into a 20.76 MB WebAssembly module, it evaluates histopathology patches locally on the user's device and generates analytical Grad-CAM explainability maps in one pass.",
      metrics: [
        { value: "0.9998 AUC", label: "500-patch blind benchmark (4× TTA)" },
        { value: "100% Sens.", label: "204 true positives · 0 false negatives" },
        { value: "20.76 MB", label: "INT8 ONNX WebAssembly SIMD model" }
      ],
      howItWorks: [
        "Loads standard images or raw .tiff microscopy slides locally in the browser with 6× display clarity enhancement.",
        "Evaluates 4 rotated views (0°, 90°, 180°, 270°) through an INT8-quantized Center-Aware ResNet-34 network.",
        "Computes exact Layer-4 Grad-CAM spatial heatmaps to show which cellular structures drove the score.",
        "Pairs an interactive before/after optical split curtain with CSV batch auditing and a 3D nuclear biomarker explorer."
      ],
      validation: [
        "Blind 500-patch evaluation achieved 98.80% accuracy, 100.00% sensitivity, and 97.97% specificity.",
        "Custom 3×3 stride-1 stem + central 32×32 ROI dual pooling preserves fine nuclear detail lost by standard ResNet stems.",
        "Includes an exported 180-tree Wisconsin Breast Cancer Random Forest running instantaneously in WebGL 3D."
      ],
      stack: ["PyTorch", "ONNX Runtime Web", "WebAssembly SIMD", "ResNet-34", "Grad-CAM", "Plotly WebGL", "Hugging Face"]
    },
    {
      id: "marksecure",
      title: "MarkSecure Studio",
      outcomeBadge: "IEEE published · 5-sector seal",
      domain: "Digital Watermarking & Forensics",
      simpleSummary: "Protects certificates and media with invisible tamper-evident watermarks, pixel-edit heatmaps, and published IEEE research.",
      sceneType: "marksecure",
      liveUrl: "https://marksecurestudio.ai.studio/",
      repoUrl: "https://github.com/Sukuna-sama-code/vibe_coded_watermark_embedder_GAIStudio",
      secondaryLiveUrl: "https://github.com/Sukuna-sama-code/vibe_coded_watermark_embedder_GAIStudio/tree/main/public/research",
      secondaryLiveLabel: "Read IEEE Paper",
      modalOverview: "MarkSecure Studio is a client-side media authenticity suite built to protect credentials, certificates, and photography. It pairs content-aware visible watermarks and metallic foil seals with redundant invisible steganography, tamper heatmaps, and C2PA provenance manifests—supported by an IEEE conference paper and software copyright filings.",
      metrics: [
        { value: "5-Sector LSB", label: "Crop-resilient Web Worker payloads" },
        { value: "500-Row CSV", label: "High-speed batch ZIP issuance" },
        { value: "IEEE + IP", label: "ICCT manuscript & Form XIV filing" }
      ],
      howItWorks: [
        "Detects image edges and visual saliency to position visible watermarks, metallic foil shaders, and QR seals cleanly.",
        "Offloads 5-quadrant redundant steganographic encoding to background Web Workers so hidden ownership survives cropping.",
        "Runs built-in attack simulators testing survival against compression, cropping, and AI inpainting passes.",
        "Verifies suspect files using Error Level Analysis (ELA) pixel heatmaps and C2PA provenance inspection."
      ],
      validation: [
        "Published in an IEEE conference research paper alongside Indian Copyright Office Rule 70(5) / Form XIV software documentation.",
        "Accompanied by a bitstream-compatible Python, OpenCV, and MoviePy reference backend for desktop and video workflows.",
        "Includes 300 curated 4K photo and procedural certificate samples indexed via instant Ctrl+K search."
      ],
      stack: ["React 19", "TypeScript", "Web Workers", "Canvas Shaders", "C2PA", "Python", "OpenCV", "Streamlit"]
    },
    {
      id: "moematch",
      title: "MoeMatch",
      outcomeBadge: "19,956 titles · < 50ms speed",
      domain: "Hybrid ML Recommender",
      simpleSummary: "Blends plot, themes, and user ratings to recommend across nearly 20,000 anime titles in under 50 milliseconds on pure CPU.",
      sceneType: "moematch",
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
      id: "aster-auditor",
      title: "Google ADK Fact-Checker Backend",
      category: "ai",
      domain: "Python · Multi-Agent ADK",
      simpleSummary: "Cloud multi-agent service that decomposes AI drafts into atomic claims and verifies them via Google Search.",
      liveUrl: "https://asterslm.onrender.com",
      liveLabel: "Try in Aster v3.0",
      repoUrl: "https://github.com/Sukuna-sama-code/AsterSLM_Auditor_Backend",
      modalOverview: "The multi-agent verification backend behind Aster v3.0. Built with Google's Agent Development Kit (ADK), it pairs a Critic Agent and a Reviser Agent to audit language-model answers against live web search evidence before returning corrected responses.",
      metrics: [
        { value: "Critic + Reviser", label: "Sequential multi-agent workflow" },
        { value: "Live Search", label: "Built-in Google Search grounding" },
        { value: "Evaluated", label: "Pytest + ADK AgentEvaluator" }
      ],
      howItWorks: [
        "Accepts a question and an unverified LLM draft payload over its session API.",
        "Critic Agent isolates specific factual assertions and queries Google Search to verify accuracy.",
        "Produces an itemized verdict matrix flagging accurate, misleading, or false statements with sources.",
        "Reviser Agent rewrites inaccurate claims cleanly while preserving accurate context."
      ],
      validation: [
        "Supports dual deployment across Google Cloud Vertex AI Reasoning Engines and Gemini API.",
        "Validated with automated pytest integration tests and ADK AgentEvaluator benchmark suites."
      ],
      stack: ["Python 3.11", "Google ADK", "Vertex AI", "Gemini API", "Google Search", "Pytest", "uv"]
    },
    {
      id: "jjk-vision-studio",
      title: "Fine-Grained Character Vision Studio",
      category: "ai",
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
      id: "jjk-onnx-wasm",
      title: "Pure Browser ONNX ResNet-50",
      category: "research",
      domain: "ONNX INT8 · WebAssembly",
      isPrivate: true,
      simpleSummary: "Locally trained 64-class ResNet-50 quantized from 93 MB to 25 MB to run 100% inside browser WebAssembly with zero APIs.",
      liveUrl: "https://southeast-t693zdtll72.qoder.website",
      modalOverview: "A pure neural-network engineering benchmark running zero external AI APIs. Trained via transfer learning on 3,841 curated frames (filtered from 13,460 raw captures) and quantized to static INT8 QDQ ONNX for direct client-side WebAssembly inference.",
      metrics: [
        { value: "93 -> 25 MB", label: "Static INT8 QDQ quantization" },
        { value: "81.8% Top-5", label: "Held-out 391-frame test split" },
        { value: "100% Local", label: "Zero external inference APIs" }
      ],
      howItWorks: [
        "Deduplicated 13,460 raw character captures down to 3,841 clean show frames across train, val, and held-out test splits.",
        "Fine-tuned ResNet-50 in PyTorch using AdamW and cosine learning-rate decay.",
        "Calibrated static INT8 QDQ ONNX weights with parity verification for browser WebAssembly execution."
      ],
      validation: [
        "Retains 80.8% Top-5 accuracy in 25 MB browser WASM compared to 81.8% Top-5 in 93 MB server FP32.",
        "Documents negative experimental baselines (such as CLIP linear probing) transparently alongside full evaluation reports."
      ],
      stack: ["PyTorch", "ONNX Quantization", "ONNX Runtime Web", "TypeScript", "React"]
    },
    {
      id: "paws-whiskers",
      title: "Paws & Whiskers",
      category: "research",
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
