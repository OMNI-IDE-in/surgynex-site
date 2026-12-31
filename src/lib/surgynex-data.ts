import surgicalRoomImage from "@/assets/surgynex-hero.webp";
import spineVisualImage from "@/assets/surgynex-spine-visual.webp";
import spineCinematicBoneImage from "@/assets/spine-cinematic-bone.webp";
import spinePedicleScrewsImage from "@/assets/spine-pedicle-screws.webp";
import clinicalHeroImage from "@/assets/cero-clinical-hero.webp";
import liveImg from "@/assets/livecarmstreamer.webp";
import xvrImg from "@/assets/xvr.webp";
import workstationImg from "@/assets/workstation_ui.webp";
import drocImg from "@/assets/omni-cero-droc.webp";
import quantumJndV7ProofImg from "@/assets/quantum-jnd-v7-proof.webp";
import spineProofImg from "@/assets/symphony-v3-spine-proof.webp";
import flfsStitchProofImg from "@/assets/flfs-panoramic-stitching-proof.webp";
import ctMprSliceImg from "@/assets/ct_mpr_slice.webp";
import fluoroRadiographImg from "@/assets/fluoro_radiograph.webp";

// Research — Axial & 3D GPU Spine/Knee Proofs
import lumbar512Img from "@/assets/research/omnispine-gpu-lumbar-512.webp";
import lumbarScrewsImg from "@/assets/research/omnispine-gpu-lumbar-screws.webp";
import knee512Img from "@/assets/research/omnispine-gpu-knee-512.webp";
import kneeIvoryImg from "@/assets/research/omnispine-gpu-knee-ivory.webp";
import lumbar198AxialImg from "@/assets/research/omnispine-lumbar-198-axial.png";
import siemensAxialImg from "@/assets/research/omnispine-siemens-axial.webp";
import siemens135Img from "@/assets/research/omnispine-siemens-135deg.webp";
import planmeca3dVrtImg from "@/assets/research/omnispine-planmeca-3d-vrt.webp";

// Research — 3D CBCT Cinematic VRT
import vrtLumbosacral from "@/assets/research/vrt_v2_lumbosacral.webp";
import vrtPureLumbar from "@/assets/research/vrt_v2_pure_lumbar_L1_L5.webp";
import vrtThoracicRibs from "@/assets/research/vrt_v2_thoracic_ribs.webp";
import vrtScrewScout from "@/assets/research/vrt_v2_screw_scout.webp";

// Research — V7 ClearView & TrueTissue Clinical Cohort
import hold36Raw from "@/assets/research/hold36-raw.webp";
import hold36Mono from "@/assets/research/hold36-mono.webp";
import hold36Color from "@/assets/research/hold36-color.webp";
import hold1Raw from "@/assets/research/hold1-raw.webp";
import hold1Mono from "@/assets/research/hold1-mono.webp";
import hold1Color from "@/assets/research/hold1-color.webp";
import hold17Raw from "@/assets/research/hold17-raw.webp";
import hold17Mono from "@/assets/research/hold17-mono.webp";
import hold17Color from "@/assets/research/hold17-color.webp";
import hold6Raw from "@/assets/research/hold6-raw.webp";
import hold6Mono from "@/assets/research/hold6-mono.webp";
import hold6Color from "@/assets/research/hold6-color.webp";

export {
  surgicalRoomImage,
  spineVisualImage,
  spineCinematicBoneImage,
  spinePedicleScrewsImage,
  clinicalHeroImage,
  liveImg,
  xvrImg,
  workstationImg,
  drocImg,
  quantumJndV7ProofImg,
  spineProofImg,
  flfsStitchProofImg,
  ctMprSliceImg,
  fluoroRadiographImg,
  lumbar512Img,
  lumbarScrewsImg,
  knee512Img,
  kneeIvoryImg,
  lumbar198AxialImg,
  siemensAxialImg,
  siemens135Img,
  planmeca3dVrtImg,
  vrtLumbosacral,
  vrtPureLumbar,
  vrtThoracicRibs,
  vrtScrewScout,
};

export interface SurgynexProduct {
  id: "robotics" | "xvr" | "live" | "droc";
  num: string;
  tier: string;
  name: string;
  subtitle: string;
  category: string;
  image: string;
  secondaryImage?: string;
  badge: string;
  isFlagship?: boolean;
  filename?: string;
  fileSize?: string;
  download?: string;
  description: string;
  short: string;
  keyMetrics: Array<{ value: string; label: string; detail: string }>;
  highlights: string[];
  features: Array<{ title: string; description: string }>;
  specs: Record<string, string>;
}

