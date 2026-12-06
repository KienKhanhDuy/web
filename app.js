const { createApp } = Vue;

const SECRET_ADMIN = {
  name: 'Kiên Khánh Duy',
  username: 'khanhduyadmin',
  email: 'khanhduytv3011@gmail.com',
  phone: '0348914077',
  address: 'Khu vực ĐBSCL - Vĩnh Long',
  password: '11111111',
  role: 'admin',
  locked: false
};

const DEFAULT_SUPPLIERS = [
  { id: 'NCC01', name: 'HTX Nông Sản Xanh Trà Vinh', phone: '02943855123', location: 'Châu Thành - Trà Vinh', mainCrop: 'Dưa hấu lưới, Đậu bắp hữu cơ, Cốm dẹp' },
  { id: 'NCC02', name: 'Nhà Vườn Sinh Thái Vĩnh Long', phone: '02703822456', location: 'Bình Minh - Vĩnh Long', mainCrop: 'Thanh trà ngọt, Nhãn Ido, Khoai lang mật' },
  { id: 'NCC03', name: 'Nông Trại Cầu Đất Đà Lạt', phone: '02633888999', location: 'Đà Lạt - Lâm Đồng', mainCrop: 'Dâu tây, Cải bó xôi, Măng tây, Nấm đùi gà' },
  { id: 'NCC04', name: 'HTX Trái Cây Đặc Sản Cái Mơn', phone: '02753777111', location: 'Chợ Lách - Bến Tre', mainCrop: 'Bưởi da xanh, Măng cụt, Chôm chôm nhãn' },
  { id: 'NCC05', name: 'HTX Nông Sản Sen Hồng Đồng Tháp', phone: '02773866222', location: 'Lai Vung - Đồng Tháp', mainCrop: 'Quýt hồng, Bông điên điển, Hạt sen sấy' },
  { id: 'NCC06', name: 'Vựa Đặc Sản Tiền Giang & Sóc Trăng', phone: '02733899555', location: 'Châu Thành - Tiền Giang', mainCrop: 'Vú sữa Lò Rèn, Xoài Cát, Gạo ST25' }
];

const DEFAULT_LOGS = [
  {
    id: 'PK88201', time: '10/11/2026, 07:00:00', type: 'IMPORT',
    productName: 'Dưa Hấu Lưới Hoàng Kim', unit: 'kg', qtyChange: 50, newStock: 45,
    totalCost: 1500000, supplier: 'HTX Nông Sản Xanh Trà Vinh',
    note: 'Nhập lô dưa lưới VietGAP thu hoạch sáng sớm', actor: 'Kiên Khánh Duy'
  },
  {
    id: 'PK88202', time: '11/11/2026, 07:30:00', type: 'IMPORT',
    productName: 'Thanh Trà Ngọt Vĩnh Long', unit: 'kg', qtyChange: 45, newStock: 40,
    totalCost: 1575000, supplier: 'Nhà Vườn Sinh Thái Vĩnh Long',
    note: 'Nhập thanh trà chín cây đầu mùa', actor: 'Kiên Khánh Duy'
  }
];

function safeReadStorage(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeVietnameseBase(str) {
  return String(str || '').toLowerCase().normalize('NFC').trim();
}

function normalizeSearchText(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function hasVietnameseAccents(str) {
  const base = normalizeVietnameseBase(str);
  return normalizeSearchText(base) !== base;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchVietnameseField(fieldText, rawQuery) {
  const baseQuery = normalizeVietnameseBase(rawQuery);
  if (!baseQuery) return 0;

  const baseText = normalizeVietnameseBase(fieldText);
  if (!baseText) return 0;
  const plainText = normalizeSearchText(fieldText);

  const tokens = baseQuery.split(/\s+/).filter(Boolean);
  for (let i = 0; i < tokens.length; i++) {
    const rawTok = tokens[i];
    const tokHasAccent = hasVietnameseAccents(rawTok);
    const targetText = tokHasAccent ? baseText : plainText;
    const tok = tokHasAccent ? rawTok : normalizeSearchText(rawTok);
    const regex = new RegExp('(?:^|[\\s,./()\\-+])' + escapeRegExp(tok));
    if (!regex.test(targetText)) return 0;
  }

  const queryHasAccent = hasVietnameseAccents(baseQuery);
  const fullTarget = queryHasAccent ? baseText : plainText;
  const fullQuery = queryHasAccent ? baseQuery : normalizeSearchText(baseQuery);

  if (fullTarget.startsWith(fullQuery)) return 3;
  if (new RegExp('(?:^|[\\s,./()\\-+])' + escapeRegExp(fullQuery)).test(fullTarget)) return 2;
  return 1;
}

function getProductSearchScore(item, rawQuery) {
  const q = normalizeVietnameseBase(rawQuery);
  if (!q) return 0;

  const nameScore = matchVietnameseField(item.name, q);
  const originScore = matchVietnameseField(item.origin, q);
  const catScore = matchVietnameseField(item.category, q);
  const badgeScore = matchVietnameseField(item.badge, q);
  const supplierScore = matchVietnameseField(item.supplier, q);

  const metaScore = Math.max(originScore, catScore, badgeScore);
  if (nameScore > 0 || metaScore > 0 || supplierScore > 0) {
    return nameScore * 10 + metaScore * 3 + supplierScore;
  }

  const combined = `${item.name || ''} ${item.origin || ''} ${item.category || ''} ${item.badge || ''} ${item.supplier || ''}`;
  return matchVietnameseField(combined, q) > 0 ? 1 : 0;
}

function escapeXmlValue(val) {
  return String(val === null || val === undefined ? '' : val)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getExcelColLetter(idx) {
  let res = '';
  let n = idx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    res = String.fromCharCode(65 + rem) + res;
    n = Math.floor((n - 1) / 26);
  }
  return res;
}

function createStoredZipBytes(entries) {
  const encoder = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c >>> 0;
  }

  const calcCrc32 = (bytes) => {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };

  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  entries.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const dataBytes = encoder.encode(content);
    const crc = calcCrc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + size;
  });

  const centralSize = centralChunks.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLength = offset + centralSize + eocd.length;
  const result = new Uint8Array(totalLength);
  let pos = 0;
  localChunks.forEach(c => { result.set(c, pos); pos += c.length; });
  centralChunks.forEach(c => { result.set(c, pos); pos += c.length; });
  result.set(eocd, pos);
  return result;
}

