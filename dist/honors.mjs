const encode = value => new TextEncoder().encode(value);

export async function downloadHonors(entries, identity, demo = false) {
  if (!entries.length) return;
  const canvas = document.createElement('canvas');
  canvas.width = 1684;
  canvas.height = 1190;
  const ctx = canvas.getContext('2d');
  const pages = [];
  for (let start = 0; start < entries.length; start += 8) {
    ctx.fillStyle = '#f4faf5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#07543c';
    ctx.fillRect(0, 0, canvas.width, 230);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 27px Arial';
    ctx.fillText('OCB OSUNFEST  /  PRODUCT HOLDING', 86, 70);
    ctx.font = 'bold 57px Arial';
    ctx.fillText(demo?'BẢNG THÀNH TÍCH DEMO':'BẢNG VINH DANH', 86, 145);
    if(demo){ctx.font='bold 26px Arial';ctx.fillText('DEMO — KHÔNG CÓ GIÁ TRỊ VINH DANH',86,205);}
    if (identity) {
      ctx.font = '28px Arial';
      ctx.fillText([identity.name, identity.unit].filter(Boolean).join(' · '), 86, 195, 1510);
    }
    for (const [index, entry] of entries.slice(start, start + 8).entries()) {
      const x = 86 + (index % 2) * 770;
      const y = 270 + Math.floor(index / 2) * 212;
      ctx.fillStyle = '#e3f1e7';
      ctx.fillRect(x, y, 742, 182);
      let offset = 24;
      if (entry.art) {
        const image = new Image();
        image.src = entry.art;
        await image.decode();
        const size = entry.frame ? 70.4 : 110;
        const scale = size / Math.max(image.naturalWidth, image.naturalHeight);
        ctx.drawImage(image, x + (entry.frame ? 43.8 : 24), y + (entry.frame ? 45.95 : 30), image.naturalWidth * scale, image.naturalHeight * scale);
        if (entry.frame) {
          const frame = new Image(); frame.src = entry.frame; await frame.decode();
          ctx.drawImage(frame, x + 24, y + 30, 110, 110);
        }
        offset = 153;
      }
      ctx.fillStyle = '#123e31';
      ctx.font = 'bold 29px Arial';
      ctx.fillText(entry.title, x + offset, y + 68, 706 - offset);
      ctx.font = '22px Arial';
      const date = entry.date && Number.isFinite(Date.parse(entry.date))
        ? 'Ngày cấp ' + new Date(entry.date).toLocaleDateString('vi-VN') : '';
      ctx.fillText([entry.recognitionPeriod && 'Kỳ ' + entry.recognitionPeriod, date, entry.tier].filter(Boolean).join(' · '), x + offset, y + 116, 706 - offset);
    }
    const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .94));
    if (!jpeg) throw new Error('PDF page could not be rendered');
    pages.push(new Uint8Array(await jpeg.arrayBuffer()));
  }

  const chunks = [];
  const offsets = [0];
  let length = 0;
  function write(value) {
    const bytes = typeof value === 'string' ? encode(value) : value;
    chunks.push(bytes);
    length += bytes.length;
  }
  function object(id, ...parts) {
    offsets[id] = length;
    write(id + ' 0 obj\n');
    for (const part of parts) write(part);
    write('\nendobj\n');
  }
  write('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  const kids = pages.map((_, index) => (3 + index * 3) + ' 0 R').join(' ');
  object(2, '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + kids + '] >>');
  pages.forEach((jpeg, index) => {
    const id = 3 + index * 3;
    const drawing = 'q 841.89 0 0 595.28 0 0 cm /PageImage Do Q\n';
    object(id, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /PageImage ' + (id + 2) + ' 0 R >> >> /Contents ' + (id + 1) + ' 0 R >>');
    object(id + 1, '<< /Length ' + drawing.length + ' >>\nstream\n', drawing, 'endstream');
    object(id + 2, '<< /Type /XObject /Subtype /Image /Width 1684 /Height 1190 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n', jpeg, '\nendstream');
  });
  const xref = length;
  write('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) write(String(offset).padStart(10, '0') + ' 00000 n \n');
  write('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  const url = URL.createObjectURL(new Blob(chunks, {type: 'application/pdf'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'OCB-OSUNFEST-Bang-vinh-danh.pdf';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