export const surgynexProducts: SurgynexProduct[] = [
  {
    id: "robotics",
    num: "01",
    tier: "FLAGSHIP #1 · SOVEREIGN EDITION",
    name: "SURGYNEX SPINE ROBOTICS",
    subtitle: "Spine Surgical Navigation with 6-DOF Robotic Arm Guidance",
    category: "Robotic Spine Navigation & Trajectory Execution",
    image: surgicalRoomImage,
    secondaryImage: spineVisualImage,
    badge: "Flagship #1 · Robotic Spine Platform",
    isFlagship: true,
    description:
      "Our #1 flagship platform. Surgynex Spine Robotics unites intraoperative 2D-to-3D axial spine reconstruction, real-time 6-DOF surgical navigation, and a rigid 6-axis collaborative robotic arm into one cohesive, surgeon-commanded workflow—delivering sub-millimeter pedicle screw trajectory lock without preoperative CT scans.",
    short: "Navigation refined. Robotic guidance, reimagined.",
    keyMetrics: [
      {
        value: "< 0.5 mm",
        label: "Robotic Trajectory Precision",
        detail: "6-DOF active end-effector stabilization",
      },
      {
        value: "ZERO CT",
        label: "2D C-Arm → 3D Axial Spine",
        detail: "512×512×320 volume in 0.64 s GPU",
      },
      {
        value: "< 18 ms",
        label: "Real-Time Pose Registration",
        detail: "Continuous vertebral & tool tracking",
      },
      {
        value: "120+ FPS",
        label: "Cinematic 3D Spine Viewport",
        detail: "Translucent cortical & canal visualization",
      },
    ],
    highlights: [
      "Unified 3-in-1 Architecture: Intraoperative 2D-to-3D Imaging + Stereotactic Navigation + 6-DOF Robotic Arm Guidance",
      "CT-Free Pedicle Planning: Converts standard 2D C-arm sweeps directly into 0.68 mm Axial CT slices and 512³ 3D models",
      "Surgeon-Led Active Robotic End-Effector: Rigid drill guide alignment along planned L1–S1, thoracic, and cervical trajectories",
      "Bilateral Canal & Cortical Breach Protection: Real-time respiration compensation and force-torque boundary lock",
      "Universal C-Arm Integration: Operates seamlessly with existing Siemens, GE, Philips, and Ziehm mobile C-arms",
      "100% Offline Operating Room Sovereignty: Zero cloud dependency, zero telemetry, cryptographically node-locked",
    ],
    features: [
      {
        title: "6-DOF Precision Robotic Arm",
        description:
          "High-rigidity surgical robotic arm with sub-0.5 mm mechanical repeatability and optical/neural closed-loop feedback, positioning the cannulated drill guide directly on the planned pedicle vector.",
      },
      {
        title: "SurgynexSpine™ 2D-to-3D Axial Engine",
        description:
          "Eliminates mandatory preoperative CT scans and expensive O-arm gantries by reconstructing 512×512×320 axial slices and 120 FPS translucent 3D spine models from standard rotating 2D C-arm X-rays.",
      },
      {
        title: "Closed-Loop Intraoperative Verification",
        description:
          "Fuses live fluoroscopy projections and 60 Hz 6-DOF optical/neural tracking in under 18 ms to verify bilateral screw seating and spinal canal clearance before the patient leaves the table.",
      },
    ],
    specs: {
      "Robotic Kinematics": "6-DOF Collaborative Surgical Arm with Force-Torque Haptic Boundary Lock",
      "Mechanical Repeatability": "< 0.5 mm Trajectory Alignment · ±0.1° Angular Lock",
      "3D Imaging Engine": "SurgynexSpine™ 512×512×320 Axial & Cinematic 3D from 2D C-Arm X-Rays (0.64 s GPU)",
      "Navigation Latency": "< 18 ms Neural 2D/3D Pose Solver + 60 Hz 6-DOF Optical Tool Verification",
      "Spinal Indications": "Cervical, Thoracic, Lumbar & Sacral (L1–S1) Pedicle Screw Fixation, MIS Fusion, Deformity & Trauma",
      "C-Arm Compatibility": "Siemens Healthineers (Cios), GE Healthcare (OEC), Philips (Zenition/Veradius), Ziehm (Vision)",
      "DICOM Conformance": "16-Bit CT DICOM Series Export, Port 11112 PACS C-STORE, Modality Worklist (MWL)",
      "Security & Licensing": "100% Offline Sovereign Architecture · Ed25519 Hardware Node-Locked Cryptography",
    },
  },
  {
    id: "xvr",
    num: "02",
    tier: "DIVISION II · NEURAL 3D NAVIGATION",
    name: "SURGYNEX XVR",
    subtitle: "3D X-Ray Volume Registration Surgical Navigation Workstation",
    category: "3D XVR Surgical Navigation",
    image: xvrImg,
    secondaryImage: workstationImg,
    badge: "Neural 2D/3D Registration",
    description:
      "Connect the intraoperative image directly to the patient's 3D anatomy. Surgynex XVR (X-ray Volume Registration) neural pose estimation aligns live 2D C-arm fluoroscopy frames with 3D CT/MRI volumes for sub-millimeter surgical guidance—with or without external optical camera carts.",
    short: "Sub-millimeter 3D spine guidance from the C-arm you already own.",
    keyMetrics: [
      {
        value: "< 0.8 mm",
        label: "Mean Target Error (MTRE)",
        detail: "Sub-millimeter anatomical registration",
      },
      {
        value: "< 18 ms",
        label: "Neural Pose Latency",
        detail: "Real-time 6-DOF spatial solver",
      },
      {
        value: "6-DOF",
        label: "Volumetric Alignment",
        detail: "Automatic LAO/RAO & cranial/caudal",
      },
      {
        value: "60 Hz",
        label: "Hybrid Tracking Support",
        detail: "Tracker-free neural + ArUco/ChArUco",
      },
    ],
    highlights: [
      "Neural 2D/3D registration fusing live 2D C-arm fluoroscopy with 3D volumetric CT/MRI anatomy",
      "Sub-millimeter target accuracy: Mean Target Registration Error (MTRE) < 0.8 mm (verified at 0.74 mm)",
      "Sub-18 ms deep anatomical pose estimation latency on standard AVX2 workstation CPUs",
      "Tracker-free guidance mode: zero line-of-sight camera blocks or bulky fiducial arrays required",
      "Automatic LAO/RAO and cranial/caudal C-arm gantry angle real-time readouts",
      "Direct integration with Surgynex Spine Robotics for automated robotic trajectory handoff",
    ],
    features: [
      {
        title: "Deep Anatomical Pose Solver",
        description:
          "Estimates the 6-DOF spatial transformation between the C-arm X-ray beam and 3D volumetric spinal anatomy in under 18 ms per frame.",
      },
      {
        title: "Preoperative & Intraoperative 3D Fusion",
        description:
          "Loads DICOM CT/MRI series or SurgynexSpine™ 3D volumes with cinematic volume rendering, multi-planar reconstruction (MPR), and automatic vertebral landmark matching.",
      },
      {
        title: "Sub-Millimeter Real-Time Guidance",
        description:
          "Guides pedicle screw placement, orthopedic trauma reduction, and joint reconstruction using standard fluoroscopy without expensive optical tracking towers.",
      },
    ],
    specs: {
      "Target Accuracy": "< 0.8 mm MTRE (Mean Target Registration Error · Verified 0.74 mm)",
      "Inference Latency": "< 18 ms per frame (AVX2 CPU / GPU accelerated)",
      "Registration Modality": "Neural 2D fluoroscopy to 3D CT/MRI volumetric registration (6-DOF)",
      "Optical Tracking Engine": "Surgynex_OpticalTracker (60 Hz 6-DOF ArUco / ChArUco passive rigid bodies)",
      "System Requirements": "Windows 10/11 64-bit, 16 GB RAM recommended for 3D CT volumes, AVX2 CPU",
      "Licensing": "Ed25519 node-locked on-device activation, zero cloud connection",
    },
  },
  {
    id: "live",
    num: "03",
    tier: "DIVISION III · INTRAOPERATIVE FLUOROSCOPY",
    name: "SURGYNEX LIVE",
    subtitle: "30 FPS Live C-Arm Fluoroscopy, Real-Time DSA & Vascular Roadmapping",
    category: "Live Fluoroscopy & DSA Video Station",
    image: liveImg,
    secondaryImage: fluoroRadiographImg,
    badge: "Real-Time 30 FPS Workstation",
    filename: "Surgynex_Live_Setup.exe",
    fileSize: "~195 MB",
    download:
      "https://github.com/OMNI-IDE-in/omni-cero-releases/releases/download/v2/Surgynex_Live_Setup.exe",
    description:
      "Bring any surgical C-arm in your operating suite into the Surgynex ecosystem. Seamless 30 FPS fluoroscopy capture via plug-and-play USB/SDI capture hardware, equipped with real-time Digital Subtraction Angiography (DSA), vascular roadmapping, ClearView V7 enhancement, and a sterile table-side tablet console.",
    short: "Every surgical frame. Enhanced in real time at 30 FPS.",
    keyMetrics: [
      {
        value: "30 FPS",
        label: "Uncompressed Cine Stream",
        detail: "Sub-frame latency (< 8 ms SDI / UVC)",
      },
      {
        value: "+33.5%",
        label: "ClearView V7 SNR Gain",
        detail: "Real-time scanline & grid suppression",
      },
      {
        value: "LIVE DSA",
        label: "Motion-Corrected Subtraction",
        detail: "Automated peak opacification lock",
      },
      {
        value: "QR SYNC",
        label: "Sterile Tablet Console",
        detail: "Offline local WebSocket pairing",
      },
    ],
    highlights: [
      "Real-time Digital Subtraction Angiography (DSA) with motion-corrected mask subtraction at 30 FPS",
      "Vascular roadmapping with automatic peak contrast opacification tracking for catheter & spine guidance",
      "Powered by ClearView & TrueTissue V7: +33.5% SNR gain and 2× PAL scanline artifact reduction",
      "Zero-install sterile table-side tablet console via QR code over private offline WebSocket LAN",
      "Last-Image Hold (LIH), 30 FPS cine loop replay, 3D MPR viewer, and 16-bit DICOM Part 10 XA capture",
      "Universal C-arm compatibility: Siemens Healthineers, GE Healthcare, Philips, and Ziehm Imaging",
    ],
    features: [
      {
        title: "Live C-Arm Capture & 30 FPS Cine",
        description:
          "Plug-and-play USB 3.0 UVC and Blackmagic SDI capture buffers intraoperative fluoroscopy at 30 FPS with zero dropped frames.",
      },
      {
        title: "Real-Time DSA & Vascular Roadmapping",
        description:
          "Instant subtraction angiograms with automated peak contrast tracing for spine, vascular, endovascular, and interventional procedures.",
      },
      {
        title: "Sterile Table-Side Tablet Console",
        description:
          "Scan a QR code on an iPad or Android tablet inside a sterile sleeve to control cine loops, playback, and V7 presets over local LAN—zero internet required.",
      },
    ],
    specs: {
      "Supported C-Arms": "Siemens Healthineers, GE Healthcare, Philips Healthcare, Ziehm Imaging",
      "Video Ingestion": "USB 3.0 / 3.2 UVC & PCIe DeckLink SDI via HDMI, DVI-D, 3G/12G-SDI, BNC, RCA",
      "Stream Performance": "30 FPS steady-state, < 8 ms sub-frame presentation latency",
      "Included Workstation": "Surgynex Live Streamer + Intraoperative PACS & 3D MPR + Bundled DICOM Viewer",
      "Licensing": "Ed25519 node-locked, perpetual, 100% offline",
    },
  },
  {
    id: "droc",
    num: "04",
    tier: "DIVISION IV · MULTI-BRAND DIGITAL RADIOGRAPHY",
    name: "SURGYNEX DROC",
    subtitle: "Universal Multi-Brand Digital Radiography Acquisition & Symphony™ v3.0 Engine",
    category: "Digital Radiography Acquisition",
    image: drocImg,
    secondaryImage: spineProofImg,
    badge: "India's First Multi-Brand DROC",
    filename: "Surgynex_DROC_Production_Setup.exe",
    fileSize: "~149 MB",
    download:
      "https://github.com/OMNI-IDE-in/surgynex-site/releases/download/v2.0/Surgynex_DROC_Production_Setup.exe",
    description:
      "One unified acquisition platform. A universe of flat-panel detectors. Surgynex DROC connects 11 global flat-panel detector manufacturers, 4 high-frequency X-ray generator series, and 4 DICOM dry laser film imager brands with Symphony™ v3.0 multi-scale metal-halo elimination and FLFS full-spine panoramic auto-stitching.",
    short: "Digital radiography acquisition and full-spine stitching, completely unified.",
    keyMetrics: [
      {
        value: "11 Brands",
        label: "Native FPD SDK Integration",
        detail: "Varex, iRay, Vieworks, Canon & more",
      },
      {
        value: "0.02%",
        label: "Metal Implant Halo Overshoot",
        detail: "99.9% halo elimination (Symphony™ v3)",
      },
      {
        value: "+78% CNR",
        label: "Contrast-to-Noise Boost",
        detail: "-72.3% quantum mottle reduction",
      },
      {
        value: "FLFS",
        label: "Full-Spine Auto-Stitching",
        detail: "Zero-seam scoliosis Cobb & leg tools",
      },
    ],
    highlights: [
      "Compatible with 11 global flat-panel detector manufacturers + Reference 16-bit QA Simulator",
      "Symphony™ v3.0 Multi-Scale Processing: Reduces step-edge metal implant halos from 35.2% to 0.02%",
      "Full-Spine & Long-Leg (FLFS) Panoramic Auto-Stitching with sub-pixel registration and Cobb angle tools",
      "High-Frequency X-Ray Generator Control: CPI, Sedecal, Gulmay, Poskom + Virtual Anode HU Tracker",
      "DICOM Dry Laser Print Management SCU: Fuji DryPix, Carestream DryView, Agfa Drystar, Sony FilmStation",
      "Direct DLL & SDK architecture: XISL.dll, IRayFpdSys.dll, EVS_SDK, vivix.net, PX_API.dll",
    ],
    features: [
      {
        title: "11-Brand Detector SDK Integration",
        description:
          "Direct driver and native SDK integration for Varex Imaging, iRay Technology, Vieworks, DRTECH, Rayence, CareRay, Teledyne DALSA, Canon Medical, Carestream, Thales Group, and PIXXGEN detectors.",
      },
      {
        title: "Symphony™ v3.0 & FLFS Spine Stitching",
        description:
          "Bounded non-linear rational contrast enhancement eliminates metal screw halos while multi-band Laplacian feathering stitches 3-segment full-spine radiographs with zero visible seam.",
      },
      {
        title: "Unified Generator Console & DICOM Print SCU",
        description:
          "Synchronizes kVp, mA, ms, and thermal anode heat units across CPI, Sedecal, Gulmay, and Poskom generators, with native Port 11112 PACS C-STORE and dry laser film printing.",
      },
    ],
    specs: {
      "Supported Detectors":
        "11 Brands: Varex, iRay, Vieworks, DRTECH, Rayence, CareRay, Teledyne DALSA, Canon, Carestream, Thales, PIXXGEN (+ Ref Lab 1024 Simulator)",
      "X-Ray Generators":
        "CPI (Indico/Rad-X), Sedecal (Neomed/SHF), Gulmay (CP), Poskom (PXM/EcoTron), Virtual Anode HU Tracker",
      "DICOM Film Imagers": "Fuji DryPix, Carestream DryView, Agfa Drystar, Sony FilmStation",
      "Image Processing":
        "Symphony™ v3.0 (0.02% halo overshoot, +78% CNR) & FLFS Full-Spine / Long-Leg Panoramic Auto-Stitching",
      "Platform & Hardware": "Windows 10 / 11 (64-bit), 4 GB RAM min (8 GB rec), Intel/AMD AVX2 CPU",
      "Hospital PACS":
        "Port 11112: GE Centricity, Philips IntelliSpace, Siemens syngo.plaza, Orthanc, dcm4chee",
      "Licensing": "Ed25519 node-locked hardware activation (100% offline)",
    },
  },
];