function buildStyledXlsxBlob({ sheetName, title, subtitle, headers, colWidths, rowsXml, merges, lastRow }) {
  const lastCol = getExcelColLetter(headers.length - 1);
  const safeSheetName = escapeXmlValue(sheetName.slice(0, 31));

  let titleCells = `<c r="A1" s="1" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(title)}</t></is></c>`;
  let subCells = `<c r="A2" s="2" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(subtitle)}</t></is></c>`;
  for (let c = 1; c < headers.length; c++) {
    const col = getExcelColLetter(c);
    titleCells += `<c r="${col}1" s="1"/>`;
    subCells += `<c r="${col}2" s="2"/>`;
  }

  const headerCells = headers.map((h, i) =>
    `<c r="${getExcelColLetter(i)}4" s="3" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(h)}</t></is></c>`
  ).join('');

  const topRowsXml =
    `<row r="1" ht="34" customHeight="1">${titleCells}</row>` +
    `<row r="2" ht="22" customHeight="1">${subCells}</row>` +
    `<row r="3" ht="8" customHeight="1"/>` +
    `<row r="4" ht="28" customHeight="1">${headerCells}</row>`;

  const colsXml = colWidths.map((w, i) =>
    `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`
  ).join('');

  const allMerges = [`A1:${lastCol}1`, `A2:${lastCol}2`, ...merges];
  const mergeXml = `<mergeCells count="${allMerges.length}">${allMerges.map(m => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="#,##0&quot; đ&quot;"/>
    <numFmt numFmtId="165" formatCode="#,##0"/>
  </numFmts>
  <fonts count="10">
    <font><sz val="11"/><color rgb="FF16241A"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF1B5E20"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF14532D"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFB91C1C"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFB45309"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF1D4ED8"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF15803D"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF16241A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="10">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1B5E20"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE8F5E9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF2E7D32"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF4FBF5"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="4">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFA5D6A7"/></left>
      <right style="thin"><color rgb="FFA5D6A7"/></right>
      <top style="thin"><color rgb="FF1B5E20"/></top>
      <bottom style="medium"><color rgb="FF1B5E20"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF86EFAC"/></left>
      <right style="thin"><color rgb="FF86EFAC"/></right>
      <top style="medium"><color rgb="FF1B5E20"/></top>
      <bottom style="double"><color rgb="FF1B5E20"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="21">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="5" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="5" fillId="7" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="6" fillId="8" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="8" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="6" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="6" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="6" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="4" fillId="6" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
  </cellXfs>
  <cellStyles count="1">
    <cellStyle name="Normal" xfId="0" builtinId="0"/>
  </cellStyles>
</styleSheet>`;

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="A1:${lastCol}${lastRow}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="22"/>
  <cols>${colsXml}</cols>
  <sheetData>${topRowsXml}${rowsXml}</sheetData>
  ${mergeXml}
</worksheet>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${safeSheetName}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const wbRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const zipBytes = createStoredZipBytes([
    { name: '[Content_Types].xml', content: contentTypesXml },
    { name: '_rels/.rels', content: relsXml },
    { name: 'xl/workbook.xml', content: workbookXml },
    { name: 'xl/_rels/workbook.xml.rels', content: wbRelsXml },
    { name: 'xl/styles.xml', content: stylesXml },
    { name: 'xl/worksheets/sheet1.xml', content: sheetXml }
  ]);

  return new Blob([zipBytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
}

function downloadBlobFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

createApp({
  data() {
    const savedSessionUser = safeReadStorage(sessionStorage, 'currentUser_huongsac', null);
    const savedViewMode = sessionStorage.getItem('viewMode_huongsac');
    const savedAdminTab = sessionStorage.getItem('adminTab_huongsac');
    const savedActiveNav = sessionStorage.getItem('activeNav_huongsac');
    const isSessionAdmin = Boolean(savedSessionUser && savedSessionUser.role === 'admin');

    return {
      viewMode: isSessionAdmin ? (savedViewMode || 'admin') : 'store',
      activeNav: savedActiveNav || 'home',
      allProducts: [],
      categories: ['Tất cả', 'Trái cây', 'Rau củ', 'Nông sản khô', 'Nấm tươi'],
      selectedCategory: 'Tất cả',
      priceFilter: 'all',
      searchKeyword: '',
      searchDropdownOpen: false,
      sortBy: 'default',
      cart: isSessionAdmin ? [] : safeReadStorage(localStorage, 'cart_huongsac', []),
      selectedProduct: null,
      detailQuantity: 1,
      detailTab: 'passport',
      flashSaleDiscount: 25,
      flashSaleDuration: 600,
      flashSaleRemaining: 600,
      flashSaleRound: 1,
      flashSaleIds: [1, 10, 24, 27],
      timerInterval: null,
      selectedBudget: 150000,
      budgetOptions: [
        { limit: 100000, label: 'Bữa ăn 1 - 2 người' },
        { limit: 150000, label: 'Gia đình 3 - 4 người (Freeship)' },
        { limit: 300000, label: 'Đầy đủ cả tuần (+Tặng quà)' }
      ],
      budgetCombo: [],
      realOrderNotificationVisible: false,
      latestRealOrderAlert: null,
      contactMessages: safeReadStorage(localStorage, 'messages_huongsac', []),
      contactForm: { name: '', contact: '', message: '' },
      reviews: [],
      reviewForm: { reviewerName: '', rating: 5, comment: '' },
      users: [],
      currentUser: savedSessionUser,
      authTab: 'login',
      authError: '',
      showPassword: false,
      loginForm: { username: '', password: '' },
      registerForm: { name: '', username: '', phone: '', email: '', address: '', password: '', confirmPassword: '' },
      profileForm: { name: '', phone: '', email: '', address: '', newPassword: '' },
      suppliers: [],
      supplierForm: { name: '', phone: '', location: '', mainCrop: '' },
      supplyLogs: [],
      supplyForm: { mode: 'IMPORT', productId: 1, supplier: 'HTX Nông Sản Xanh Trà Vinh', quantity: 25, importCost: 28000, note: '' },
      orders: [],
      adminTab: savedAdminTab || 'dashboard',
      adminSearch: '',
      adminCategoryFilter: 'Tất cả',
      stockFilter: 'all',
      showProductForm: false,
      isEditingProduct: false,
      productForm: {
        id: null, name: '', category: 'Trái cây', supplier: 'HTX Nông Sản Xanh Trà Vinh',
        costPrice: 20000, price: 30000, unit: 'kg', stock: 50, origin: '', badge: 'VietGAP', image: '', description: '', storage: ''
      },
      printData: null,
      checkoutForm: { name: '', phone: '', address: '', payment: 'COD', note: '' },
      toastMessage: ''
    };
  },
  watch: {
    viewMode(val) {
      sessionStorage.setItem('viewMode_huongsac', val);
    },
    adminTab(val) {
      sessionStorage.setItem('adminTab_huongsac', val);
    },
    activeNav(val) {
      sessionStorage.setItem('activeNav_huongsac', val);
    }
  },
  computed: {
    isAdmin() {
      return Boolean(this.currentUser && this.currentUser.role === 'admin');
    },
    unreadMessagesCount() {
      return this.contactMessages.filter(m => m.status === 'Chưa đọc').length;
    },
    searchMatches() {
      const rawKw = this.searchKeyword.trim();
      if (!rawKw) return [];

      const scored = [];
      this.allProducts.forEach(item => {
        const score = getProductSearchScore(item, rawKw);
        if (score > 0) scored.push({ item, score });
      });

      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const aStock = a.item.stock > 0 ? 1 : 0;
        const bStock = b.item.stock > 0 ? 1 : 0;
        return bStock - aStock;
      });

      return scored.map(entry => entry.item);
    },
    searchSuggestions() {
      return this.searchMatches.slice(0, 6);
    },
    filteredProducts() {
      const rawKw = this.searchKeyword.trim();
      let result = this.allProducts.filter(item => {
        let matchCategory = (this.selectedCategory === 'Tất cả') || (item.category === this.selectedCategory);
        let matchKeyword = !rawKw || getProductSearchScore(item, rawKw) > 0;
        let effPrice = this.getEffectivePrice(item);
        let matchPrice = true;
        if (this.priceFilter === 'under30') matchPrice = effPrice < 30000;
        else if (this.priceFilter === '30to60') matchPrice = effPrice >= 30000 && effPrice <= 60000;
        else if (this.priceFilter === 'over60') matchPrice = effPrice > 60000;

        return matchCategory && matchKeyword && matchPrice;
      });

      if (this.sortBy === 'price-asc') result.sort((a, b) => this.getEffectivePrice(a) - this.getEffectivePrice(b));
      else if (this.sortBy === 'price-desc') result.sort((a, b) => this.getEffectivePrice(b) - this.getEffectivePrice(a));
      else if (this.sortBy === 'stock-desc') result.sort((a, b) => b.stock - a.stock);
      else if (rawKw) result.sort((a, b) => getProductSearchScore(b, rawKw) - getProductSearchScore(a, rawKw));

      return result;
    },
    flashSaleProducts() {
      return this.allProducts.filter(p => this.flashSaleIds.includes(p.id));
    },
    formattedCountdown() {
      const hrs = String(Math.floor(this.flashSaleRemaining / 3600)).padStart(2, '0');
      const mins = String(Math.floor((this.flashSaleRemaining % 3600) / 60)).padStart(2, '0');
      const secs = String(this.flashSaleRemaining % 60).padStart(2, '0');
      return { hours: hrs, minutes: mins, seconds: secs };
    },
    flashSaleTimePercent() {
      return Math.round((this.flashSaleRemaining / this.flashSaleDuration) * 100);
    },
    budgetComboTotal() {
      return this.budgetCombo.reduce((sum, item) => sum + this.getEffectivePrice(item), 0);
    },
    cartNutritionSummary() {
      let totalKcal = 0;
      let vitaminSet = new Set();
      this.cart.forEach(item => {
        const p = this.allProducts.find(prod => prod.id === item.id) || item;
        const info = this.getNutritionInfo(p);
        totalKcal += info.kcal * item.quantity;
        vitaminSet.add(info.vitamin);
      });
      const servings = Math.max(1, Math.round(totalKcal / 450));
      return {
        totalKcal: totalKcal.toLocaleString('vi-VN'),
        servings: servings,
        vitamins: Array.from(vitaminSet).slice(0, 3).join(', ') || 'Chất xơ & Khoáng chất'
      };
    },
    totalCartItems() {
      return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    },
    totalCartPrice() {
      return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },
    shippingFee() {
      if (this.cart.length === 0 || this.totalCartPrice >= 150000) return 0;
      return 15000;
    },
    finalCheckoutPrice() {
      return this.totalCartPrice + this.shippingFee;
    },
    bankQrUrl() {
      const amount = this.finalCheckoutPrice;
      const info = encodeURIComponent(`HUONGSAC ${this.checkoutForm.phone || 'THANHTOAN'}`);
      return `https://img.vietqr.io/image/STB-070348914077-compact2.png?amount=${amount}&addInfo=${info}&accountName=KIEN%20KHANH%20DUY`;
    },
    adminFilteredProducts() {
      let kw = this.adminSearch.toLowerCase().trim();
      return this.allProducts.filter(p => {
        let matchKw = !kw || p.name.toLowerCase().includes(kw) || p.origin.toLowerCase().includes(kw) || (p.supplier && p.supplier.toLowerCase().includes(kw));
        let matchCat = (this.adminCategoryFilter === 'Tất cả') || (p.category === this.adminCategoryFilter);
        let matchStock = true;
        if (this.stockFilter === 'ok') matchStock = p.stock > 10;
        else if (this.stockFilter === 'low') matchStock = p.stock > 0 && p.stock <= 10;
        else if (this.stockFilter === 'out') matchStock = p.stock <= 0;
        return matchKw && matchCat && matchStock;
      });
    },
    lowStockProducts() {
      return this.allProducts.filter(item => item.stock <= 10);
    },
    totalInventoryCount() {
      return this.allProducts.reduce((sum, item) => sum + (Number(item.stock) || 0), 0);
    },
    totalInventoryValue() {
      return this.allProducts.reduce((sum, item) => sum + ((Number(item.stock) || 0) * item.price), 0);
    },
    totalInventoryCost() {
      return this.allProducts.reduce((sum, item) => sum + ((Number(item.stock) || 0) * (item.costPrice || Math.round(item.price * 0.7))), 0);
    },
    lowStockCount() {
      return this.allProducts.filter(item => item.stock <= 10).length;
    },
    outOfStockCount() {
      return this.allProducts.filter(item => item.stock <= 0).length;
    },
    pendingOrdersCount() {
      return this.orders.filter(o => o.status === 'Chờ xử lý').length;
    },
    totalRevenue() {
      return this.orders.filter(o => o.status !== 'Đã hủy').reduce((sum, o) => sum + o.total, 0);
    },
    estimatedProfit() {
      return Math.round(this.totalRevenue * 0.3);
    },
    userOrders() {
      if (!this.currentUser) return [];
      return this.orders.filter(o => o.userId === this.currentUser.username);
    },
    categoryStats() {
      const cats = ['Trái cây', 'Rau củ', 'Nông sản khô', 'Nấm tươi'];
      const totalStock = this.totalInventoryCount || 1;
      return cats.map(c => {
        const items = this.allProducts.filter(p => p.category === c);
        const stock = items.reduce((s, i) => s + (Number(i.stock) || 0), 0);
        const value = items.reduce((s, i) => s + ((Number(i.stock) || 0) * i.price), 0);
        return {
          category: c,
          count: items.length,
          stock: stock,
          value: value,
          percent: Math.round((stock / totalStock) * 100)
        };
      });
    }
  },
  methods: {
    onSearchInput(event) {
      if (event && event.target) {
        this.searchKeyword = event.target.value;
      }
      this.searchDropdownOpen = this.searchKeyword.trim().length > 0;
    },
    onSearchFocus() {
      if (this.searchKeyword.trim().length > 0) {
        this.searchDropdownOpen = true;
      }
    },
    clearSearch() {
      this.searchKeyword = '';
      this.searchDropdownOpen = false;
    },
    selectSuggestionProduct(product) {
      this.searchDropdownOpen = false;
      this.openProductDetail(product);
    },
    goToSearchResults() {
      this.searchDropdownOpen = false;
      if (this.searchKeyword.trim()) {
        this.selectedCategory = 'Tất cả';
        this.priceFilter = 'all';
      }
      this.navigateTo('products', 'danh-muc-nong-san');
    },
    quickTagSearch(tag) {
      this.searchKeyword = tag;
      this.selectedCategory = 'Tất cả';
      this.priceFilter = 'all';
      this.searchDropdownOpen = false;
      this.navigateTo('products', 'danh-muc-nong-san');
    },
    setupSearchOutsideClick() {
      document.addEventListener('click', (e) => {
        const wrapper = document.getElementById('heroSearchWrapper');
        if (wrapper && !wrapper.contains(e.target)) {
          this.searchDropdownOpen = false;
        }
      });
    },
    navigateTo(tab, sectionId = null) {
      this.viewMode = 'store';
      this.activeNav = tab;

      const navCollapse = document.getElementById('navbarNav') || document.querySelector('.navbar-collapse.show');
      if (navCollapse && navCollapse.classList.contains('show') && window.bootstrap) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
        bsCollapse.hide();
      }

      this.$nextTick(() => {
        if (tab === 'about' || tab === 'home' || !sectionId) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    initSystemData() {
      const isFakeSampleUser = (u) => Boolean(
        u &&
        u.role !== 'admin' &&
        u.password === 'User@123' &&
        (
          /^09(1234510[1-5]|391122(0[6-9]|1[0-2]))$/.test(String(u.phone || '')) ||
          (u.phone === '0900000000' && u.address === 'Khách hàng đánh giá trên web')
        )
      );
      const shouldCleanFakeSamples = !localStorage.getItem('cleanedAllFakeData_v3_huongsac');

      let savedUsers = safeReadStorage(localStorage, 'users_huongsac', null);
      if (!Array.isArray(savedUsers) || savedUsers.length === 0) {
        savedUsers = [deepClone(SECRET_ADMIN)];
        localStorage.setItem('users_huongsac', JSON.stringify(savedUsers));
      } else {
        let usersChanged = false;
        if (shouldCleanFakeSamples) {
          const filteredUsers = savedUsers.filter(u => !isFakeSampleUser(u));
          if (filteredUsers.length !== savedUsers.length) {
            savedUsers = filteredUsers;
            usersChanged = true;
          }
        }
        const adminIdx = savedUsers.findIndex(u => u.username === SECRET_ADMIN.username);
        if (adminIdx === -1) {
          savedUsers.unshift(deepClone(SECRET_ADMIN));
          usersChanged = true;
        }
        if (usersChanged) {
          localStorage.setItem('users_huongsac', JSON.stringify(savedUsers));
        }
      }
      this.users = savedUsers;

      const savedSessionUser = safeReadStorage(sessionStorage, 'currentUser_huongsac', null);
      if (savedSessionUser) {
        const freshUser = this.users.find(u => u.username.toLowerCase() === savedSessionUser.username.toLowerCase());
        if (!freshUser || freshUser.locked) {
          this.currentUser = null;
          this.viewMode = 'store';
          sessionStorage.removeItem('currentUser_huongsac');
          sessionStorage.removeItem('viewMode_huongsac');
        } else {
          this.currentUser = { ...freshUser };
          sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
        }
      }

      if (this.isAdmin) {
        this.cart = [];
      } else {
        this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      }

      let savedSuppliers = safeReadStorage(localStorage, 'suppliers_huongsac', null);
      const deletedSupplierIds = safeReadStorage(localStorage, 'deletedSupplierIds_huongsac', []);
      if (!Array.isArray(savedSuppliers)) {
        savedSuppliers = deepClone(DEFAULT_SUPPLIERS);
        localStorage.setItem('suppliers_huongsac', JSON.stringify(savedSuppliers));
      } else {
        let supUpdated = false;
        DEFAULT_SUPPLIERS.forEach(defSup => {
          if (!savedSuppliers.some(s => s.id === defSup.id) && !deletedSupplierIds.includes(defSup.id)) {
            savedSuppliers.push(deepClone(defSup));
            supUpdated = true;
          }
        });
        if (supUpdated) localStorage.setItem('suppliers_huongsac', JSON.stringify(savedSuppliers));
      }
      this.suppliers = savedSuppliers;

      let savedLogs = safeReadStorage(localStorage, 'supplyLogs_huongsac', null);
      if (!Array.isArray(savedLogs)) {
        savedLogs = deepClone(DEFAULT_LOGS);
        localStorage.setItem('supplyLogs_huongsac', JSON.stringify(savedLogs));
      } else if (shouldCleanFakeSamples) {
        const filteredLogs = savedLogs.filter(l => l && l.id !== 'PK88205' && l.id !== 'PK88206');
        if (filteredLogs.length !== savedLogs.length) {
          savedLogs = filteredLogs;
          localStorage.setItem('supplyLogs_huongsac', JSON.stringify(savedLogs));
        }
      }
      this.supplyLogs = savedLogs;

      let savedOrders = safeReadStorage(localStorage, 'orders_huongsac', null);
      if (!Array.isArray(savedOrders)) {
        savedOrders = [];
        localStorage.setItem('orders_huongsac', JSON.stringify(savedOrders));
      } else if (shouldCleanFakeSamples) {
        const filteredOrders = savedOrders.filter(o => o && !/^DH1001(0[1-9]|1[0-2])$/.test(String(o.id || '')));
        if (filteredOrders.length !== savedOrders.length) {
          savedOrders = filteredOrders;
          localStorage.setItem('orders_huongsac', JSON.stringify(savedOrders));
        }
      }
      this.orders = savedOrders;

      let savedReviews = safeReadStorage(localStorage, 'reviews_huongsac', null);
      if (!Array.isArray(savedReviews)) {
        savedReviews = [];
        localStorage.setItem('reviews_huongsac', JSON.stringify(savedReviews));
      } else if (shouldCleanFakeSamples) {
        const filteredReviews = savedReviews.filter(r => !(Number(r.id) >= 101 && Number(r.id) <= 112));
        if (filteredReviews.length !== savedReviews.length) {
          savedReviews = filteredReviews;
          localStorage.setItem('reviews_huongsac', JSON.stringify(savedReviews));
        }
      }
      if (shouldCleanFakeSamples) {
        localStorage.setItem('cleanedAllFakeData_v3_huongsac', '1');
      }
      this.reviews = savedReviews;

      let savedMessages = safeReadStorage(localStorage, 'messages_huongsac', null);
      if (!Array.isArray(savedMessages)) {
        savedMessages = [];
        localStorage.setItem('messages_huongsac', JSON.stringify(savedMessages));
      }
      this.contactMessages = savedMessages;

      if (this.currentUser && !this.isAdmin) this.prefillCheckout();
    },
    setupCrossTabSync() {
      window.addEventListener('storage', (e) => {
        if (!e.key || e.newValue === null) return;
        try {
          const parsed = JSON.parse(e.newValue);
          if (e.key === 'products_huongsac' && Array.isArray(parsed)) {
            this.allProducts = parsed;
            if (this.budgetCombo.length === 0) this.generateBudgetCombo();
          } else if (e.key === 'orders_huongsac' && Array.isArray(parsed)) {
            this.orders = parsed;
          } else if (e.key === 'supplyLogs_huongsac' && Array.isArray(parsed)) {
            this.supplyLogs = parsed;
          } else if (e.key === 'messages_huongsac' && Array.isArray(parsed)) {
            this.contactMessages = parsed;
          } else if (e.key === 'reviews_huongsac' && Array.isArray(parsed)) {
            this.reviews = parsed;
          } else if (e.key === 'suppliers_huongsac' && Array.isArray(parsed)) {
            this.suppliers = parsed;
          } else if (e.key === 'users_huongsac' && Array.isArray(parsed)) {
            this.users = parsed;
            if (this.currentUser) {
              const updated = parsed.find(u => u.username.toLowerCase() === this.currentUser.username.toLowerCase());
              if (!updated || updated.locked) {
                this.currentUser = null;
                this.viewMode = 'store';
                sessionStorage.removeItem('currentUser_huongsac');
                sessionStorage.removeItem('viewMode_huongsac');
                this.showToast('Tài khoản của bạn đã thay đổi trạng thái từ Quản trị viên!');
              } else {
                this.currentUser = { ...updated };
                sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
              }
            }
          } else if (e.key === 'cart_huongsac' && Array.isArray(parsed) && !this.isAdmin) {
            this.cart = parsed;
          } else if (e.key === 'flashSaleState_huongsac' && parsed && Array.isArray(parsed.ids)) {
            const now = Math.floor(Date.now() / 1000);
            this.flashSaleIds = parsed.ids;
            this.flashSaleRound = parsed.round || 1;
            this.flashSaleRemaining = Math.max(1, (parsed.endTime || now) - now);
          }
        } catch (err) {
          console.warn('Lỗi đồng bộ giữa các tab:', err);
        }
      });
    },
    loadProducts() {
      const savedProducts = safeReadStorage(localStorage, 'products_huongsac', null);
      if (Array.isArray(savedProducts) && savedProducts.length > 0) {
        this.allProducts = savedProducts;
        this.generateBudgetCombo();
      }
      this.fetchFromJsonFile(true);
    },
    normalizeProductItem(item) {
      const price = Number(item.price) || 0;
      const origin = item.origin || 'Vĩnh Long';
      return {
        ...item,
        id: Number(item.id),
        price: price,
        category: item.category === 'Rau c cú' ? 'Rau củ' : (item.category || 'Trái cây'),
        stock: item.stock !== undefined ? Number(item.stock) : 40,
        costPrice: item.costPrice ? Number(item.costPrice) : Math.round(price * 0.7),
        supplier: item.supplier || this.guessSupplier(origin),
        origin: origin,
        badge: item.badge || 'VietGAP'
      };
    },
    async fetchFromJsonFile(mergeWithExisting = false) {
      const cacheBuster = `?v=${Date.now()}`;
      const paths = [
        'json/products.json',
        './json/products.json',
        'data/products.json',
        './data/products.json',
        'dataj/products.json',
        'products.json'
      ];
      for (const path of paths) {
        try {
          const res = await fetch(path + cacheBuster, { cache: 'no-store' });
          if (!res.ok) continue;
          const rawText = await res.text();
          const cleanText = rawText.replace(/^\uFEFF/, '').replace(/\u00A0/g, ' ').trim();
          let data;
          try {
            data = JSON.parse(cleanText);
          } catch (parseErr) {
            const fixedText = cleanText.replace(/,\s*([}\]])/g, '$1');
            data = JSON.parse(fixedText);
          }

          if (Array.isArray(data) && data.length > 0) {
            const seenIds = new Set();
            const normalizedJson = [];
            data.forEach(rawItem => {
              const item = this.normalizeProductItem(rawItem);
              if (!isNaN(item.id) && !seenIds.has(item.id)) {
                seenIds.add(item.id);
                normalizedJson.push(item);
              }
            });

            if (mergeWithExisting) {
              const savedProducts = safeReadStorage(localStorage, 'products_huongsac', []);
              const deletedIds = safeReadStorage(localStorage, 'deletedProductIds_huongsac', []);

              if (Array.isArray(savedProducts) && savedProducts.length > 0) {
                const savedMap = new Map(savedProducts.map(p => [Number(p.id), p]));
                const merged = [];

                savedProducts.forEach(p => {
                  if (p.createdByAdmin && !seenIds.has(Number(p.id))) {
                    merged.push(p);
                  }
                });

                normalizedJson.forEach(jsonItem => {
                  if (deletedIds.includes(jsonItem.id)) return;
                  const existing = savedMap.get(jsonItem.id);
                  if (existing) {
                    if (existing.editedByAdmin) {
                      merged.push(existing);
                    } else {
                      merged.push({
                        ...jsonItem,
                        stock: existing.stock !== undefined ? Number(existing.stock) : jsonItem.stock,
                        costPrice: existing.costPrice || jsonItem.costPrice,
                        supplier: existing.supplier || jsonItem.supplier
                      });
                    }
                  } else {
                    merged.push(jsonItem);
                  }
                });

                this.allProducts = merged;
              } else {
                this.allProducts = normalizedJson;
              }
            } else {
              this.allProducts = normalizedJson;
            }

            this.saveProductsToStorage();
            this.generateBudgetCombo();
            if (!this.isAdmin) this.syncCartPricesWithSale();
            return;
          }
        } catch (err) {
          console.warn('Thử đường dẫn tiếp theo:', path, err.message);
        }
      }
    },
    guessSupplier(origin) {
      const o = (origin || '').toLowerCase();
      if (o.includes('trà vinh') || o.includes('cầu kè') || o.includes('cầu ngang')) return 'HTX Nông Sản Xanh Trà Vinh';
      if (o.includes('vĩnh long') || o.includes('bình minh') || o.includes('tam bình')) return 'Nhà Vườn Sinh Thái Vĩnh Long';
      if (o.includes('đà lạt') || o.includes('lâm đồng')) return 'Nông Trại Cầu Đất Đà Lạt';
      if (o.includes('đồng tháp') || o.includes('lai vung') || o.includes('cao lãnh')) return 'HTX Nông Sản Sen Hồng Đồng Tháp';
      if (o.includes('tiền giang') || o.includes('sóc trăng') || o.includes('cần thơ') || o.includes('hòa lộc')) return 'Vựa Đặc Sản Tiền Giang & Sóc Trăng';
      return 'HTX Trái Cây Đặc Sản Cái Mơn';
    },
    saveProductsToStorage() {
      localStorage.setItem('products_huongsac', JSON.stringify(this.allProducts));
    },
    startFlashSaleTimer() {
      const savedState = safeReadStorage(localStorage, 'flashSaleState_huongsac', null);
      const now = Math.floor(Date.now() / 1000);

      if (savedState && savedState.endTime > now && savedState.ids && savedState.ids.length === 4) {
        this.flashSaleIds = savedState.ids;
        this.flashSaleRound = savedState.round || 1;
        this.flashSaleRemaining = savedState.endTime - now;
      } else {
        this.saveFlashSaleState();
      }

      if (this.timerInterval) clearInterval(this.timerInterval);
      this.timerInterval = setInterval(() => {
        if (this.flashSaleRemaining > 1) {
          this.flashSaleRemaining--;
        } else {
          this.autoRotateFlashSale();
        }
      }, 1000);
    },
    autoRotateFlashSale() {
      const latestState = safeReadStorage(localStorage, 'flashSaleState_huongsac', null);
      const now = Math.floor(Date.now() / 1000);
      if (latestState && latestState.endTime > now + 5 && Array.isArray(latestState.ids)) {
        this.flashSaleIds = latestState.ids;
        this.flashSaleRound = latestState.round || this.flashSaleRound;
        this.flashSaleRemaining = latestState.endTime - now;
        if (!this.isAdmin) this.syncCartPricesWithSale();
        return;
      }

      const available = this.allProducts.filter(p => p.stock > 0 && !this.flashSaleIds.includes(p.id));
      const pool = available.length >= 4 ? available : this.allProducts.filter(p => p.stock > 0);
      if (pool.length >= 4) {
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        this.flashSaleIds = shuffled.slice(0, 4).map(p => p.id);
      }
      this.flashSaleRemaining = this.flashSaleDuration;
      this.flashSaleRound++;
      this.saveFlashSaleState();
      if (!this.isAdmin) this.syncCartPricesWithSale();
      this.showToast(`Đã hết phiên Sale cũ! Hệ thống tự động mở Phiên Sale #${this.flashSaleRound} với 4 nông sản mới!`);
    },
    saveFlashSaleState() {
      const endTime = Math.floor(Date.now() / 1000) + this.flashSaleRemaining;
      localStorage.setItem('flashSaleState_huongsac', JSON.stringify({
        ids: this.flashSaleIds,
        round: this.flashSaleRound,
        endTime: endTime
      }));
    },
    syncCartPricesWithSale() {
      if (this.isAdmin) return;
      this.cart.forEach(cartItem => {
        const prod = this.allProducts.find(p => p.id === cartItem.id);
        if (prod) {
          cartItem.price = this.getEffectivePrice(prod);
          cartItem.isSale = this.isProductOnSale(prod.id);
        }
      });
      this.saveCart();
    },
    isProductOnSale(productId) {
      return this.flashSaleIds.includes(productId);
    },
    getEffectivePrice(product) {
      if (!product) return 0;
      if (this.isProductOnSale(product.id)) {
        return Math.round((product.price * (100 - this.flashSaleDiscount)) / 1000) * 10;
      }
      return product.price;
    },
    selectBudgetTier(limit) {
      this.selectedBudget = limit;
      this.generateBudgetCombo();
    },
    shuffleBudgetCombo() {
      this.generateBudgetCombo();
      this.showToast('Đã phối lại thực đơn đi chợ mới theo ngân sách!');
    },
    generateBudgetCombo() {
      const inStock = this.allProducts.filter(p => p.stock > 0);
      if (inStock.length === 0) return;

      const veggies = inStock.filter(p => p.category === 'Rau củ').sort(() => 0.5 - Math.random());
      const mushrooms = inStock.filter(p => p.category === 'Nấm tươi').sort(() => 0.5 - Math.random());
      const fruits = inStock.filter(p => p.category === 'Trái cây').sort(() => 0.5 - Math.random());
      const dry = inStock.filter(p => p.category === 'Nông sản khô').sort(() => 0.5 - Math.random());

      let picked = [];
      let runningTotal = 0;

      const tryPick = (list) => {
        for (let item of list) {
          const price = this.getEffectivePrice(item);
          if (!picked.some(p => p.id === item.id) && (runningTotal + price <= this.selectedBudget)) {
            picked.push(item);
            runningTotal += price;
            return true;
          }
        }
        return false;
      };

      tryPick(veggies);
      tryPick(mushrooms);
      tryPick(fruits);
      if (this.selectedBudget >= 150000) tryPick(veggies);
      if (this.selectedBudget >= 250000) tryPick(dry);

      const remainingPool = [...inStock].sort(() => 0.5 - Math.random());
      for (let item of remainingPool) {
        if (picked.length >= 6) break;
        const price = this.getEffectivePrice(item);
        if (!picked.some(p => p.id === item.id) && (runningTotal + price <= this.selectedBudget)) {
          picked.push(item);
          runningTotal += price;
        }
      }

      this.budgetCombo = picked;
    },
    addBudgetComboToCart() {
      if (this.isAdmin) {
        this.showToast('Tài khoản Admin chỉ dùng để quản lý hệ thống, không thể mua hàng!');
        return;
      }
      if (this.budgetCombo.length === 0) return;
      this.budgetCombo.forEach(item => {
        this.addToCart(item, 1, true);
      });
      this.showToast(`Đã thêm trọn bộ ${this.budgetCombo.length} món từ Trợ lý Đi chợ vào giỏ hàng!`);
    },
    getCulinaryTips(product) {
      if (!product) return { prep: '', secret: '', dishes: [] };
      if (product.category === 'Rau củ') {
        return {
          prep: `Ngâm ${product.name} trong nước muối loãng 5-7 phút rồi rửa dưới vòi nước chảy nhẹ. Không nên cắt nhỏ trước khi rửa để tránh thất thoát Vitamin C và khoáng chất.`,
          secret: 'Khi luộc hoặc xào, thêm 1 chút muối và mở vung để rau giữ màu xanh ngọc bắt mắt và độ giòn tự nhiên.',
          dishes: [
            `${product.name} xào tỏi Lý Sơn / sốt dầu hào thanh đạm`,
            `Salad ${product.name} trộn dầu mè hoặc nấu canh tôm tươi miền Tây`,
            `Ép nước Detox thanh lọc cơ thể hoặc nhúng lẩu nấm`
          ]
        };
      }
      if (product.category === 'Nấm tươi') {
        return {
          prep: `Dùng dao cắt nhẹ phần gốc, chỉ rửa nhanh ${product.name} qua nước muối loãng trong 30 giây và để ráo. Tuyệt đối không ngâm nấm lâu trong nước vì nấm sẽ hút nước và mất độ ngọt dai.`,
          secret: 'Xé nấm theo chiều dọc bằng tay thay vì cắt dao sẽ giúp sợi nấm thấm gia vị đậm đà hơn.',
          dishes: [
            `Lẩu nấm tươi thập cẩm thanh ngọt chuẩn vị chay/mặn`,
            `${product.name} xào bơ tỏi hoặc kho tiêu xanh đậm đà`,
            `Nấm tẩm bột chiên giòn hoặc nướng giấy bạc sốt tiêu đen`
          ]
        };
      }
      if (product.category === 'Trái cây') {
        return {
          prep: `Rửa sạch vỏ ngoài của ${product.name}, ướp mát trong ngăn mát tủ lạnh khoảng 1-2 giờ trước khi thưởng thức để vị ngọt thanh và độ giòn đạt mức ngon nhất.`,
          secret: 'Không bọc kín bằng túi nilon khi trái còn ướt để giữ độ tươi lâu gấp đôi.',
          dishes: [
            `Thưởng thức tươi trực tiếp tráng miệng sau bữa ăn gia đình`,
            `Làm sinh tố đá xay, dầm sữa chua hoặc trà trái cây nhiệt đới`,
            `Đóng giỏ quà biếu sức khỏe sang trọng chuẩn đặc sản miền Tây`
          ]
        };
      }
      return {
        prep: `Bảo quản ${product.name} trong hũ kín nơi khô thoáng. Với các loại hạt/gạo, vo nhẹ tay để giữ trọn lớp cám giàu Vitamin nhóm B.`,
        secret: 'Rang sơ hoặc ngâm nước ấm 15 phút trước khi nấu giúp hạt mềm dẻo và dậy mùi thơm.',
        dishes: [
          `Nấu cơm thực dưỡng, nấu chè dưỡng nhan hoặc súp bổ dưỡng`,
          `Làm sữa hạt nguyên chất giàu dinh dưỡng cho buổi sáng`,
          `Dùng làm món ăn vặt lành mạnh hoặc gia vị tăng hương vị món chính`
        ]
      };
    },
    triggerRealOrderNotification(order) {
      if (!order || !order.items || order.items.length === 0) return;
      const firstItem = order.items[0];
      const prod = this.allProducts.find(p => p.id === firstItem.id) || firstItem;
      this.latestRealOrderAlert = {
        orderId: order.id,
        customerName: order.customer.name,
        address: order.customer.address,
        product: prod,
        qty: firstItem.quantity,
        time: 'Vừa đặt thành công'
      };
      this.realOrderNotificationVisible = true;
      setTimeout(() => {
        this.realOrderNotificationVisible = false;
      }, 8000);
    },
    getProductQrUrl(product) {
      const text = encodeURIComponent(`HUONGSAC-VIETGAP|SP:${product.name}|XUATXU:${product.origin}|NCC:${product.supplier}`);
      return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
    },
    getNutritionInfo(product) {
      if (!product) return { kcal: 300, vitamin: 'Vitamin C' };
      if (product.category === 'Trái cây') return { kcal: 420, vitamin: 'Vitamin C & A' };
      if (product.category === 'Rau củ') return { kcal: 190, vitamin: 'Chất xơ & Folate' };
      if (product.category === 'Nấm tươi') return { kcal: 240, vitamin: 'Đạm thực vật & Vitamin D' };
      return { kcal: 1450, vitamin: 'Omega & Tinh bột tốt' };
    },
    getProductReviews(productId) {
      return this.reviews.filter(r => r.productId === productId);
    },
    getAverageRating(productId) {
      const list = this.getProductReviews(productId);
      if (list.length === 0) return '5.0';
      const avg = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
      return avg.toFixed(1);
    },
    getReviewCount(productId) {
      return this.getProductReviews(productId).length;
    },
    submitReview() {
      if (!this.selectedProduct) return;
      const name = this.currentUser ? this.currentUser.name : this.reviewForm.reviewerName.trim();
      const uname = this.currentUser ? this.currentUser.username : name.toLowerCase().replace(/\s+/g, '');
      if (!name || !this.reviewForm.comment.trim()) return;

      const existingReview = this.reviews.find(r =>
        (r.username && r.username.toLowerCase() === uname.toLowerCase()) ||
        r.userName.toLowerCase() === name.toLowerCase()
      );

      if (existingReview) {
        const reviewedProd = this.allProducts.find(p => p.id === existingReview.productId);
        alert(`Tài khoản "${name}" đã đánh giá sản phẩm "${reviewedProd ? reviewedProd.name : '#' + existingReview.productId}". Mỗi khách hàng chỉ được đánh giá 1 sản phẩm duy nhất!`);
        return;
      }

      const hasBought = this.currentUser && this.orders.some(o =>
        o.userId === this.currentUser.username && o.items.some(i => i.id === this.selectedProduct.id)
      );

      const newRev = {
        id: Date.now(),
        productId: this.selectedProduct.id,
        username: uname,
        userName: name,
        rating: this.reviewForm.rating,
        comment: this.reviewForm.comment.trim(),
        date: new Date().toLocaleDateString('vi-VN'),
        verified: Boolean(hasBought)
      };

      this.reviews.unshift(newRev);
      localStorage.setItem('reviews_huongsac', JSON.stringify(this.reviews));
      this.reviewForm = { reviewerName: '', rating: 5, comment: '' };
      this.showToast('Cảm ơn bạn đã gửi đánh giá sản phẩm!');
    },
    openReviewFromOrder(productId) {
      const prod = this.allProducts.find(p => p.id === productId);
      if (!prod) return;
      const myOrdersModal = bootstrap.Modal.getInstance(document.getElementById('myOrdersModal'));
      if (myOrdersModal) myOrdersModal.hide();
      this.openProductDetail(prod, 'reviews');
    },
    reorderOldOrder(order) {
      if (this.isAdmin) return;
      let addedCount = 0;
      order.items.forEach(oldItem => {
        const currentProd = this.allProducts.find(p => p.id === oldItem.id);
        if (currentProd && currentProd.stock > 0) {
          const qtyToBuy = Math.min(oldItem.quantity, currentProd.stock);
          this.addToCart(currentProd, qtyToBuy, true);
          addedCount++;
        }
      });
      const myOrdersModal = bootstrap.Modal.getInstance(document.getElementById('myOrdersModal'));
      if (myOrdersModal) myOrdersModal.hide();

      if (addedCount > 0) {
        this.showToast(`Đã thêm lại ${addedCount} sản phẩm từ đơn #${order.id} vào giỏ hàng!`);
        new bootstrap.Modal(document.getElementById('cartModal')).show();
      } else {
        this.showToast('Các sản phẩm trong đơn cũ hiện đã tạm hết hàng!');
      }
    },
    addSupplyLog(type, product, qtyChange, supplier, note, totalCost = 0) {
      const log = {
        id: 'PK' + Math.floor(10000 + Math.random() * 90000),
        time: new Date().toLocaleString('vi-VN'),
        type: type,
        productName: product.name,
        unit: product.unit,
        qtyChange: qtyChange,
        newStock: product.stock,
        totalCost: totalCost,
        supplier: supplier || product.supplier || 'Kho Cửa hàng',
        note: note || '',
        actor: this.currentUser ? this.currentUser.name : 'Hệ thống'
      };
      this.supplyLogs.unshift(log);
      localStorage.setItem('supplyLogs_huongsac', JSON.stringify(this.supplyLogs));
    },
    resetDefaultData() {
      if (confirm('Khôi phục dữ liệu Sản phẩm, Nhà vườn, Tài khoản, Đơn đặt hàng và Đánh giá về mặc định ban đầu?')) {
        localStorage.removeItem('products_huongsac');
        localStorage.removeItem('deletedProductIds_huongsac');
        localStorage.removeItem('suppliers_huongsac');
        localStorage.removeItem('deletedSupplierIds_huongsac');
        localStorage.removeItem('supplyLogs_huongsac');
        localStorage.removeItem('users_huongsac');
        localStorage.removeItem('orders_huongsac');
        localStorage.removeItem('reviews_huongsac');
        localStorage.removeItem('messages_huongsac');
        this.initSystemData();
        this.fetchFromJsonFile(false);
        this.showToast('Đã khôi phục toàn bộ dữ liệu mặc định thành công!');
      }
    },
    formatPrice(price) {
      return Number(price || 0).toLocaleString('vi-VN') + ' đ';
    },
    resetFilters() {
      this.selectedCategory = 'Tất cả';
      this.priceFilter = 'all';
      this.searchKeyword = '';
      this.sortBy = 'default';
    },
    openProductDetail(product, defaultTab = 'passport') {
      this.selectedProduct = product;
      this.detailQuantity = 1;
      this.detailTab = defaultTab;
      new bootstrap.Modal(document.getElementById('productDetailModal')).show();
    },
    editProductFromStore(product) {
      this.viewMode = 'admin';
      this.adminTab = 'inventory';
      this.openProductForm(product);
    },
    addToCartFromModal() {
      if (this.selectedProduct) {
        this.addToCart(this.selectedProduct, this.detailQuantity);
        const modal = bootstrap.Modal.getInstance(document.getElementById('productDetailModal'));
        if (modal) modal.hide();
      }
    },
    addToCart(product, quantity = 1, silent = false) {
      if (this.isAdmin) {
        if (!silent) this.showToast('Tài khoản Admin chỉ dùng để quản lý web, không thể mua hàng!');
        return;
      }

      const currentProduct = this.allProducts.find(p => p.id === product.id);
      if (!currentProduct || currentProduct.stock <= 0) {
        if (!silent) this.showToast('Sản phẩm này hiện đã hết hàng!');
        return;
      }
      let cartItem = this.cart.find(item => item.id === product.id);
      let currentQty = cartItem ? cartItem.quantity : 0;

      if (currentQty + quantity > currentProduct.stock) {
        if (!silent) this.showToast(`Kho chỉ còn ${currentProduct.stock} ${currentProduct.unit} "${currentProduct.name}"!`);
        return;
      }

      const effectivePrice = this.getEffectivePrice(product);
      const onSale = this.isProductOnSale(product.id);

      if (cartItem) {
        cartItem.quantity += quantity;
        cartItem.price = effectivePrice;
        cartItem.isSale = onSale;
      } else {
        this.cart.push({
          id: product.id, name: product.name, price: effectivePrice,
          image: product.image, unit: product.unit, quantity: quantity, isSale: onSale
        });
      }
      this.saveCart();
      if (!silent) {
        this.showToast(`Đã thêm ${quantity} ${product.unit} "${product.name}" vào giỏ!`);
      }
    },
    changeQuantity(productId, delta) {
      let cartItem = this.cart.find(item => item.id === productId);
      let productInStock = this.allProducts.find(p => p.id === productId);
      if (cartItem) {
        if (delta > 0 && productInStock && cartItem.quantity + delta > productInStock.stock) {
          this.showToast(`Tồn kho tối đa là ${productInStock.stock} ${productInStock.unit}!`);
          return;
        }
        cartItem.quantity += delta;
        if (cartItem.quantity <= 0) {
          this.removeFromCart(productId);
          return;
        }
      }
      this.saveCart();
    },
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId);
      this.saveCart();
    },
    clearCart() {
      if (confirm('Xóa toàn bộ sản phẩm trong giỏ hàng?')) {
        this.cart = [];
        this.saveCart();
      }
    },
    saveCart() {
      if (this.isAdmin) return;
      localStorage.setItem('cart_huongsac', JSON.stringify(this.cart));
    },
    handleCheckout() {
      if (this.isAdmin) {
        alert('Tài khoản Admin không thể đặt mua hàng!');
        return;
      }
      if (this.cart.length === 0) return;

      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(this.checkoutForm.phone.trim())) {
        alert('Vui lòng nhập số điện thoại hợp lệ gồm 10 chữ số (bắt đầu bằng số 0)!');
        return;
      }

      const freshProducts = safeReadStorage(localStorage, 'products_huongsac', this.allProducts);
      if (Array.isArray(freshProducts) && freshProducts.length > 0) {
        this.allProducts = freshProducts;
      }

      for (let item of this.cart) {
        let p = this.allProducts.find(prod => prod.id === item.id);
        if (!p || p.stock < item.quantity) {
          alert(`Sản phẩm "${item.name}" không đủ số lượng tồn kho!`);
          return;
        }
      }

      const orderId = 'DH' + Math.floor(100000 + Math.random() * 900000);

      this.cart.forEach(item => {
        let p = this.allProducts.find(prod => prod.id === item.id);
        if (p) {
          p.stock -= item.quantity;
          this.addSupplyLog('EXPORT', p, -item.quantity, this.checkoutForm.name, `Xuất bán đơn #${orderId}`, item.price * item.quantity);
        }
      });
      this.saveProductsToStorage();

      const newOrder = {
        id: orderId,
        userId: this.currentUser ? this.currentUser.username : 'guest',
        customer: { ...this.checkoutForm },
        items: JSON.parse(JSON.stringify(this.cart)),
        freeGift: this.totalCartPrice >= 300000 ? '01 Bó Hành Lá & Ngò Rí Hữu Cơ' : null,
        shippingFee: this.shippingFee,
        total: this.finalCheckoutPrice,
        status: 'Chờ xử lý',
        createdAt: new Date().toLocaleString('vi-VN')
      };

      const freshOrders = safeReadStorage(localStorage, 'orders_huongsac', this.orders);
      freshOrders.unshift(newOrder);
      this.orders = freshOrders;
      localStorage.setItem('orders_huongsac', JSON.stringify(this.orders));

      this.triggerRealOrderNotification(newOrder);

      this.showToast(`Đặt hàng thành công! Mã đơn: #${newOrder.id}`);
      this.cart = [];
      this.saveCart();

      const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
      if (modal) modal.hide();
    },
    openAuthModal(tab) {
      this.authTab = tab;
      this.authError = '';
    },
    handleLogin() {
      this.authError = '';
      const inputUser = this.loginForm.username.trim().toLowerCase();
      const pw = this.loginForm.password;

      const freshUsers = safeReadStorage(localStorage, 'users_huongsac', this.users);
      if (Array.isArray(freshUsers) && freshUsers.length > 0) {
        this.users = freshUsers;
      }

      const found = this.users.find(u =>
        (u.username.toLowerCase() === inputUser || (u.email && u.email.toLowerCase() === inputUser)) &&
        u.password === pw
      );

      if (!found) {
        this.authError = 'Tên đăng nhập hoặc mật khẩu không chính xác!';
        return;
      }
      if (found.locked) {
        this.authError = 'Tài khoản này hiện đang bị khóa bởi Quản trị viên!';
        return;
      }

      this.currentUser = { ...found };
      sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));

      if (found.role === 'admin') {
        this.cart = [];
        this.viewMode = 'admin';
      } else {
        this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
        this.viewMode = 'store';
        this.prefillCheckout();
      }

      this.loginForm = { username: '', password: '' };

      const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
      if (modal) modal.hide();

      this.showToast(`Đăng nhập thành công! Xin chào ${found.name}.`);
    },
    handleRegister() {
      this.authError = '';
      const phoneRegex = /^0\d{9}$/;
      if (!phoneRegex.test(this.registerForm.phone.trim())) {
        this.authError = 'Số điện thoại phải gồm đúng 10 chữ số và bắt đầu bằng số 0!';
        return;
      }
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        this.authError = 'Mật khẩu xác nhận không khớp!';
        return;
      }
      const username = this.registerForm.username.trim();
      if (!username) {
        this.authError = 'Vui lòng nhập tên đăng nhập!';
        return;
      }

      const freshUsers = safeReadStorage(localStorage, 'users_huongsac', this.users);
      if (Array.isArray(freshUsers) && freshUsers.length > 0) {
        this.users = freshUsers;
      }

      if (this.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        this.authError = 'Tên đăng nhập này đã được sử dụng, vui lòng chọn tên khác!';
        return;
      }

      const newUser = {
        name: this.registerForm.name.trim(),
        username: username,
        phone: this.registerForm.phone.trim(),
        email: this.registerForm.email.trim(),
        address: this.registerForm.address.trim(),
        password: this.registerForm.password,
        role: 'customer',
        locked: false
      };

      this.users.push(newUser);
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));

      this.currentUser = { ...newUser };
      sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
      this.viewMode = 'store';
      this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      this.prefillCheckout();
      this.registerForm = { name: '', username: '', phone: '', email: '', address: '', password: '', confirmPassword: '' };

      const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
      if (modal) modal.hide();

      this.showToast(`Chào mừng thành viên mới ${newUser.name}!`);
    },
    openProfileModal() {
      if (!this.currentUser) return;
      this.profileForm = {
        name: this.currentUser.name,
        phone: this.currentUser.phone || '',
        email: this.currentUser.email || '',
        address: this.currentUser.address || '',
        newPassword: ''
      };
    },
    saveProfile() {
      const idx = this.users.findIndex(u => u.username === this.currentUser.username);
      if (idx !== -1) {
        this.users[idx].name = this.profileForm.name;
        this.users[idx].phone = this.profileForm.phone;
        this.users[idx].email = this.profileForm.email;
        this.users[idx].address = this.profileForm.address;
        if (this.profileForm.newPassword.trim().length >= 6) {
          this.users[idx].password = this.profileForm.newPassword.trim();
        }
        this.currentUser = { ...this.users[idx] };
        localStorage.setItem('users_huongsac', JSON.stringify(this.users));
        sessionStorage.setItem('currentUser_huongsac', JSON.stringify(this.currentUser));
        this.prefillCheckout();
        this.showToast('Đã lưu thông tin hồ sơ cá nhân!');
        const modal = bootstrap.Modal.getInstance(document.getElementById('profileModal'));
        if (modal) modal.hide();
      }
    },
    handleLogout() {
      this.currentUser = null;
      this.viewMode = 'store';
      sessionStorage.removeItem('currentUser_huongsac');
      sessionStorage.removeItem('viewMode_huongsac');
      sessionStorage.removeItem('adminTab_huongsac');
      this.cart = safeReadStorage(localStorage, 'cart_huongsac', []);
      this.checkoutForm = { name: '', phone: '', address: '', payment: 'COD', note: '' };
      this.showToast('Đã đăng xuất tài khoản!');
    },
    prefillCheckout() {
      if (this.currentUser && !this.isAdmin) {
        this.checkoutForm.name = this.currentUser.name || '';
        this.checkoutForm.phone = this.currentUser.phone || '';
        this.checkoutForm.address = this.currentUser.address || '';
      }
    },
    openSupplyModal(product) {
      this.supplyForm.mode = 'IMPORT';
      const targetProd = product || this.allProducts[0];
      if (targetProd) {
        this.supplyForm.productId = targetProd.id;
        this.supplyForm.supplier = targetProd.supplier || this.suppliers[0]?.name || 'HTX Nông Sản Xanh Trà Vinh';
        this.supplyForm.importCost = targetProd.costPrice || Math.round(targetProd.price * 0.7);
      }
      this.supplyForm.quantity = 30;
      this.supplyForm.note = 'Nhập nông sản đạt chuẩn VietGAP trong ngày';
      new bootstrap.Modal(document.getElementById('supplyModal')).show();
    },
    submitSupplyTicket() {
      const p = this.allProducts.find(item => item.id === this.supplyForm.productId);
      if (!p) return;

      const qty = Number(this.supplyForm.quantity) || 0;

      if (this.supplyForm.mode === 'IMPORT') {
        p.stock = (Number(p.stock) || 0) + qty;
        p.supplier = this.supplyForm.supplier;
        p.costPrice = Number(this.supplyForm.importCost) || p.costPrice;
        this.saveProductsToStorage();

        const totalCost = qty * (Number(this.supplyForm.importCost) || 0);
        this.addSupplyLog('IMPORT', p, qty, this.supplyForm.supplier, this.supplyForm.note, totalCost);
        this.showToast(`Đã nhập kho +${qty} ${p.unit} "${p.name}"!`);
      } else {
        if (qty > p.stock) {
          alert(`Số lượng hủy (${qty}) không thể lớn hơn tồn kho hiện tại (${p.stock})!`);
          return;
        }
        p.stock -= qty;
        this.saveProductsToStorage();
        const damageCost = qty * (p.costPrice || Math.round(p.price * 0.7));
        this.addSupplyLog('DAMAGE', p, -qty, 'Kiểm kê hao hụt', this.supplyForm.note, damageCost);
        this.showToast(`Đã trừ kho hao hụt -${qty} ${p.unit} "${p.name}"!`);
      }

      const modal = bootstrap.Modal.getInstance(document.getElementById('supplyModal'));
      if (modal) modal.hide();
    },
    quickSupply(product, amount) {
      product.stock = (Number(product.stock) || 0) + amount;
      this.saveProductsToStorage();
      const cost = amount * (product.costPrice || Math.round(product.price * 0.7));
      this.addSupplyLog('IMPORT', product, amount, product.supplier, 'Nhập bổ sung nhanh', cost);
      this.showToast(`Đã nhập nhanh +${amount} ${product.unit} cho "${product.name}"!`);
    },
    updateStockDirect(product) {
      if (product.stock < 0 || isNaN(product.stock)) product.stock = 0;
      this.saveProductsToStorage();
      this.addSupplyLog('DAMAGE', product, 0, 'Kiểm kê trực tiếp', `Cập nhật số lượng tồn thành ${product.stock}`, 0);
      this.showToast(`Đã cập nhật tồn kho "${product.name}": ${product.stock} ${product.unit}`);
    },
    countProductsBySupplier(supplierName) {
      return this.allProducts.filter(p => p.supplier === supplierName).length;
    },
    addSupplier() {
      const newSup = {
        id: 'NCC' + String(Date.now()).slice(-4),
        ...this.supplierForm
      };
      this.suppliers.push(newSup);
      localStorage.setItem('suppliers_huongsac', JSON.stringify(this.suppliers));
      this.supplierForm = { name: '', phone: '', location: '', mainCrop: '' };
      this.showToast(`Đã thêm đối tác "${newSup.name}"!`);
    },
    removeSupplier(id) {
      if (confirm('Xóa đối tác cung ứng này?')) {
        this.suppliers = this.suppliers.filter(s => s.id !== id);
        localStorage.setItem('suppliers_huongsac', JSON.stringify(this.suppliers));
        const deletedSup = safeReadStorage(localStorage, 'deletedSupplierIds_huongsac', []);
        if (!deletedSup.includes(id)) {
          deletedSup.push(id);
          localStorage.setItem('deletedSupplierIds_huongsac', JSON.stringify(deletedSup));
        }
      }
    },
    openProductForm(product = null) {
      if (product) {
        this.isEditingProduct = true;
        this.productForm = { ...product, costPrice: product.costPrice || Math.round(product.price * 0.7) };
      } else {
        this.isEditingProduct = false;
        this.productForm = {
          id: Date.now(), name: '', category: 'Trái cây', supplier: this.suppliers[0]?.name || 'HTX Nông Sản Xanh Trà Vinh',
          costPrice: 20000, price: 30000, unit: 'kg', stock: 50, origin: 'Vĩnh Long', badge: 'VietGAP', image: '',
          description: '', storage: 'Bảo quản nơi khô ráo, thoáng mát hoặc ngăn mát tủ lạnh.'
        };
      }
      this.showProductForm = true;
    },
    saveProductForm() {
      if (this.isEditingProduct) {
        const idx = this.allProducts.findIndex(p => p.id === this.productForm.id);
        if (idx !== -1) this.allProducts[idx] = { ...this.productForm, editedByAdmin: true };
        this.showToast(`Đã cập nhật "${this.productForm.name}"!`);
      } else {
        const maxId = this.allProducts.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0);
        this.productForm.id = maxId + 1;
        const createdItem = { ...this.productForm, createdByAdmin: true, editedByAdmin: true };
        this.allProducts.unshift(createdItem);
        this.addSupplyLog('IMPORT', createdItem, createdItem.stock, createdItem.supplier, 'Khởi tạo mặt hàng mới', createdItem.stock * createdItem.costPrice);
        this.showToast(`Đã thêm mặt hàng "${createdItem.name}"!`);
      }
      this.saveProductsToStorage();
      this.showProductForm = false;
    },
    deleteProduct(productId) {
      if (confirm('Bạn có chắc muốn xóa mặt hàng này khỏi hệ thống?')) {
        const numId = Number(productId);
        this.allProducts = this.allProducts.filter(p => Number(p.id) !== numId);
        this.saveProductsToStorage();
        const deletedIds = safeReadStorage(localStorage, 'deletedProductIds_huongsac', []);
        if (!deletedIds.includes(numId)) {
          deletedIds.push(numId);
          localStorage.setItem('deletedProductIds_huongsac', JSON.stringify(deletedIds));
        }
        this.showToast('Đã xóa nông sản khỏi kho!');
      }
    },
    updateOrderStatus(order) {
      if (order.status === 'Đã hủy' && !order.refundedStock) {
        order.items.forEach(item => {
          const p = this.allProducts.find(prod => prod.id === item.id);
          if (p) {
            p.stock += item.quantity;
            this.addSupplyLog('IMPORT', p, item.quantity, 'Hoàn kho đơn hủy', `Hoàn trả từ đơn #${order.id}`, 0);
          }
        });
        order.refundedStock = true;
        this.saveProductsToStorage();
      }
      localStorage.setItem('orders_huongsac', JSON.stringify(this.orders));
      this.showToast(`Đã cập nhật trạng thái đơn #${order.id}: ${order.status}`);
    },
    cancelOrderByCustomer(order) {
      if (confirm('Bạn có chắc chắn muốn hủy đơn hàng này?')) {
        order.status = 'Đã hủy';
        this.updateOrderStatus(order);
      }
    },
    getOrderStep(status) {
      if (status === 'Chờ xử lý') return 1;
      if (status === 'Đang đóng gói') return 2;
      if (status === 'Đang giao') return 3;
      if (status === 'Hoàn thành') return 4;
      return 0;
    },
    getOrderStatusClass(status) {
      if (status === 'Hoàn thành') return 'bg-success';
      if (status === 'Đang giao' || status === 'Đang đóng gói') return 'bg-primary';
      if (status === 'Đã hủy') return 'bg-danger';
      return 'bg-warning text-dark';
    },
    openPrintSupplyTicket(log) {
      this.printData = {
        title: log.type === 'IMPORT' ? 'PHIẾU NHẬP KHO NÔNG SẢN' : 'PHIẾU XUẤT / KIỂM KÊ KHO',
        code: log.id,
        date: log.time,
        partner: log.supplier,
        address: '',
        note: log.note,
        rows: [{ name: log.productName, unit: log.unit, qty: Math.abs(log.qtyChange), total: log.totalCost || 0 }],
        grandTotal: log.totalCost || 0
      };
      new bootstrap.Modal(document.getElementById('printModal')).show();
    },
    openPrintOrderInvoice(order) {
      this.printData = {
        title: 'HÓA ĐƠN GIAO NHẬN NÔNG SẢN',
        code: order.id,
        date: order.createdAt,
        partner: `${order.customer.name} - SĐT: ${order.customer.phone}`,
        address: order.customer.address,
        note: order.customer.note,
        rows: order.items.map(i => ({ name: i.name, unit: i.unit, qty: i.quantity, total: i.price * i.quantity })),
        grandTotal: order.total
      };
      new bootstrap.Modal(document.getElementById('printModal')).show();
    },
    toggleUserRole(user) {
      if (user.username === SECRET_ADMIN.username) return;
      user.role = user.role === 'admin' ? 'customer' : 'admin';
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      this.showToast(`Đã cấp quyền ${user.role} cho @${user.username}!`);
    },
    toggleUserLock(user) {
      if (user.username === SECRET_ADMIN.username) return;
      user.locked = !user.locked;
      localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      this.showToast(`${user.locked ? 'Đã khóa' : 'Đã mở khóa'} tài khoản @${user.username}!`);
    },
    deleteUser(username) {
      if (username === SECRET_ADMIN.username) return;
      if (confirm(`Xóa vĩnh viễn tài khoản @${username}?`)) {
        this.users = this.users.filter(u => u.username !== username);
        localStorage.setItem('users_huongsac', JSON.stringify(this.users));
      }
    },
    handleContactSubmit() {
      const newMsg = {
        id: 'TV' + Math.floor(1000 + Math.random() * 9000),
        name: this.contactForm.name.trim(),
        contact: this.contactForm.contact.trim(),
        message: this.contactForm.message.trim(),
        createdAt: new Date().toLocaleString('vi-VN'),
        status: 'Chưa đọc'
      };
      const freshMessages = safeReadStorage(localStorage, 'messages_huongsac', this.contactMessages);
      freshMessages.unshift(newMsg);
      this.contactMessages = freshMessages;
      localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));

      this.showToast(`Cảm ơn ${newMsg.name}! Yêu cầu tư vấn #${newMsg.id} đã được gửi tới Quản trị viên.`);
      this.contactForm = { name: '', contact: '', message: '' };
    },
    toggleMessageStatus(msg) {
      msg.status = msg.status === 'Chưa đọc' ? 'Đã tư vấn' : 'Chưa đọc';
      localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));
      this.showToast(`Đã cập nhật trạng thái thư #${msg.id}: ${msg.status}`);
    },
    deleteContactMessage(id) {
      if (confirm('Xóa tin nhắn tư vấn này khỏi hộp thư?')) {
        this.contactMessages = this.contactMessages.filter(m => m.id !== id);
        localStorage.setItem('messages_huongsac', JSON.stringify(this.contactMessages));
      }
    },
    exportInventoryCSV() {
      const headers = ['Mã SP', 'Tên Nông Sản', 'Danh Mục', 'Nhà Vườn Cung Ứng', 'Xuất Xứ', 'Giá Vốn', 'Giá Bán Lẻ', 'Đơn Vị', 'Tồn Kho', 'Tổng Giá Trị Bán'];
      const colWidths = [10, 32, 16, 34, 15, 16, 16, 14, 13, 22];
      const strCell = (ref, style, text) =>
        `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(text)}</t></is></c>`;
      const numCell = (ref, style, val) =>
        `<c r="${ref}" s="${style}"><v>${Number(val) || 0}</v></c>`;

      let rowsXml = '';
      let totalStock = 0;
      let totalValue = 0;

      this.allProducts.forEach((p, idx) => {
        const r = 5 + idx;
        const alt = idx % 2 === 1;
        const sLeft = alt ? 5 : 4;
        const sCenter = alt ? 7 : 6;
        const sMoney = alt ? 9 : 8;
        const stock = Number(p.stock) || 0;
        const price = Number(p.price) || 0;
        const costPrice = Number(p.costPrice) || Math.round(price * 0.7);
        const rowTotal = price * stock;
        const sStock = stock <= 0 ? 12 : (stock <= 10 ? 13 : (alt ? 11 : 10));

        totalStock += stock;
        totalValue += rowTotal;

        const rowCells =
          numCell(`A${r}`, sCenter, p.id) +
          strCell(`B${r}`, sLeft, p.name) +
          strCell(`C${r}`, sCenter, p.category) +
          strCell(`D${r}`, sLeft, p.supplier || '') +
          strCell(`E${r}`, sCenter, p.origin) +
          numCell(`F${r}`, sMoney, costPrice) +
          numCell(`G${r}`, sMoney, price) +
          strCell(`H${r}`, sCenter, p.unit) +
          numCell(`I${r}`, sStock, stock) +
          `<c r="J${r}" s="${sMoney}"><f>G${r}*I${r}</f><v>${rowTotal}</v></c>`;

        rowsXml += `<row r="${r}" ht="22" customHeight="1">${rowCells}</row>`;
      });

      const merges = [];
      let lastRow = 4;

      if (this.allProducts.length === 0) {
        let emptyCells = strCell('A5', 6, 'Hiện chưa có mặt hàng nông sản nào trong kho.');
        for (let c = 1; c < headers.length; c++) emptyCells += `<c r="${getExcelColLetter(c)}5" s="6"/>`;
        rowsXml += `<row r="5" ht="26" customHeight="1">${emptyCells}</row>`;
        merges.push('A5:J5');
        lastRow = 5;
      } else {
        const sumRow = 5 + this.allProducts.length;
        const lastDataRow = sumRow - 1;
        let sumCells = strCell(`A${sumRow}`, 18, `TỔNG CỘNG (${this.allProducts.length} MẶT HÀNG)`);
        for (let c = 1; c < 8; c++) sumCells += `<c r="${getExcelColLetter(c)}${sumRow}" s="18"/>`;
        sumCells += `<c r="I${sumRow}" s="20"><f>SUM(I5:I${lastDataRow})</f><v>${totalStock}</v></c>`;
        sumCells += `<c r="J${sumRow}" s="19"><f>SUM(J5:J${lastDataRow})</f><v>${totalValue}</v></c>`;
        rowsXml += `<row r="${sumRow}" ht="26" customHeight="1">${sumCells}</row>`;
        merges.push(`A${sumRow}:H${sumRow}`);
        lastRow = sumRow;
      }

      const subtitle = `Ngày xuất: ${new Date().toLocaleString('vi-VN')} | Quy mô: ${this.allProducts.length} mặt hàng | Tổng tồn: ${totalStock.toLocaleString('vi-VN')} đơn vị | Vốn ước tính: ${this.formatPrice(this.totalInventoryCost)}`;
      const blob = buildStyledXlsxBlob({
        sheetName: 'Ton Kho Nong San',
        title: 'BÁO CÁO TỒN KHO NÔNG SẢN - HƯƠNG SẮC ĐẤT PHÙ SA',
        subtitle,
        headers,
        colWidths,
        rowsXml,
        merges,
        lastRow
      });

      downloadBlobFile(blob, `Bao_Cao_Ton_Kho_HuongSac_${new Date().toISOString().slice(0, 10)}.xlsx`);
      this.showToast('Đã xuất Báo cáo Tồn kho Excel (.xlsx) thành công');
    },
    exportOrdersCSV() {
      const headers = ['Mã Đơn', 'Ngày Đặt', 'Khách Hàng', 'Số Điện Thoại', 'Địa Chỉ Giao Hàng', 'Chi Tiết Nông Sản', 'Thanh Toán', 'Tổng Tiền', 'Trạng Thái'];
      const colWidths = [14, 21, 22, 15, 32, 46, 14, 18, 17];
      const strCell = (ref, style, text) =>
        `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${escapeXmlValue(text)}</t></is></c>`;
      const numCell = (ref, style, val) =>
        `<c r="${ref}" s="${style}"><v>${Number(val) || 0}</v></c>`;

      let rowsXml = '';
      let validRevenue = 0;

      this.orders.forEach((o, idx) => {
        const r = 5 + idx;
        const alt = idx % 2 === 1;
        const sLeft = alt ? 5 : 4;
        const sCenter = alt ? 7 : 6;
        const sMoney = alt ? 9 : 8;
        const orderTotal = Number(o.total) || 0;
        if (o.status !== 'Đã hủy') validRevenue += orderTotal;

        const itemLines = Array.isArray(o.items)
          ? o.items.map(i => `- ${i.name} (x${i.quantity} ${i.unit})`)
          : [];
        if (o.freeGift) {
          itemLines.push(`+ Quà tặng: ${o.freeGift}`);
        }
        const itemsText = itemLines.join('\n');

        const wrappedItemLines = itemLines.reduce((sum, line) => sum + Math.max(1, Math.ceil(line.length / 40)), 0);
        const addressText = o.customer.address || '';
        const wrappedAddressLines = Math.max(1, Math.ceil(addressText.length / 26));
        const maxLines = Math.max(1, wrappedItemLines, wrappedAddressLines);
        const rowHeight = Math.max(26, maxLines * 18 + 10);

        const statusStyle = o.status === 'Hoàn thành'
          ? 14
          : (o.status === 'Đã hủy' ? 15 : (o.status === 'Chờ xử lý' ? 16 : 17));
        const payLabel = o.customer.payment === 'BANK' ? 'Chuyển khoản' : o.customer.payment;

        const rowCells =
          strCell(`A${r}`, sCenter, `#${o.id}`) +
          strCell(`B${r}`, sCenter, o.createdAt || '') +
          strCell(`C${r}`, sLeft, o.customer.name || '') +
          strCell(`D${r}`, sCenter, o.customer.phone || '') +
          strCell(`E${r}`, sLeft, addressText) +
          strCell(`F${r}`, sLeft, itemsText) +
          strCell(`G${r}`, sCenter, payLabel) +
          numCell(`H${r}`, sMoney, orderTotal) +
          strCell(`I${r}`, statusStyle, o.status || '');

        rowsXml += `<row r="${r}" ht="${rowHeight}" customHeight="1">${rowCells}</row>`;
      });

      const merges = [];
      let lastRow = 4;

      if (this.orders.length === 0) {
        let emptyCells = strCell('A5', 6, 'Hiện chưa có đơn đặt hàng nào trên hệ thống.');
        for (let c = 1; c < headers.length; c++) emptyCells += `<c r="${getExcelColLetter(c)}5" s="6"/>`;
        rowsXml += `<row r="5" ht="26" customHeight="1">${emptyCells}</row>`;
        merges.push('A5:I5');
        lastRow = 5;
      } else {
        const sumRow = 5 + this.orders.length;
        let sumCells = strCell(`A${sumRow}`, 18, `TỔNG DOANH THU HỢP LỆ (KHÔNG TÍNH ĐƠN HỦY)`);
        for (let c = 1; c < 7; c++) sumCells += `<c r="${getExcelColLetter(c)}${sumRow}" s="18"/>`;
        sumCells += numCell(`H${sumRow}`, 19, validRevenue);
        sumCells += strCell(`I${sumRow}`, 18, `${this.orders.length} đơn`);
        rowsXml += `<row r="${sumRow}" ht="26" customHeight="1">${sumCells}</row>`;
        merges.push(`A${sumRow}:G${sumRow}`);
        lastRow = sumRow;
      }

      const subtitle = `Ngày xuất: ${new Date().toLocaleString('vi-VN')} | Tổng số đơn: ${this.orders.length} | Doanh thu hợp lệ: ${this.formatPrice(validRevenue)}`;
      const blob = buildStyledXlsxBlob({
        sheetName: 'Bao Cao Don Hang',
        title: 'BÁO CÁO ĐƠN ĐẶT HÀNG - HƯƠNG SẮC ĐẤT PHÙ SA',
        subtitle,
        headers,
        colWidths,
        rowsXml,
        merges,
        lastRow
      });

      downloadBlobFile(blob, `Bao_Cao_Don_Hang_HuongSac_${new Date().toISOString().slice(0, 10)}.xlsx`);
      this.showToast('Đã xuất Báo cáo Đơn hàng Excel (.xlsx) thành công');
    },
    showToast(message) {
      this.toastMessage = message;
      const toastEl = document.getElementById('liveToast');
      if (!toastEl) return;
      const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
      toast.show();
    }
  },
  mounted() {
    this.initSystemData();
    this.loadProducts();
    this.startFlashSaleTimer();
    this.setupCrossTabSync();
    this.setupSearchOutsideClick();
  }
}).mount('#app');
