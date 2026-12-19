import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const portfolioTs = fs.readFileSync(path.join(root, "src/data/portfolio.ts"), "utf8");

test("required WebP visual and PDF resume assets exist and are compact", () => {
  const requiredAssets = [
    ["public/images/chandru-portrait.webp", 150000],
    ["public/images/projects/deception-network.webp", 150000],
    ["public/images/projects/a2c-dashboard.webp", 150000],
    ["public/images/projects/bj-jewellers.webp", 150000],
    ["public/images/projects/bj-rate-tracker.webp", 150000],
    ["public/images/projects/digipin-geocoding.webp", 150000],
    ["public/resume/Chandru_B_Professional_Resume.pdf", 300000],
    ["public/resume/Chandru_B_ATS_Resume.pdf", 150000],
  ];
  for (const [rel, maxSize] of requiredAssets) {
    const full = path.join(root, rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    const sz = fs.statSync(full).size;
    assert.ok(sz > 1024, `Asset unexpectedly small: ${rel}`);
    assert.ok(sz <= maxSize, `Asset too heavy (${sz} bytes > ${maxSize}): ${rel}`);
  }
});

test("resume PDFs begin with valid PDF header and obsolete placeholder is removed", () => {
  for (const file of [
    "public/resume/Chandru_B_Professional_Resume.pdf",
    "public/resume/Chandru_B_ATS_Resume.pdf",
  ]) {
    const pdfHead = fs
      .readFileSync(path.join(root, file))
      .subarray(0, 8)
      .toString("ascii");
    assert.ok(pdfHead.startsWith("%PDF-1.4"), `Invalid PDF header in ${file}`);
  }
  assert.equal(
    fs.existsSync(path.join(root, "public/resume/Chandru_B_Resume.pdf")),
    false,
    "Obsolete placeholder resume PDF should be removed"
  );
});

test("all 14 project slugs are defined and unique", () => {
  const projectsBlock = portfolioTs
    .split("export const PROJECTS: Project[] =")[1]
    .split("export const EXPERIENCE:")[0];
  const slugs = Array.from(projectsBlock.matchAll(/slug:\s*"([^"]+)"/g)).map((m) => m[1]);
  assert.equal(slugs.length, 14, `Expected 14 projects, found ${slugs.length}`);
  assert.equal(new Set(slugs).size, 14, "Duplicate project slugs found");
});

test("no sensitive credentials or hardcoded localhost URLs in src/", () => {
  assert.equal(portfolioTs.includes("smartinternz"), false);
  assert.equal(portfolioTs.includes("W6gSbsb0"), false);
  assert.equal(portfolioTs.includes("localhost"), false);
});
