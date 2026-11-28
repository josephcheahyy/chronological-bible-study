#!/usr/bin/env node
/**
 * Cross-platform secret & PII scanner.
 * Usage:
 *   node scripts/secret-scan.mjs           # Full candidate-repo audit
 *   node scripts/secret-scan.mjs --staged  # Pre-commit hook mode (staged files + diff)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const STAGED_MODE = process.argv.includes('--staged');
const ROOT = process.cwd();

// Build patterns dynamically so this scanner file never triggers its own rules.
const BLOCKED_FILENAME_RULES = [
  {
    name: 'Environment secret file (.env*)',
    test: (file) => {
      const base = path.basename(file);
      return (base === '.env' || base.startsWith('.env.')) && base !== '.env.example';
    },
  },
  {
    name: 'Private key or certificate file',
    test: (file) => /\.(pem|key|p12|pfx|crt)$/i.test(file),
  },
  {
    name: 'Credentials / service-account JSON file',
    test: (file) => /(credentials|service-account)/i.test(path.basename(file)),
  },
  {
    name: 'Local AI / agent scratch folder',
    test: (file) =>
      /(^|\/)\.(agent|agents|claude|gemini|cursor|windsurf|secrets)(\/|$)/i.test(
        file.replaceAll('\\', '/'),
      ),
  },
];

const CONTENT_PATTERNS = [
  { name: 'OpenAI / Stripe style secret key', regex: new RegExp('\\b' + 'sk' + '-[A-Za-z0-9_-]{16,}', 'g') },
  { name: 'GitHub Classic PAT', regex: new RegExp('\\b' + 'ghp' + '_[A-Za-z0-9]{20,}', 'g') },
  { name: 'GitHub Fine-Grained PAT', regex: new RegExp('\\b' + 'github_' + 'pat_[A-Za-z0-9_]{20,}', 'g') },
  { name: 'GitHub OAuth Token', regex: new RegExp('\\b' + 'gho' + '_[A-Za-z0-9]{20,}', 'g') },
  { name: 'Google API Key', regex: new RegExp('\\b' + 'AI' + 'za[0-9A-Za-z_-]{20,}', 'g') },
  { name: 'AWS Access Key ID', regex: new RegExp('\\b' + 'AK' + 'IA[0-9A-Z]{16}\\b', 'g') },
  { name: 'Slack Token', regex: new RegExp('\\b' + 'xox' + '[baprs]-[0-9A-Za-z-]{10,}', 'g') },
  { name: 'PEM Private Key Block', regex: new RegExp('-----BEGIN [A-Z ]*' + 'PRIVATE KEY-----', 'g') },
  { name: 'Hardcoded Bearer Token', regex: new RegExp('Bearer\\s+[A-Za-z0-9._-]{16,}', 'g') },
  {
    name: 'Hardcoded Secret Assignment',
    regex: new RegExp(
      '\\b(?:API_KEY|SECRET_KEY|ACCESS_TOKEN|PRIVATE_KEY|AUTH_TOKEN)\\s*[:=]\\s*[\'"][^\'"]{8,}[\'"]',
      'gi',
    ),
  },
  { name: 'Windows User Directory Path', regex: new RegExp('[A-Za-z]:\\\\' + 'Users\\\\', 'gi') },
  { name: 'Local Drive Absolute Path', regex: new RegExp('\\b[A-Za-z]:\\\\[A-Za-z0-9 _.-]+\\\\', 'g') },
  { name: 'Personal Email Address', regex: /\b[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com\b|example\.com\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g },
];

const IGNORE_DIRS = new Set(['node_modules', 'dist', 'dist-ssr', '.git', '.vite', 'coverage']);

function walkFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else {
      out.push(path.relative(ROOT, full).replaceAll('\\', '/'));
    }
  }
  return out;
}

function scanText(file, content, findings) {
  // Skip scanning the scanner script itself for regex definitions
  if (file === 'scripts/secret-scan.mjs') return;
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of CONTENT_PATTERNS) {
      rule.regex.lastIndex = 0;
      const match = rule.regex.exec(line);
      if (match) {
        findings.push({
          file,
          line: idx + 1,
          rule: rule.name,
          snippet: match[0].slice(0, 32) + (match[0].length > 32 ? '...' : ''),
        });
      }
    }
  });
}

function runStagedScan() {
  const findings = [];
  const rawFiles = execFileSync(
    'git',
    ['diff', '--cached', '--name-only', '--diff-filter=ACMR'],
    { encoding: 'utf8' },
  );
  const stagedFiles = rawFiles
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  for (const file of stagedFiles) {
    for (const rule of BLOCKED_FILENAME_RULES) {
      if (rule.test(file)) {
        findings.push({ file, line: 0, rule: `Blocked filename: ${rule.name}`, snippet: file });
      }
    }

    if (file === 'scripts/secret-scan.mjs') continue;

    // Scan staged blob content directly from Git index
    try {
      const stagedContent = execFileSync('git', ['show', `:${file}`], {
        encoding: 'utf8',
        maxBuffer: 10 * 1024 * 1024,
      });
      scanText(file, stagedContent, findings);
    } catch {
      // Binary or removed file
    }
  }

  return { scannedCount: stagedFiles.length, findings };
}

function runRepoAudit() {
  const findings = [];
  const files = walkFiles(ROOT);
  const textExts = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.html', '.css', '.md', '.example', '']);

  for (const file of files) {
    for (const rule of BLOCKED_FILENAME_RULES) {
      if (rule.test(file)) {
        findings.push({ file, line: 0, rule: `Blocked filename: ${rule.name}`, snippet: file });
      }
    }
    const ext = path.extname(file).toLowerCase();
    if (!textExts.has(ext) && !file.endsWith('.gitignore') && !file.endsWith('pre-commit')) continue;
    if (file === 'package-lock.json') continue;

    const full = path.join(ROOT, file);
    try {
      const content = fs.readFileSync(full, 'utf8');
      scanText(file, content, findings);
    } catch {
      // Ignore unreadable files
    }
  }

  return { scannedCount: files.length, findings };
}

const { scannedCount, findings } = STAGED_MODE ? runStagedScan() : runRepoAudit();

if (findings.length > 0) {
  console.error(`\n[SECRET-GUARD] BLOCKED — ${findings.length} potential secret/PII issue(s) found:\n`);
  for (const f of findings) {
    console.error(`  - ${f.file}${f.line ? `:${f.line}` : ''} [${f.rule}] -> ${f.snippet}`);
  }
  console.error('\nRemove sensitive files/strings before committing.\n');
  process.exit(1);
} else {
  console.log(
    `[SECRET-GUARD] PASS — Scanned ${scannedCount} ${STAGED_MODE ? 'staged' : 'workspace'} file(s). 0 secrets/PII detected.`,
  );
}
