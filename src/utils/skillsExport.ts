export interface ExportableSkill {
    name: string;
    category: string;
    level: string;
    color: string;
    featured?: boolean;
}

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt

function hexToPdfRgb(hex: string): string {
    const clean = hex.replace("#", "");
    const num = parseInt(clean.length === 3
        ? clean.split("").map((c) => c + c).join("")
        : clean, 16);
    const r = ((num >> 16) & 255) / 255;
    const g = ((num >> 8) & 255) / 255;
    const b = (num & 255) / 255;
    return `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)}`;
}

function escapePdfText(input: string): string {
    return input
        .replace(/[^\x20-\x7E]/g, "-")
        .replace(/\\/g, "\\\\")
        .replace(/\(/g, "\\(")
        .replace(/\)/g, "\\)");
}

function pdfRect(x: number, yTop: number, w: number, h: number, fillHex?: string, strokeHex?: string, lineWidth = 1): string {
    const yBottom = PAGE_H - yTop - h;
    const lines: string[] = [];
    if (fillHex) lines.push(`${hexToPdfRgb(fillHex)} rg`);
    if (strokeHex) {
        lines.push(`${lineWidth.toFixed(2)} w`);
        lines.push(`${hexToPdfRgb(strokeHex)} RG`);
    }
    const op = fillHex && strokeHex ? "B" : fillHex ? "f" : "S";
    lines.push(`${x.toFixed(2)} ${yBottom.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
    return lines.join("\n");
}

function pdfText(
    str: string,
    x: number,
    yTop: number,
    size: number,
    hex: string,
    font: "F1" | "F2" | "F3" = "F1"
): string {
    const yBaseline = PAGE_H - yTop;
    return `BT /${font} ${size.toFixed(1)} Tf ${hexToPdfRgb(hex)} rg 1 0 0 1 ${x.toFixed(2)} ${yBaseline.toFixed(2)} Tm (${escapePdfText(str)}) Tj ET`;
}

export function buildSkillsPdfBlob(skills: ExportableSkill[], categoryLabel: string): Blob {
    const ops: string[] = [];

    // Full rich black canvas
    ops.push(pdfRect(0, 0, PAGE_W, PAGE_H, "#050505"));

    // Header band
    ops.push(pdfRect(36, 32, PAGE_W - 72, 74, "#121212", "#D4AF37", 1.2));
    ops.push(pdfText("SUDHAGAR M  |  TECHNICAL STACK", 52, 54, 10, "#D4AF37", "F2"));
    ops.push(pdfText("What I Do - Skills", 52, 78, 22, "#FFF1B8", "F2"));
    ops.push(
        pdfText(
            `Category: ${categoryLabel}   (${skills.length} ${skills.length === 1 ? "Skill" : "Skills"})`,
            52,
            95,
            9.5,
            "#D4D4D8",
            "F1"
        )
    );

    // 3-column grid layout for skill cards
    const marginX = 36;
    const contentW = PAGE_W - marginX * 2;
    const cols = 3;
    const gapX = 14;
    const gapY = 14;
    const cardW = (contentW - gapX * (cols - 1)) / cols;
    const cardH = 92;
    const startY = 126;
    const maxPerPage = 18; // 6 rows x 3 cols fits single A4 page cleanly

    const visibleSkills = skills.slice(0, maxPerPage);

    visibleSkills.forEach((skill, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = marginX + col * (cardW + gapX);
        const y = startY + row * (cardH + gapY);

        // Card container (featured gets gold outline, standard clean charcoal)
        ops.push(
            pdfRect(
                x,
                y,
                cardW,
                cardH,
                "#121212",
                skill.featured ? "#D4AF37" : "#262626",
                skill.featured ? 1.2 : 0.75
            )
        );

        // Left accent bar in skill's color
        ops.push(pdfRect(x, y, 4, cardH, skill.color));

        // Category label
        ops.push(pdfText(skill.category.toUpperCase(), x + 14, y + 20, 7.5, "#D4AF37", "F2"));

        // Core highlight badge
        if (skill.featured) {
            ops.push(pdfRect(x + cardW - 44, y + 10, 34, 14, "#D4AF37"));
            ops.push(pdfText("CORE", x + cardW - 39, y + 20, 7.5, "#050505", "F2"));
        }

        // Skill name (wrap neatly if very long)
        const nameText = skill.name.length > 18 ? `${skill.name.slice(0, 17)}...` : skill.name;
        ops.push(pdfText(nameText, x + 14, y + 48, 12.5, "#FFFFFF", "F2"));

        // Level pill bar + text
        ops.push(pdfRect(x + 14, y + 60, cardW - 26, 18, "#1A1A1A", "#2E2E2E", 0.5));
        ops.push(pdfText(skill.level, x + 21, y + 72, 8.5, "#D4D4D8", "F1"));
    });

    // Footer
    ops.push(pdfRect(36, PAGE_H - 48, PAGE_W - 72, 1, "#D4AF37"));
    ops.push(
        pdfText(
            "Sudhagar M - Software Engineer & ML Data Specialist",
            36,
            PAGE_H - 28,
            8.5,
            "#A1A1AA",
            "F3"
        )
    );
    ops.push(pdfText("sudhagarmurugan06@gmail.com", PAGE_W - 155, PAGE_H - 28, 8.5, "#D4AF37", "F1"));

    const contentStream = ops.join("\n");
    const encoder = new TextEncoder();
    const streamBytes = encoder.encode(contentStream).length;

    const objects: string[] = [
        "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> >>\nendobj\n`,
        `4 0 obj\n<< /Length ${streamBytes} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
        "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>\nendobj\n",
        "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold >>\nendobj\n",
        "7 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >>\nendobj\n",
    ];

    const header = "%PDF-1.4\n";
    let offset = encoder.encode(header).length;
    const offsets: number[] = [0];

    for (const obj of objects) {
        offsets.push(offset);
        offset += encoder.encode(obj).length;
    }

    const xrefStart = offset;
    const xrefLines: string[] = [
        "xref\n",
        `0 ${objects.length + 1}\n`,
        "0000000000 65535 f \n",
    ];
    for (let i = 1; i <= objects.length; i++) {
        xrefLines.push(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }

    const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
    const fullPdfString = header + objects.join("") + xrefLines.join("") + trailer;

    return new Blob([encoder.encode(fullPdfString)], { type: "application/pdf" });
}

function triggerChromeDownload(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadSkillsPdf(skills: ExportableSkill[], categoryLabel: string): void {
    const safeCategory = categoryLabel.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    const filename = categoryLabel === "All"
        ? "Sudhagar_M_Skills.pdf"
        : `Sudhagar_M_Skills_${safeCategory}.pdf`;
    const blob = buildSkillsPdfBlob(skills, categoryLabel);
    triggerChromeDownload(blob, filename);
}

export function downloadSkillsJson(skills: ExportableSkill[], categoryLabel: string): void {
    const safeCategory = categoryLabel.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
    const filename = categoryLabel === "All"
        ? "Sudhagar_M_Skills.json"
        : `Sudhagar_M_Skills_${safeCategory}.json`;

    const payload = {
        author: "Sudhagar M",
        title: "What I Do - Technical Skills",
        categoryFilter: categoryLabel,
        totalSkills: skills.length,
        skills: skills.map(({ name, category, level, featured }) => ({
            name,
            category,
            level,
            coreHighlight: Boolean(featured),
        })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    triggerChromeDownload(blob, filename);
}
