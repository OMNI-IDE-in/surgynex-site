# Surgynex — Spine Surgical Navigation & Robotic Guidance

**Surgynex** (`https://surgynex.com`) is an ultra-precision spine surgical navigation and robotic arm guidance ecosystem developed under **BABELL GROUP** in Bengaluru, India.

## Flagship & Product Suite

1. **SURGYNEX SPINE ROBOTICS** (*Flagship #1*) — Spine Surgical Navigation System with 6-DOF Robotic Arm Guidance, integrated with real-time 2D-to-3D axial spine reconstruction and sub-millimeter pedicle trajectory lock.
2. **SURGYNEX XVR** — Neural 2D/3D X-Ray Volume Registration surgical navigation workstation (`< 0.8 mm` MTRE, `< 18 ms` pose latency, tracker-free C-arm guidance).
3. **SURGYNEX LIVE** — Real-time 30 FPS intraoperative C-arm fluoroscopy capture, motion-corrected Digital Subtraction Angiography (DSA), vascular roadmapping, and sterile table-side tablet console.
4. **SURGYNEX DROC** — Multi-brand Digital Radiography Acquisition workstation natively integrating 11 global flat-panel detector manufacturers, 4 high-frequency X-ray generator series, and 4 DICOM dry laser film imagers.

## Research Division (Surgynex Research Lab)

- **SurgynexSpine™ Axial & 3D GPU Engine**: Converts standard rotating 2D C-arm X-rays into `512×512×320` Axial CT slices and `120+ FPS` Cinematic 3D spine & knee reconstructions with zero preoperative CT.
- **SurgynexCBCT™ 3D Engine**: 9-DOF multi-axis sag-compensated 3D Spine CBCT for motorized mobile C-arms (`0.1213 px` calibration precision, `5.6×` SSIM fidelity, `+2.24 dB` titanium screw canal clarity).
- **ClearView & TrueTissue V7**: Real-time CPU C-arm fluoroscopy enhancement (`+33.5%` SNR gain, `2×` PAL scanline suppression, `94.5 FPS` at native `720×576`, validated across 36 patient cases).

## Local Development

```sh
npm install
npm run dev
```
