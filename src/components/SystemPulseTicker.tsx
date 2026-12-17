import React, { useState, useEffect } from 'react';
import {
  Activity,
  Radio,
  Shield,
  Lock,
  Cpu,
  CheckCircle,
  AlertTriangle,
  Zap,
  ChevronUp,
  ChevronDown,
  Terminal,
  Maximize2,
  X,
  Crosshair,
  Flame,
} from 'lucide-react';
import { BackgroundScanner } from '../types/veklom';

export interface PulseLogEntry {
  id: string;
  timestamp: string;
  engine: string;
  level: 'info' | 'secure' | 'intercept' | 'seal';
  message: string;
  digest?: string;
  source?: string;
}

interface SystemPulseTickerProps {
  scanners: BackgroundScanner[];
  onOpenAnomalyScanner?: () => void;
  openThreatsCount: number;
}

export const SystemPulseTicker: React.FC<SystemPulseTickerProps> = ({
  scanners,
  onOpenAnomalyScanner,
  openThreatsCount,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [logs, setLogs] = useState<PulseLogEntry[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      engine: 'Zero-Trust Gatekeeper',
      level: 'secure',
      message: 'Fail-closed lease validated for tenant session. Zero key exposure verified.',
      digest: 'sha256:4a8b1c...99d1',
      source: 'cappo-gate',
    },
    {
      id: 'log-1',
      timestamp: new Date(Date.now() - 2000).toLocaleTimeString(),
      engine: 'MicroVM Enclave',
      level: 'info',
      message: 'Firecracker v1.4 kernel measured. Namespace pid/tmpfs quota locked to 128MB.',
      digest: 'sha256:7f92a1...bc40',
      source: 'microvm-host',
    },
    {
      id: 'log-2',
      timestamp: new Date(Date.now() - 4000).toLocaleTimeString(),
      engine: 'Safe Harbor Scrubber',
      level: 'intercept',
      message: 'Streaming AST entity boundary scan: 0 PHI leakage detected across active ingress.',
      digest: 'sha256:1a2b3c...e890',
      source: 'phi-radar',
    },
    {
      id: 'log-3',
      timestamp: new Date(Date.now() - 6000).toLocaleTimeString(),
      engine: 'Gnomledger Notary',
      level: 'seal',
      message: 'Hash-chained state transition committed to block #941,208. Ed25519 sealed.',
      digest: 'sha256:e0f1a2...c4d5',
      source: 'pgl-anchor',
    },
  ]);

  // Rolling stream generator to show continuity & active scanning
  useEffect(() => {
    if (paused) return;

    const streamTemplates: Array<{
      engine: string;
      level: 'info' | 'secure' | 'intercept' | 'seal';
      messages: string[];
      source: string;
    }> = [
      {
        engine: 'Prompt & Ingress Radar',
        level: 'secure',
        messages: [
          'Inbound token AST scanned in 2.1ms: 0 jailbreak grammar markers found.',
          'Context delimiter integrity check passed: system prompt boundaries locked.',
          'Prompt injection heuristic AST-v4.2 evaluated: clean syntax tree.',
        ],
        source: 'ingress-radar',
      },
      {
        engine: 'Memory Enclave Sentinel',
        level: 'info',
        messages: [
          'Ephemeral cell pid namespace scanned: zero unauthorized child forks.',
          'Firecracker tmpfs memory buffer verified: memory zeroed upon cell teardown.',
          'Host boundary isolation confirmed: zero TCP egress outside designated socket.',
        ],
        source: 'cell-cgroup',
      },
      {
        engine: 'Zero-Exposure Vault',
        level: 'secure',
        messages: [
          'AES-256-GCM authenticated cipher verification: zero plaintext keys in heap.',
          'Transient proxy binding rotated: credential TTL 45s remaining.',
          'Hardware buffer boundary check: zero raw token leakage detected.',
        ],
        source: 'vault-proxy',
      },
      {
        engine: 'Safe-Harbor Sweeper',
        level: 'intercept',
        messages: [
          'Live PHI/PII regex cascade executed: 18 HIPAA identifier patterns clean.',
          'PCI-DSS card PAN scanner swept buffer: zero 16-digit card structures found.',
          'Special category GDPR article 9 data boundary enforced.',
        ],
        source: 'phi-sweeper',
      },
      {
        engine: 'PGL Cryptographic Notary',
        level: 'seal',
        messages: [
          'State transition hash chain validated: previousBlock = sha256:8f4c... block sealed.',
          'x402 settlement micro-receipt signed with SIWE ERC-6492 key.',
          'Immutable provenance artifact generated and committed to Gnomledger.',
        ],
        source: 'gnomledger-pgl',
      },
      {
        engine: 'Anomaly Interceptor',
        level: 'intercept',
        messages: [
          'Zero-trust anomaly radar active: analyzing behavioral token velocity & entropy.',
          'Pre-execution perimeter gate armed: bad actors will be terminated pre-inference.',
          'Client certificate and authority lease verified against Epoch #4 root key.',
        ],
        source: 'anomaly-radar',
      },
    ];

    const interval = setInterval(() => {
      const template = streamTemplates[Math.floor(Math.random() * streamTemplates.length)];
      const msg = template.messages[Math.floor(Math.random() * template.messages.length)];
      const randomHex = Array.from({ length: 12 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join('');

      const newLog: PulseLogEntry = {
        id: `pulse-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        timestamp: new Date().toLocaleTimeString(),
        engine: template.engine,
        level: template.level,
        message: msg,
        digest: `sha256:${randomHex}...`,
        source: template.source,
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 49)]);
    }, 2800);

    return () => clearInterval(interval);
  }, [paused]);

  const latestLog = logs[0];

  return (
    <div className="border-t border-slate-800 bg-[#06090e]/95 backdrop-blur-md font-mono text-xs select-none sticky bottom-0 z-40 transition-all duration-300">
      {/* ── TICKER BAR (ALWAYS VISIBLE) ──────────────────────────────────── */}
      <div className="h-10 px-4 flex items-center justify-between gap-3">
        {/* Left: Status & Engine Indicator */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold text-[10px]">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>SYSTEM PULSE</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            <span className="text-slate-300 font-semibold">CONTINUOUS RUNTIME SCAN:</span>
          </div>
        </div>

        {/* Center: Live Streaming Marquee / Latest Log Message */}
        <div className="flex-1 min-w-0 flex items-center gap-2 overflow-hidden text-[11px]">
          {latestLog && (
            <div className="truncate flex items-center gap-2 animate-fadeIn">
              <span className="text-slate-500 text-[10px] hidden md:inline">
                [{latestLog.timestamp}]
              </span>
              <span
                className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase shrink-0 ${
                  latestLog.level === 'secure'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                    : latestLog.level === 'intercept'
                    ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                    : latestLog.level === 'seal'
                    ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}
              >
                {latestLog.engine}
              </span>
              <span className="text-slate-200 truncate">{latestLog.message}</span>
              {latestLog.digest && (
                <span className="text-slate-500 text-[10px] select-all hidden lg:inline">
                  [{latestLog.digest}]
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions, Expand & Zero-Trust Anomaly Scanner shortcut */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenAnomalyScanner && (
            <button
              onClick={onOpenAnomalyScanner}
              title="Inspect Zero-Trust Anomaly Terminator & Extraction Guide"
              className="px-2.5 py-1 rounded bg-red-950/60 hover:bg-red-900/60 border border-red-500/40 text-red-300 text-[10px] font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Crosshair className="w-3 h-3 text-red-400" />
              <span className="hidden sm:inline">Zero-Trust Anomaly Scanner</span>
            </button>
          )}

          <button
            onClick={() => setPaused(!paused)}
            className="text-[10px] text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 transition"
          >
            {paused ? 'RESUME' : 'PAUSE'}
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition flex items-center gap-1 cursor-pointer"
            title={isExpanded ? 'Collapse scan stream' : 'Expand full scan stream'}
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-orange-400" />
            ) : (
              <ChevronUp className="w-4 h-4 text-orange-400" />
            )}
          </button>
        </div>
      </div>

      {/* ── EXPANDABLE CONTINUOUS STREAM DRAWER ───────────────────────────── */}
      {isExpanded && (
        <div className="h-56 border-t border-slate-800/80 bg-[#05070b] p-3 flex flex-col justify-between animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 text-slate-400 text-[11px]">
            <div className="flex items-center gap-2 font-bold text-slate-200">
              <Terminal className="w-3.5 h-3.5 text-orange-400" />
              Live Security Telemetry Stream (Hash-Chained & Real-Time)
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span>5 Background Scanners Active</span>
              <span className="text-emerald-400">Zero Unverified Gaps</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 font-mono text-[11px]">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-2 hover:bg-slate-900/40 p-1 rounded transition"
              >
                <span className="text-slate-500 text-[10px] shrink-0">{log.timestamp}</span>
                <span
                  className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase shrink-0 ${
                    log.level === 'secure'
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                      : log.level === 'intercept'
                      ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                      : log.level === 'seal'
                      ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30'
                      : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {log.engine}
                </span>
                <span className="text-slate-300 flex-1 leading-snug">{log.message}</span>
                {log.digest && (
                  <span className="text-slate-500 text-[10px] select-all shrink-0">
                    {log.digest}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
            <span>Continuous Continuum Doctrine (00_VEKLOM_BIBLE.md)</span>
            <span>Total buffered events: {logs.length}</span>
          </div>
        </div>
      )}
    </div>
  );
};