// ============================================================================
// RESEARCH LAB DATA — 3 FLAGSHIP PROGRAMS
// ============================================================================

export interface AxialProof {
  id: string;
  badge: string;
  source: string;
  title: string;
  metrics: string;
  summary: string;
  image: string;
}

export const SURGYNEX_SPINE_PROOFS: AxialProof[] = [
  {
    id: "lumbar-512",
    badge: "Lumbar Spine 3D · 01",
    source: "Motorized C-Arm Lumbar L1–L5 (198° Sweep)",
    title: "512³ Lumbar Spine Cinematic 3D",
    metrics: "512×512×320 Volume in 0.64 s · 106.8–134.3 FPS Interactive 3D · 0.897 SSIM",
    summary:
      "Full 512×512×320 lumbar spine reconstruction directly from 2D motorized C-arm X-rays with zero preoperative CT. Delivers photorealistic cortical bone and soft-tissue separation at over 120 FPS for robotic trajectory planning.",
    image: lumbar512Img,
  },
  {
    id: "lumbar-screws",
    badge: "Robotic Pedicle Guidance · 02",
    source: "Lumbar L1–L5 Pedicle Screw Visualization",
    title: "Translucent Pedicle & Robotic Screw Trajectory 3D",
    metrics: "0.064 mm Surface Accuracy · 339.8 FPS Surgical Mesh · Zero Pre-Op CT",
    summary:
      "Translucent cortical rendering reveals bilateral pedicle screw trajectories and vertebral canal clearance directly from 2D C-arm spins for intraoperative robotic arm alignment and verification.",
    image: lumbarScrewsImg,
  },
  {
    id: "knee-512",
    badge: "Real 100 kV Knee 3D · 03",
    source: "Real 100 kV / 80 mAs Physical Bone Scanner (210°)",
    title: "512³ Real 100 kV Knee Joint Cinematic 3D",
    metrics: "512×512×320 Volume in 1.19 s · 124.6 FPS Interactive 3D · 0.50 mm Voxel",
    summary:
      "Direct 3D reconstruction from 500 raw 100 kV physical 2D X-ray projections of a human knee joint (femur, patella, tibia, fibula) with crisp articular margins and zero CT input.",
    image: knee512Img,
  },
  {
    id: "knee-ivory",
    badge: "Cortical Surface 3D · 04",
    source: "Real 100 kV Physical Bone · Pure Cortical Mode",
    title: "Pure Ivory Cortical Surface 3D",
    metrics: "0.68 mm Axial Resolution · 337.9 FPS Surgical Mesh · 0.064 mm Smoothness",
    summary:
      "High-contrast cortical bone surface extraction resolves fine joint anatomy, patella boundaries, and sub-millimeter bone contours without double-edge blurring.",
    image: kneeIvoryImg,
  },
];

