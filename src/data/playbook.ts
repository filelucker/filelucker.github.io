import type { ADR, SystemBenchmark } from './types';

export const BENCHMARKS: SystemBenchmark[] = [
  {
    title: 'EMVCo QR Kernel Parse',
    value: '1.4ms',
    comparison: 'Internal C++ SIMD bench',
    detail: 'Raw pixel-buffer decode on mid-tier Android POS hardware (<60ms end-to-end camera scan).',
  },
  {
    title: 'Hardware Keystore Sign',
    value: '21ms',
    comparison: 'On-device TEE signing',
    detail: 'Hardware-attested ECDSA secp256r1 signature generation profiled on ARM64 Android devices.',
  },
  {
    title: 'Cold App Launch Time',
    value: '<380ms',
    comparison: 'Android 12+ release build',
    detail: 'Measured with Baseline Profiles, lazy module loading, and Jetpack App Startup.',
  },
  {
    title: 'Idle Memory Footprint',
    value: '18MB',
    comparison: 'Android Profiler baseline',
    detail: 'Native allocator tuning and bounded image caching in release builds.',
  },
  {
    title: 'Offline WAL Durability',
    value: '100%',
    comparison: 'Atomic WAL + CRC checks',
    detail: 'Committed SQLite Write-Ahead Log entries survive unexpected power loss with idempotent retry.',
  },
  {
    title: 'On-Device AI Inference',
    value: '14ms',
    comparison: 'Hexagon NPU delegate',
    detail: 'INT8 quantized LiteRT model latency profiled per 224x224 frame on mobile NPU.',
  },
  {
    title: 'POS Print & Cut Latency',
    value: '320ms',
    comparison: 'Direct ESC/POS stream',
    detail: 'Measured receipt rasterization and cut over Bluetooth LE/USB OTG with hardware flow control.',
  },
];

export const ARCHITECTURAL_DECISION_RECORDS: ADR[] = [
  {
    id: 'ADR-01',
    title: 'MVVM + MVI Hybrid State Machine for Financial Transactions',
    status: 'ACCEPTED',
    context:
      'Financial transactions require strict single-source-of-truth state transitions to prevent duplicate payments or unhandled UI states during network timeouts.',
    decision:
      'Adopted MVI (Model-View-Intent) pattern with immutable state flows for transaction checkout flows, backed by standard MVVM for non-stateful screens.',
    consequences: [
      'Prevents duplicate concurrent payment submissions via single-flight state transitions',
      'Deterministic state playback for debugging production crashes',
      'Slightly increased boilerplate mitigated by custom LiveTemplates',
    ],
  },
  {
    id: 'ADR-02',
    title: 'SQLite Write-Ahead Logging (WAL) for Zero-Loss Offline Engine',
    status: 'ACCEPTED',
    context:
      'Field applications operating under 2G networks frequently lose power or experience OS process kills while syncing pending transactions.',
    decision:
      'Configured Room DB with Write-Ahead Logging (WAL) and explicit synchronous commit flags, paired with encrypted binary log rotation.',
    consequences: [
      'Crash-safe recovery of committed offline entries after sudden power outage or battery drain',
      'Atomic transaction commits prevent partially written transaction payloads',
    ],
  },
  {
    id: 'ADR-03',
    title: 'Native C++ NDK Engine for High-Throughput Cryptographic Payloads',
    status: 'ACCEPTED',
    context:
      'Processing thousands of batch barcode scans and payload decryption loops on mid-tier mobile hardware caused UI micro-stutters in pure Java/Dart.',
    decision:
      'Offloaded cryptographic key derivation (PBKDF2) and image binarization to compiled C++ shared libraries via JNI / Dart FFI.',
    consequences: [
      'Frame rate maintained at steady 60 FPS during heavy processing',
      'Reduced CPU thermal throttling during continuous barcode scanning',
    ],
  },
  {
    id: 'ADR-04',
    title: 'Hybrid On-Device (LiteRT/ONNX) vs Streaming Cloud AI for Mobile & POS Workflows',
    status: 'ACCEPTED',
    context:
      'Real-time merchant scanning and user authentication require immediate latency (<50ms) and must function offline, while complex reasoning queries require deep cloud LLM knowledge.',
    decision:
      'Deployed dual-tier AI topology: on-device LiteRT / ONNX models handle instant OCR, barcode parsing, and biometric verification locally; cloud AI streaming (SSE / gRPC) is invoked asynchronously for intelligent analytics and summaries.',
    consequences: [
      'Sub-20ms feedback on edge camera viewfinders with no network dependency',
      'Graceful offline operation on low-connectivity POS terminals',
      'Avoids cloud API round-trips and cost for routine on-device vision tasks',
    ],
  },
];
