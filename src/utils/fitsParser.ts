// Browser-native scientific FITS file parser (Flexible Image Transport System)

export interface ParsedFITS {
  header: Record<string, string | number | boolean>;
  comments: Record<string, string>;
  width: number;
  height: number;
  bitpix: number;
  bzero: number;
  bscale: number;
  minVal: number;
  maxVal: number;
  floatData?: Float32Array;
  rawHeaderCards: string[];
}

export async function parseFITSFile(file: File): Promise<ParsedFITS> {
  const arrayBuffer = await file.arrayBuffer();
  const dataView = new DataView(arrayBuffer);
  const header: Record<string, string | number | boolean> = {};
  const comments: Record<string, string> = {};
  const rawHeaderCards: string[] = [];

  let offset = 0;
  let endCardFound = false;

  // Each FITS header block is 2880 bytes = 36 cards of 80 bytes
  while (offset < arrayBuffer.byteLength && !endCardFound) {
    for (let c = 0; c < 36; c++) {
      const cardBytes = new Uint8Array(arrayBuffer, offset + c * 80, 80);
      const cardStr = String.fromCharCode(...cardBytes);
      rawHeaderCards.push(cardStr);

      const keyword = cardStr.substring(0, 8).trim();
      if (keyword === 'END') {
        endCardFound = true;
        offset += 2880;
        break;
      }

      if (cardStr.charAt(8) === '=') {
        const valAndComment = cardStr.substring(9).trim();
        const slashIdx = valAndComment.indexOf('/');
        let valStr = (slashIdx !== -1 ? valAndComment.substring(0, slashIdx) : valAndComment).trim();
        const comment = slashIdx !== -1 ? valAndComment.substring(slashIdx + 1).trim() : '';

        if (comment) comments[keyword] = comment;

        // Parse boolean 'T' or 'F'
        if (valStr === 'T') header[keyword] = true;
        else if (valStr === 'F') header[keyword] = false;
        // Parse string '...'
        else if (valStr.startsWith("'")) {
          header[keyword] = valStr.replace(/^'|'$/g, '').trim();
        }
        // Parse number
        else if (!isNaN(Number(valStr)) && valStr.length > 0) {
          header[keyword] = Number(valStr);
        } else {
          header[keyword] = valStr;
        }
      }
    }
    if (!endCardFound) {
      offset += 2880;
    }
  }

  const naxis1 = Number(header['NAXIS1'] || 0);
  const naxis2 = Number(header['NAXIS2'] || 0);
  const bitpix = Number(header['BITPIX'] || 16);
  const bzero = Number(header['BZERO'] ?? 0);
  const bscale = Number(header['BSCALE'] ?? 1);

  const numPixels = naxis1 * naxis2;
  const floatData = new Float32Array(numPixels > 0 ? numPixels : 1);
  let minVal = Infinity;
  let maxVal = -Infinity;

  if (numPixels > 0 && offset < arrayBuffer.byteLength) {
    for (let i = 0; i < numPixels; i++) {
      let rawVal = 0;
      const byteIdx = offset + (i * Math.abs(bitpix) / 8);
      if (byteIdx + Math.abs(bitpix) / 8 > arrayBuffer.byteLength) break;

      if (bitpix === 8) {
        rawVal = dataView.getUint8(byteIdx);
      } else if (bitpix === 16) {
        rawVal = dataView.getInt16(byteIdx, false); // FITS is big-endian
      } else if (bitpix === 32) {
        rawVal = dataView.getInt32(byteIdx, false);
      } else if (bitpix === -32) {
        rawVal = dataView.getFloat32(byteIdx, false);
      } else if (bitpix === -64) {
        rawVal = dataView.getFloat64(byteIdx, false);
      }

      const scaledVal = rawVal * bscale + bzero;
      floatData[i] = scaledVal;
      if (scaledVal < minVal) minVal = scaledVal;
      if (scaledVal > maxVal) maxVal = scaledVal;
    }
  }

  return {
    header,
    comments,
    width: naxis1,
    height: naxis2,
    bitpix,
    bzero,
    bscale,
    minVal: minVal === Infinity ? 0 : minVal,
    maxVal: maxVal === -Infinity ? 255 : maxVal,
    floatData,
    rawHeaderCards
  };
}