export const SURGYNEX_SPINE_SCORECARD = [
  {
    mode: "Naive 198° (Uncompensated)",
    shots: "160",
    baseline: "0.204 / 14.6 dB",
    surgynex: "— (Baseline)",
    verdict: "Smeared double walls — unsafe for navigation",
  },
  {
    mode: "198° Complete Short-Scan",
    shots: "160",
    baseline: "0.897* / 23.8 dB",
    surgynex: "0.892–0.897 / 23.8 dB",
    verdict: "4.4× clarity jump (0.64 s GPU)",
  },
  {
    mode: "165° Compact C-Arm Arc",
    shots: "132",
    baseline: "0.736 / 22.3 dB",
    surgynex: "0.781 (+4.5% SSIM)",
    verdict: "Crisp pedicles & closed anterior wall",
  },
  {
    mode: "135° Limited-Angle Arc",
    shots: "108",
    baseline: "0.580 / 19.1 dB",
    surgynex: "0.718 (+13.8% SSIM)",
    verdict: "Closes missing anterior cortex (1.32 s GPU)",
  },
  {
    mode: "120° Severe Limited-Angle Arc",
    shots: "96",
    baseline: "0.535 / 18.6 dB",
    surgynex: "0.671 (+13.6% SSIM)",
    verdict: "Recovers vertebral ring & spinal canal",
  },
];

