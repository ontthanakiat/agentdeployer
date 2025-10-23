#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const args = process.argv.slice(2);
const projectRoot = process.cwd();
const chatModesDir = path.join(projectRoot, '.github/chatmodes');
const cursorRulesDir = path.join(projectRoot, '.cursor/rules');

// Resolve repository root (directory of this script)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// สร้างโฟลเดอร์ถ้ายังไม่มี
if (!fs.existsSync(chatModesDir)) {
  fs.mkdirSync(chatModesDir, { recursive: true });
  console.log('📁 Created .github/chatmodes directory');
}

if (!fs.existsSync(cursorRulesDir)) {
  fs.mkdirSync(cursorRulesDir, { recursive: true });
  console.log('📁 Created .cursor/rules directory');
}

// แสดงคู่มือการใช้งาน
function printHelp() {
  const title = 'GitHub Copilot Agents & Cursor Rules Setup';
  console.log(`\n${title}\n`);
  console.log('Usage: npx copilot-setup [options]\n');
  console.log('Options:');
  console.log('  --all           Install all agent categories');
  console.log('  --development   Install development agents');
  console.log('  --testing       Install testing agents');
  console.log('  --ui-ux         Install UI/UX agents');
  console.log('  --business      Install business agents');
  console.log('  --ci-cd         Install CI/CD agents');
  console.log('  --cursor-rules  Install Cursor rules for Playwright testing');
  console.log('  --new <name>    Create a new custom chat mode file');
  console.log('  -h, --help      Show this help\n');
  console.log('Examples:');
  console.log('  npx copilot-setup --development');
  console.log('  npx copilot-setup --development --testing');
  console.log('  npx copilot-setup --cursor-rules');
  console.log('  npx copilot-setup --all --cursor-rules');
}

// คำนวณ path ของไฟล์ต้นทางภายใน repo ปัจจุบัน
function getTemplateRelativePath(flag) {
  switch (flag) {
    case '--testing':
      return path.join('testing', '🎭 tester.chatmode.md');
    case '--ui-ux':
      return path.join('ux_ui', 'uxdesigner.chatmode.md');
    case '--business':
      return path.join('business', 'business.chatmode.md');
    case '--development':
      return path.join('development', 'planner.chatmode.md');
    case '--ci-cd':
      return path.join('ci_cd', 'cicd.chatmode.md');
    default:
      return null;
  }
}

// ฟังก์ชันคัดลอกไฟล์จากโฟลเดอร์ template ภายใน repo
function copyChatModeFromRepo(relativePath) {
  const src = path.join(__dirname, relativePath);
  const fileName = path.basename(relativePath);
  const dest = path.join(chatModesDir, fileName);

  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`✅ Created ${fileName}`);
  } else {
    console.warn(`⚠️ Template not found: ${src}`);
  }
}

// สร้างไฟล์ chat mode ใหม่จากชื่อที่กำหนด
function createNewChatMode(name) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const fileName = `${slug}.chatmode.md`;
  const dest = path.join(chatModesDir, fileName);

  if (fs.existsSync(dest)) {
    console.warn(`⚠️ File already exists: ${dest}`);
    return;
  }

  const content = `---\nname: ${name}\ndescription: Custom chat mode\ntools: []\n---\n\n# Instructions\nDescribe how this chat mode should behave.\n`;
  fs.writeFileSync(dest, content, 'utf8');
  console.log(`🆕 Created ${fileName}`);
}

// คัดลอก Cursor rules แบบ recursive
function copyCursorRules() {
  const sourceRulesDir = path.join(__dirname, 'cursor', 'rules');
  
  if (!fs.existsSync(sourceRulesDir)) {
    console.warn(`⚠️ Cursor rules directory not found: ${sourceRulesDir}`);
    return;
  }

  function copyDirectoryRecursive(src, dest) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    const items = fs.readdirSync(src);
    
    for (const item of items) {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      const stat = fs.statSync(srcPath);

      if (stat.isDirectory()) {
        copyDirectoryRecursive(srcPath, destPath);
      } else if (item.endsWith('.mdc')) {
        fs.copyFileSync(srcPath, destPath);
        const relativePath = path.relative(projectRoot, destPath);
        console.log(`✅ Created ${relativePath}`);
      }
    }
  }

  copyDirectoryRecursive(sourceRulesDir, cursorRulesDir);
}

// ตรวจ args เช่น --testing, --ui-ux, --business
const templateFlags = ['--testing', '--ui-ux', '--business', '--development', '--ci-cd'];

// validate flags and show help for unknown/short-dash flags
const known = new Set(['--all', '--new', '--cursor-rules', '--help', '-h', ...templateFlags]);
const hasShortDash = args.some(a => /^-[^-]/.test(a));
const hasUnknown = args.some(a => a.startsWith('-') && !known.has(a));
if (args.length === 0 || hasShortDash || hasUnknown || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
}

let didWork = false;
for (const flag of templateFlags) {
  if (args.includes(flag)) {
    const rel = getTemplateRelativePath(flag);
    if (rel) {
      copyChatModeFromRepo(rel);
      didWork = true;
    }
  }
}

// ติดตั้งทั้งหมดในครั้งเดียว
if (args.includes('--all')) {
  for (const flag of templateFlags) {
    const rel = getTemplateRelativePath(flag);
    if (rel) {
      copyChatModeFromRepo(rel);
      didWork = true;
    }
  }
}

// รองรับคำสั่งสร้างไฟล์ใหม่: --new "My Mode"
const newIdx = args.indexOf('--new');
if (newIdx !== -1) {
  const providedName = args[newIdx + 1];
  if (!providedName || providedName.startsWith('--')) {
    console.warn('⚠️ Usage: --new "Name of Chat Mode"');
  } else {
    createNewChatMode(providedName);
    didWork = true;
  }
}

// รองรับคำสั่งติดตั้ง Cursor rules: --cursor-rules
if (args.includes('--cursor-rules')) {
  copyCursorRules();
  didWork = true;
}

if (didWork) {
  console.log('\n✨ Setup complete!');
  if (args.some(flag => templateFlags.includes(flag) || flag === '--all' || flag === '--new')) {
    console.log('📍 Chat modes location: .github/chatmodes/');
  }
  if (args.includes('--cursor-rules')) {
    console.log('📍 Cursor rules location: .cursor/rules/');
  }
}
