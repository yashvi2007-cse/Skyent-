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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl p-6 space-y-4 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>FITS Scientific Header Inspector</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                  STANDARD IAU 2880-BYTE CARDS
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                {uploadedFITS ? 'Inspecting Uploaded Custom FITS File' : `Active Field: ${selectedField.name}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Custom FITS File Section */}
        <div className="p-3.5 rounded-xl bg-slate-950/70 border border-dashed border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-slate-300">
            <UploadCloud className="w-5 h-5 text-cyan-400" />
            <div>
              <span className="font-semibold block">Inspect Custom Real Scientific FITS File (.fits, .fit, .fts)</span>
              <span className="text-[11px] text-slate-500">Browser-native big-endian parser extracts binary header cards and WCS.</span>
            </div>
          </div>

          <label className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer transition-all shadow-md">
            <span>{loading ? 'Parsing...' : 'Upload .fits File'}</span>
            <input
              type="file"
              accept=".fits,.fit,.fts"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Search Header Keyword */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchCard}
            onChange={(e) => setSearchCard(e.target.value)}
            placeholder="Search FITS keywords (e.g. NAXIS, CRVAL, TELESCOP, CDELT)..."
            className="w-full bg-slate-950 text-slate-100 text-xs rounded-xl pl-9 pr-3 py-2 border border-slate-800 focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>

        {/* Header Cards Table */}
        <div className="flex-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/90 p-2 font-mono text-xs">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase">
                <th className="p-2 w-36">Keyword</th>
                <th className="p-2">Value</th>
                <th className="p-2 w-16 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {headerEntries.map(([key, val]) => (
                <tr key={key} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-2 font-bold text-cyan-400">{key}</td>
                  <td className="p-2 text-slate-200 break-all">{String(val)}</td>
                  <td className="p-2 text-right">
                    <button
                      onClick={() => copyToClipboard(`${key} = ${val}`, key)}
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                      title="Copy Card"
                    >
                      {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-800">
          <span>Total Cards: {Object.keys(activeHeader).length}</span>
          <span>Flexible Image Transport System Standard No. NOST 100-2.0</span>
        </div>
      </div>
    </div>
  );
};