export const SURGYNEX_SPINE_BARRIERS = [
  {
    num: "01",
    title: "Non-Isocentric Orbit & Mechanical Gravity Sag (±6 to ±10 mm)",
    desc: "Open mobile C-arms flex under gravity during orbital rotation. SurgynexSpine™ locks each projection to sub-pixel calibrated 3D geometry so rays converge sharply on true cortical bone boundaries.",
  },
  {
    num: "02",
    title: "Automatic Exposure Control (AEC) & Truncated Lateral Torsos",
    desc: "As a C-arm sweeps from AP to Lateral, exposure jumps dynamically while the patient's abdomen fills the detector. SurgynexSpine™ tracks true beam reference without mistaking soft tissue for air.",
  },
  {
    num: "03",
    title: "Edge-On Operating Table Rail Photon Starvation",
    desc: "When a C-arm shoots edge-on through dense OT table rails, detector counts drop near zero. SurgynexSpine™ automatically detects and heals photon-starved projections prior to 3D volume formation.",
  },
  {
    num: "04",
    title: "Real Physical Compton Scatter & Polychromatic Beam Hardening",
    desc: "Wide cone-beam geometry generates heavy scatter haze and energy hardening through dense vertebrae. SurgynexSpine™ performs physics-based scatter suppression and linearization.",
  },
  {
    num: "05",
    title: "Limited-Angle Table Clearance (120°–165° Arcs)",
    desc: "When OT table rails restrict orbital sweeps below the 190°–200° short-scan threshold, SurgynexSpine™ engages an edge-preserving solver that closes missing cortical walls without AI hallucination.",
  },
];

export interface CinematicRender {
  id: string;
  region: string;
  badge: string;
  title: string;
  metrics: string;
  summary: string;
  image: string;
}

export const SURGYNEX_CBCT_RENDERS: CinematicRender[] = [
  {
    id: "knee-joint",
    region: "Femur · Patella · Tibia & Fibula",
    badge: "3D Cinematic Bone & Cartilage · 01",
    title: "Real 100 kV Knee Joint (Cinematic 3D)",
    metrics: "512×512×320 Volume · 0.50 mm Voxel · 124.6 FPS Interactive 3D",
    summary:
      "Direct 3D reconstruction from 500 raw 100 kV / 80 mAs physical 2D X-ray projections of a human knee joint, resolving crisp cortical bone, articular cartilage margins, and patellofemoral geometry with zero preoperative CT.",
    image: vrtLumbosacral,
  },
  {
    id: "pure-lumbar",
    region: "L1 – L5 (Zero Pelvis)",
    badge: "3D Cinematic VRT · 02",
    title: "Pure Lumbar Spine",
    metrics: "PSNR: 34.28 dB (+10.72 dB) · SSIM: 0.7025",
    summary:
      "Demonstrates anatomy-agnostic 3D reconstruction across isolated lumbar segments without anatomical shape memorization or per-region tuning.",
    image: vrtPureLumbar,
  },
  {
    id: "thoracic-ribs",
    region: "T3 – T10 & Posterior Ribcage",
    badge: "3D Cinematic VRT · 03",
    title: "Thoracic Spine & Ribcage",
    metrics: "PSNR: 30.36 dB (+16.92 dB) · SSIM: 0.7901",
    summary:
      "Resolves complex overlapping ribcage and thoracic vertebral anatomy with clean cortical bone separation at 1.11 mm isotropic resolution.",
    image: vrtThoracicRibs,
  },
  {
    id: "screw-scout",
    region: "Bilateral L5 Pedicle Screws",
    badge: "3D Screw-Scout · 04",
    title: "Titanium Implant & Canal Clarity",
    metrics: "Canal Clarity: +2.24 dB (13.65 → 15.90 dB)",
    summary:
      "Suppresses dense titanium starburst streaks across the spinal canal, enabling clear intraoperative verification of bilateral robotic screw seating.",
    image: vrtScrewScout,
  },
];

