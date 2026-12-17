// Package the small set of XLSX parts as a ZIP with stored (uncompressed) entries.
// This keeps the download synchronous and independent of a CDN or a backend.
function packFeatureWorkbook(parts) {
  const encoder = new TextEncoder();
  const files = [];
  const directory = [];
  let offset = 0;
  let directorySize = 0;
  for (const [path, xml] of Object.entries(parts)) {
    const name = encoder.encode(path);
    const data = encoder.encode(xml);
    let crc = 0xffffffff;
    for (const byte of data) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }

    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(12, 0x21, true); // Earliest valid DOS date
    header.setUint32(14, ~crc, true);
    header.setUint32(18, data.length, true);
    header.setUint32(22, data.length, true);
    header.setUint16(26, name.length, true);
    files.push(header, name, data);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    new Uint8Array(entry.buffer, 6, 26).set(new Uint8Array(header.buffer, 4, 26));
    entry.setUint32(42, offset, true);
    directory.push(entry, name);
    offset += header.byteLength + name.length + data.length;
    directorySize += entry.byteLength + name.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  const count = Object.keys(parts).length;
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, count, true);
  end.setUint16(10, count, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...files, ...directory, end], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
}

function downloadFeatureExcel(headers, rows, filename) {
  const sheetNS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const officeNS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const packageNS = 'http://schemas.openxmlformats.org/package/2006';
  const type = 'application/vnd.openxmlformats-officedocument.spreadsheetml';
  const widths = [10, 16, 16, 18, 33, 60, 15, 17, 15, 22];
  const range = `A1:J${rows.length + 1}`;
  const columns = widths.map((width, i) =>
    `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`
  ).join('');

  const sheetRows = [headers, ...rows].map((row, index) => {
    const rowNumber = index + 1;
    const bodyStyle = index % 2 ? 2 : 4;
    let lines = 1;
    const cells = row.map((value, col) => {
      const address = String.fromCharCode(65 + col) + rowNumber;
      const style = index === 0 ? 1 : bodyStyle + (col === 4 || col === 5 ? 1 : 0);
      const cell = `<c r="${address}" s="${style}"`;
      if (value === '') return `${cell}/>`;
      if (typeof value === 'number') return `${cell}><v>${value}</v></c>`;

      // Allow for double-width Chinese characters and explicit breaks in task names.
      const text = String(value).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
      const wrapped = text.split('\n').reduce((sum, line) => {
        const length = line.replace(/[^\x00-\x7f]/g, 'xx').length;
        return sum + Math.max(1, Math.ceil(length / (widths[col] - 4)));
      }, 0);
      lines = Math.max(lines, wrapped);
      return `${cell} t="inlineStr"><is><t xml:space="preserve">${escapeHTML(text)}</t></is></c>`;
    }).join('');
    const height = index === 0 ? 24 : Math.min(409, lines === 1 ? 14 : lines * 16);
    return `<row r="${rowNumber}" ht="${height}" customHeight="1">${cells}</row>`;
  }).join('');

  const cellStyle = (font, fill, align) =>
    `<xf numFmtId="0" fontId="${font}" fillId="${fill}" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1">
       <alignment horizontal="${align}" vertical="center" wrapText="1"/>
     </xf>`;
  const workbook = packFeatureWorkbook({
    '[Content_Types].xml': `<Types xmlns="${packageNS}/content-types">
      <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
      <Default Extension="xml" ContentType="application/xml"/>
      <Override PartName="/xl/workbook.xml" ContentType="${type}.sheet.main+xml"/>
      <Override PartName="/xl/worksheets/sheet1.xml" ContentType="${type}.worksheet+xml"/>
      <Override PartName="/xl/styles.xml" ContentType="${type}.styles+xml"/>
    </Types>`,
    '_rels/.rels': `<Relationships xmlns="${packageNS}/relationships">
      <Relationship Id="rId1" Type="${officeNS}/officeDocument" Target="xl/workbook.xml"/>
    </Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${sheetNS}" xmlns:r="${officeNS}">
      <sheets><sheet name="功能清单" sheetId="1" r:id="rId1"/></sheets>
      <definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'功能清单'!$1:$1</definedName></definedNames>
    </workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${packageNS}/relationships">
      <Relationship Id="rId1" Type="${officeNS}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${officeNS}/styles" Target="styles.xml"/>
    </Relationships>`,
    'xl/styles.xml': `<styleSheet xmlns="${sheetNS}">
      <fonts count="2">
        <font><sz val="10"/><color rgb="FF192334"/><name val="Helvetica Neue"/></font>
        <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Helvetica Neue"/></font>
      </fonts>
      <fills count="4">
        <fill><patternFill patternType="none"/></fill>
        <fill><patternFill patternType="gray125"/></fill>
        <fill><patternFill patternType="solid"><fgColor rgb="FF192334"/></patternFill></fill>
        <fill><patternFill patternType="solid"><fgColor rgb="FFEEF3F8"/></patternFill></fill>
      </fills>
      <borders count="1"><border/></borders>
      <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
      <cellXfs count="6">
        ${cellStyle(0, 0, 'general')}${cellStyle(1, 2, 'center')}
        ${cellStyle(0, 0, 'center')}${cellStyle(0, 0, 'left')}
        ${cellStyle(0, 3, 'center')}${cellStyle(0, 3, 'left')}
      </cellXfs>
      <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
    </styleSheet>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${sheetNS}">
      <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
      <dimension ref="${range}"/>
      <sheetViews><sheetView showGridLines="0" workbookViewId="0">
        <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
      </sheetView></sheetViews>
      <cols>${columns}</cols>
      <sheetData>${sheetRows}</sheetData>
      <autoFilter ref="${range}"/>
      <pageMargins left="0.25" right="0.25" top="0.25" bottom="0.25" header="0.1" footer="0.1"/>
      <pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>
    </worksheet>`
  });
  const link = document.createElement('a');
  const url = URL.createObjectURL(workbook);
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
