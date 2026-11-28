import React, { useState } from 'react';
import { 
  X, 
  UploadCloud, 
  FileCode, 
  Search, 
  CheckCircle2, 
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { parseFITSFile, ParsedFITS } from '../utils/fitsParser';

interface FITSModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedField: SkyField;
}

export const FITSModal: React.FC<FITSModalProps> = ({
  isOpen,
  onClose,
  selectedField
}) => {
  const [searchCard, setSearchCard] = useState('');
  const [uploadedFITS, setUploadedFITS] = useState<ParsedFITS | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const currentEpoch = selectedField.epochs[0];
  const activeHeader = uploadedFITS ? uploadedFITS.header : currentEpoch.fitsHeader || {};

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const parsed = await parseFITSFile(file);
      setUploadedFITS(parsed);
    } catch (err) {
      console.error('Error parsing FITS file:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const headerEntries = Object.entries(activeHeader).filter(([k, v]) => {
    if (!searchCard) return true;
    return k.toLowerCase().includes(searchCard.toLowerCase()) || String(v).toLowerCase().includes(searchCard.toLowerCase());
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-astro-900 rounded-2xl border border-astro-700 shadow-2xl p-6 space-y-4 max-h-[90vh] flex flex-col font-sans">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-astro-700">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
                <span>FITS Scientific Header Inspector</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                  STANDARD IAU 2880-BYTE CARDS
                </span>
              </h2>
              <p className="text-xs text-astro-muted">
                {uploadedFITS ? 'Inspecting Uploaded Custom FITS File' : `Active Field: ${selectedField.name}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-astro-muted hover:text-white hover:bg-astro-850 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Custom FITS File Section */}
        <div className="p-3.5 rounded-xl bg-astro-950 border border-dashed border-astro-700 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-astro-text">
            <UploadCloud className="w-5 h-5 text-cyan-glow" />
            <div>
              <span className="font-semibold block">Inspect Custom Real Scientific FITS File (.fits, .fit, .fts)</span>
              <span className="text-[11px] text-astro-dim">Big-endian binary card parser extracts metadata and WCS coordinate cards.</span>
            </div>
          </div>

          <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-astro-850 hover:bg-astro-800 text-cyan-glow text-xs font-semibold border border-astro-700 transition-colors">
            <span>Browse FITS File</span>
            <input
              type="file"
              accept=".fits,.fit,.fts"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Filter Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-cyan-glow absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchCard}
            onChange={(e) => setSearchCard(e.target.value)}
            placeholder="Search FITS keywords (NAXIS, CRVAL1, TELESCOP, EXPTIME)..."
            className="w-full bg-astro-950 text-astro-text text-xs rounded-xl pl-9 pr-3 py-2 border border-astro-700 focus:border-cyan-glow font-mono"
          />
        </div>

        {/* FITS Cards Display Table */}
        <div className="flex-1 overflow-y-auto border border-astro-700 rounded-xl bg-astro-950 p-2">
          <table className="w-full text-left text-xs font-telemetry">
            <thead>
              <tr className="border-b border-astro-700 text-astro-dim text-[10px]">
                <th className="py-1.5 px-3">CARD KEY</th>
                <th className="py-1.5 px-3">VALUE / PARAMETER</th>
                <th className="py-1.5 px-3 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-astro-700/40 text-astro-text">
              {headerEntries.map(([key, value]) => (
                <tr key={key} className="hover:bg-astro-850/40 group">
                  <td className="py-2 px-3 text-cyan-glow font-bold">{key}</td>
                  <td className="py-2 px-3 text-astro-muted font-mono truncate max-w-md">{String(value)}</td>
                  <td className="py-2 px-3 text-right">
                    <button
                      onClick={() => copyToClipboard(String(value), key)}
                      className="p-1 rounded text-astro-dim hover:text-cyan-glow transition-colors"
                      title="Copy Card Value"
                    >
                      {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