export const SURGYNEX_CBCT_SCORECARD = [
  {
    scenario: "1. Extreme Gravity Sag (±8.5 mm, ±3°)",
    baseline: "18.67 dB | 0.1195 SSIM",
    peak: "32.58 dB | 0.7299 SSIM",
    outcome: "0.1165 px residual (3.199 mm 3D)",
  },
  {
    scenario: "2. Ultra-Low-Dose (3× Noise)",
    baseline: "23.93 dB | 0.4021 SSIM",
    peak: "26.24 dB | 0.5169 SSIM",
    outcome: "+2.31 dB | +0.115 SSIM",
  },
  {
    scenario: "3. Sparse-View Spin (44 Shots)",
    baseline: "18.76 dB | 0.0904 SSIM",
    peak: "27.83 dB | 0.6043 SSIM",
    outcome: "+9.07 dB (-63% Radiation Dose)",
  },
  {
    scenario: "4. Compact C-Arm (165° Arc)",
    baseline: "19.30 dB | 0.1001 SSIM",
    peak: "26.08 dB | 0.3852 SSIM",
    outcome: "+6.78 dB | +0.285 SSIM",
  },
  {
    scenario: "5. Mid-Spin Wobble (Unfixtured)",
    baseline: "0.5557 Raw SSIM",
    peak: "0.5850 Self-Calibrated",
    outcome: "+6.8% Edge Sharpness",
  },
];

export interface ClinicalCaseV7 {
  id: string;
  title: string;
  anatomy: string;
  desc: string;
  raw: string;
  mono: string;
  color: string;
}

export const SURGYNEX_V7_CASES: ClinicalCaseV7[] = [
  {
    id: "Hold36",
    title: "AP Lumbar Instrumentation",
    anatomy: "Lumbar Spine · Pedicle Screws",
    desc: "Removes 2-row PAL scanlines and reveals crisp pedicle screws and vertebral trabeculae.",
    raw: hold36Raw,
    mono: hold36Mono,
    color: hold36Color,
  },
  {
    id: "Hold1",
    title: "Diagonal Grid Interference",
    anatomy: "Orthopedic · Anti-Scatter Grid",
    desc: "Eliminates anti-scatter grid moiré while preserving surgical pointer and screw geometry.",
    raw: hold1Raw,
    mono: hold1Mono,
    color: hold1Color,
  },
  {
    id: "Hold17",
    title: "AP Kyphoplasty Cannulas",
    anatomy: "Vertebral Augmentation · PMMA",
    desc: "Preserves 100% continuous straight needles, PMMA cement, and vertebral endplates.",
    raw: hold17Raw,
    mono: hold17Mono,
    color: hold17Color,
  },
  {
    id: "Hold6",
    title: "Iliac Crest & Lumbar Spine",
    anatomy: "Pelvic & Lumbar · Soft Tissue",
    desc: "Recovers deep trabecular architecture and clean soft-tissue separation.",
    raw: hold6Raw,
    mono: hold6Mono,
    color: hold6Color,
  },
];

// ============================================================================
// UNIVERSAL HARDWARE COMPATIBILITY ECOSYSTEM
// ============================================================================

export interface Detector {
  name: string;
  category: string;
  models: string[];
  integration: string;
  protocol?: string;
}

export const detectors: Detector[] = [
  {
    name: "Varex Imaging / PerkinElmer",
    category: "Amorphous Silicon & CMOS",
    models: [
      "PaxScan 4336Wv",
      "PaxScan 4343CB",
      "PaxScan 3030X",
      "PaxScan 2520DX",
      "PaxScan 4343RC",
    ],
    integration: "XISL.dll, gbif64.dll, Acq.h (Native C++ / C# P/Invoke)",
    protocol: "Gigabit Ethernet / Optical Fiber direct DMA",
  },
  {
    name: "iRay Technology",
    category: "Wireless & Tethered FPD",
    models: ["Mars 1417V", "Mars 1717V", "Venu 1717X", "Venu 1417X", "Jupi 1012X"],
    integration: "IRayFpdSys.dll, IRayCmdDef.h, iSync+ AED",
    protocol: "GenICam GigE UDP (:28000) & AP Wi-Fi Direct",
  },
  {
    name: "Vieworks",
    category: "Direct Deposited CsI",
    models: ["VIVIX-S 1417N", "VIVIX-S 1717N", "VIVIX-S 4343N", "VIVIX-S 2530VW Wireless"],
    integration: "Vieworks.vivix.net.dll, Anytime AED",
    protocol: "Inside AP interface & high-speed wired Ethernet",
  },
  {
    name: "DRTECH Corporation",
    category: "Dual AED & Mammography",
    models: ["EVS 3643", "EVS 4343", "RoseM 2430 Mammo", "Extremis 1012", "EVS 2430"],
    integration: "EVS_SDK_x64.dll, EVS_SDK.dll, ECali1 calibration engine",
    protocol: "Hardware Lossless Compression & Dual AED sync",
  },
  {
    name: "Rayence",
    category: "Carbon Fiber Cassette-Sized",
    models: ["Xmaru 1417WCA", "Rayence 1717SCC", "1417WCC Wireless", "1012WCC", "1717SGC"],
    integration: "Xmaru SDK, Open Mellzi socket protocol",
    protocol: "Cassette-size retrofitting & high-sensitivity CsI",
  },
  {
    name: "CareRay",
    category: "Direct-Growth Needle CsI",
    models: ["CareView 1500L", "CareView 1800L", "CareView 750M"],
    integration: "CareRay OEM API, CareView SDK protocol",
    protocol: "Ultra-low dose needle-structured CsI imaging",
  },
  {
    name: "Teledyne DALSA",
    category: "CMOS Intraoperative & NDT",
    models: ["Rad-icon 2022 CMOS", "Rad-icon 2055 CMOS", "Xineos-2329", "Shad-o-Box 6K HS"],
    integration: "DALSA Sapera LT, iBEX C++ FPD Plugin",
    protocol: "High-resolution 49.5 µm pixel pitch & 30 FPS CMOS",
  },
  {
    name: "Canon Medical",
    category: "Lightweight High-DQE Wireless",
    models: [
      "CXDI-701C Wireless",
      "CXDI-801C Wireless",
      "CXDI-401C Compact",
      "CXDI-710C Wireless",
    ],
    integration: "Canon CXDI acquisition protocol profile",
    protocol: "Ultra-lightweight IPX6 water resistance profile",
  },
  {
    name: "Carestream Health",
    category: "Cesium Iodide Wireless Cassette",
    models: [
      "DRX-Plus 3543",
      "DRX-Plus 4343",
      "DRX-Core 3543",
      "DRX-L Detector (Long Length)",
    ],
    integration: "Carestream DRX interface profile",
    protocol: "Modular battery & rapid single-exposure long-bone",
  },
  {
    name: "Thales Group",
    category: "Dynamic RF & Digital Radiography",
    models: ["Pixium Portable 3543", "Pixium 4343", "Pixium RF 4343"],
    integration: "Pixium AED interface profile, Thales FPD Driver",
    protocol: "Dual-mode fluoroscopy and radiographic acquisition",
  },
  {
    name: "PIXXGEN Corporation (South Korea)",
    category: "Cesium Iodide (CsI) Flat-Panel Detector",
    models: ["PRUDENT Series 1717", "PRUDENT Series 1417"],
    integration: "PIXXGEN SDK (PX_API.dll), Native C++ / C# API",
    protocol: "Gigabit Ethernet & Wireless AP / Real-time AED sync",
  },
  {
    name: "SurgynexRef Lab 1024",
    category: "Calibrated In-Engine Reference Synthetic FPD",
    models: ["SurgynexRef 1024 Physical QA Simulator"],
    integration: "In-engine 16-bit physical simulator engine",
    protocol: "100% offline QA, pipeline testing & dry-run validation",
  },
];

export interface Generator {
  name: string;
  series: string[];
  interface: string;
  notes: string;
}

export const generators: Generator[] = [
  {
    name: "CPI (Communications & Power Industries)",
    series: ["Indico 100 Series", "Rad-X Series", "CMP 200 / CMP 200 DR"],
    interface: "RS-232 Serial / TCP Protocol",
    notes: "Full anatomical program (APR) parameter sync with kV/mA/ms interlock handshake.",
  },
  {
    name: "Sedecal",
    series: ["Neomed Series", "SHF Series (SHF-310, SHF-510)"],
    interface: "Sedecal High-Frequency Generator Protocol (CAN / RS-232)",
    notes: "High-frequency precision power curve control with automatic exposure interlock.",
  },
  {
    name: "Gulmay",
    series: ["CP Series", "Medical HF Series (CP160, CP225)"],
    interface: "Gulmay C++ Native Generator Driver",
    notes: "Industrial and medical high-voltage continuous & pulsed generation control.",
  },
  {
    name: "Poskom",
    series: ["PXM Series (PXM-20BT, PXM-40BT)", "EcoTron Series"],
    interface: "Poskom RS-232 / TTL Interlock Handshake",
    notes: "Portable and battery-powered mobile radiographic generator coordination.",
  },
  {
    name: "Surgynex Virtual Generator",
    series: ["120 kVp / 250 mA Virtual Anode Controller"],
    interface: "Integrated Real-Time Anode Heat Unit (HU) Tracker",
    notes: "Built-in thermal dissipation simulator for zero-radiation workstation QA.",
  },
];

export interface FilmImager {
  name: string;
  models: string[];
  protocol: string;
  formats: string[];
}

export const filmImagers: FilmImager[] = [
  {
    name: "Fuji Medical",
    models: ["DryPix 4000", "DryPix 7000", "DryPix Smart", "DryPix Edge"],
    protocol: "DICOM Basic Grayscale Print Management SCU",
    formats: ["14x17 in", "11x14 in", "10x12 in", "8x10 in"],
  },
  {
    name: "Carestream / Kodak",
    models: ["DryView 5700", "DryView 5950", "DryView 6850"],
    protocol: "DICOM Basic Grayscale Print Management SCU",
    formats: ["14x17 in", "11x14 in", "8x10 in", "Mammo Dmax > 4.0"],
  },
  {
    name: "Agfa HealthCare",
    models: ["Drystar 5302", "Drystar 5503", "Drystar AXYS"],
    protocol: "DICOM Basic Grayscale Print Management SCU",
    formats: ["14x17 in", "11x14 in", "10x12 in", "8x10 in blue base"],
  },
  {
    name: "Sony Healthcare",
    models: ["FilmStation UP-DF550", "FilmStation UP-DF750"],
    protocol: "DICOM Basic Grayscale Print Management SCU",
    formats: ["14x17 in", "11x14 in", "10x12 in", "8x10 in"],
  },
];

export interface VideoGrabber {
  chipset: string;
  driver: string;
  interface: string;
  useCase: string;
}

export const videoGrabbers: VideoGrabber[] = [
  {
    chipset: "Universal USB 3.0 / 3.2 UVC",
    driver: "Windows Native DirectShow / Media Foundation",
    interface: "HDMI 2.0 / DVI-D / BNC Loop-Through",
    useCase: "Zero-driver plug-and-play capture on any Windows 10/11 laptop or desktop.",
  },
  {
    chipset: "Blackmagic Design DeckLink",
    driver: "DeckLink DirectShow Filters / Desktop Video SDK",
    interface: "3G-SDI / 12G-SDI / HDMI Broadcast",
    useCase: "Ultra-low latency sub-frame acquisition (< 8 ms) for hybrid ORs.",
  },
  {
    chipset: "UTV007 / EasyCap",
    driver: "UTV007_Drivers (Install_EasyCap_Windows11.bat included)",
    interface: "Composite BNC / RCA Analog to USB 2.0",
    useCase: "Cost-effective digitization of legacy analog surgical C-arm video feeds.",
  },
  {
    chipset: "Gadmei UTV3301",
    driver: "drivers/Gadmei_UTV3301/ package",
    interface: "TV Box Tuner / Composite BNC Capture",
    useCase: "Legacy TV box capture hardware integration for retrofitted surgical suites.",
  },
];

export const pacsAndTracking = {
  pacsServers: [
    { name: "GE Healthcare Centricity PACS", port: 11112, role: "DICOM C-STORE / C-MOVE SCU" },
    { name: "Philips IntelliSpace PACS", port: 11112, role: "DICOM C-STORE / C-MOVE SCU" },
    { name: "Siemens Healthineers syngo.plaza", port: 11112, role: "DICOM C-STORE / C-MOVE SCU" },
    { name: "Orthanc Open PACS", port: 11112, role: "DICOM C-STORE / MWL Server" },
    { name: "dcm4chee Archive", port: 11112, role: "Enterprise VNA & DICOM Archive" },
  ],
  modalityWorklist: {
    service: "DICOM MWL C-FIND SCU",
    integration:
      "Automatic query of scheduled patient procedures from hospital HIS / RIS / EMR",
  },
  opticalTracking: {
    engine: "Surgynex_OpticalTracker (60 Hz 6-DOF) + Robotic Kinematic Solver",
    markerFormats:
      "ArUco / ChArUco passive optical marker arrays, robotic end-effector calibration & tool rigid bodies",
  },
};

export const carmCompatibility = [
  {
    name: "Siemens Healthineers",
    models: [
      "Cios Alpha (FD 30x30 / 20x20)",
      "Cios Select",
      "Cios Flow",
      "Siremobil Compact L",
      "Arcadis Orbic / Avantic",
    ],
    interface: "HDMI / DVI / D-Sub / BNC Video Out",
  },
  {
    name: "GE Healthcare",
    models: [
      "OEC 9800 Plus",
      "OEC 9900 Elite (9-inch & 12-inch)",
      "OEC One CFD",
      "OEC Elite CFD",
      "Brivo OEC 850",
    ],
    interface: "DVI-D / Composite / S-Video / BNC High-Res",
  },
  {
    name: "Philips Healthcare",
    models: [
      "Veradius Unity Flat Detector",
      "Zenition 50",
      "Zenition 70 Flat Detector",
      "BV Pulsera",
      "BV Endura",
    ],
    interface: "DVI / HDMI / 1080p Medical Monitor Loop Out",
  },
  {
    name: "Ziehm Imaging",
    models: [
      "Ziehm Vision RFD (CMOS / Flat Panel)",
      "Ziehm Vision R",
      "Ziehm Solo FD",
      "Ziehm Vision FD",
    ],
    interface: "DVI-I / HDMI / Medical Video Streaming Output",
  },
];

export function filterDetectors(query: string) {
  const search = query.trim().toLowerCase();
  if (!search) return detectors;
  const terms = search.split(/\s+/).filter(Boolean);
  return detectors.filter((d) => {
    const haystack = [d.name, d.category, d.integration, d.protocol || "", ...d.models]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

export const SURGYNEX_FAQS = [
  {
    q: "What is Surgynex and how does the Spine Robotic Navigation system work?",
    a: "Surgynex (surgynex.com) is our sovereign surgical navigation, robotic guidance, and intraoperative imaging platform developed under BABELL GROUP in Bengaluru. Our #1 flagship—Surgynex Spine Robotics—unites 2D-to-3D axial spine reconstruction from standard C-arms, real-time 6-DOF stereotactic navigation, and a rigid 6-axis collaborative robotic arm that locks onto planned pedicle screw trajectories with sub-0.5 mm mechanical repeatability.",
  },
  {
    q: "Does Surgynex Spine Robotics require a preoperative CT scan or an O-arm?",
    a: "No. Powered by the SurgynexSpine™ Axial & 3D GPU Engine, the platform converts standard rotating 2D mobile C-arm X-rays (120°–210° sweeps) directly into 512×512×320 Axial CT slices (0.68 mm resolution) and 120+ FPS Cinematic 3D bone models in 0.64–1.19 seconds—replacing multi-crore imported 3D gantries and eliminating preoperative CT radiation.",
  },
  {
    q: "How do Surgynex XVR, Surgynex Live, and Surgynex DROC connect to the platform?",
    a: "Every solution belongs to the unified Surgynex architecture: Surgynex XVR provides neural 2D/3D registration (< 0.8 mm MTRE, < 18 ms latency); Surgynex Live streams 30 FPS C-arm fluoroscopy with real-time DSA, vascular roadmapping, ClearView V7 enhancement, and a sterile QR-paired tablet console; and Surgynex DROC delivers multi-brand digital radiography acquisition across 11 global flat-panel detector manufacturers with Symphony™ v3.0 metal-halo elimination and FLFS full-spine auto-stitching.",
  },
  {
    q: "Does Surgynex require internet or cloud connectivity inside the Operating Room?",
    a: "Never. Every Surgynex workstation and robotic navigation controller operates 100% offline. There are zero cloud dependencies, zero external activation servers, and zero telemetry calls. Patient DICOM studies, 3D reconstructions, and surgical plans never leave your hospital LAN.",
  },
  {
    q: "How is the Surgynex platform licensed and secured?",
    a: "All Surgynex software modules are cryptographically node-locked to the workstation's motherboard, CPU, and hardware UUID using asymmetric Ed25519 digital signatures verified mathematically on-device.",
  },
  {
    q: "What is Surgynex Lab (lab.surgynex.com)?",
    a: "Surgynex Lab (https://lab.surgynex.com/) is our multi-tenant clinical Laboratory Information Management System (LIMS) for hospital labs and diagnostic centers. It unifies patient registration, split billing, 196 verified pathology tests, live CBC/LFT/RFT/Lipid auto-calculations, sex- and infant-aware abnormal flagging, PBKDF2 passkey-signed A4 PDF reports with QR validation, and free WhatsApp Web dispatch with a rolling 2,000-patient active cap.",
  },
  {
    q: "Who develops Surgynex (surgynex.com) and what specialty does it serve?",
    a: "Surgynex (spelled with a 'y', at surgynex.com) is engineered in Bengaluru, India by BABELL GROUP exclusively for spine surgical navigation, 6-DOF robotic pedicle screw guidance, intraoperative 3D CBCT reconstruction, real-time C-arm fluoroscopy, and multi-brand digital radiography—serving spine, orthopedic, and neurosurgical operating suites worldwide.",
  },
];
