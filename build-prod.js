/**
 * 本番環境用ビルドスクリプト
 * ビルド後にdist/ディレクトリに本番用ファイルを準備します
 */

import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// パス設定
const distDir = join(__dirname, 'dist');
const legacyHtmlPath = join(__dirname, 'legacy', 'index.html');
const distHtmlPath = join(distDir, 'index.html');

// distディレクトリが存在しない場合は作成
if (!existsSync(distDir)) {
    mkdirSync(distDir, { recursive: true });
}

// legacy/index.htmlをdist/index.htmlにコピーし、スクリプトタグを本番用に変更
if (existsSync(legacyHtmlPath)) {
    console.log('本番用HTMLファイルをdist/に生成しています...');
    let html = readFileSync(legacyHtmlPath, 'utf-8');
    
    // 開発用のスクリプトタグを本番用に変更
    html = html.replace(
        /<script type="module" src="\/react-features\/main\.jsx"><\/script>/,
        '<script src="./react-app.js"></script>'
    );
    
    // 静的ファイルのパスを調整（dist/内にコピーするため）
    html = html.replace(/href="styles\.css"/g, 'href="./styles.css"');
    html = html.replace(/src="legacy\.js"/g, 'src="./legacy.js"');
    
    writeFileSync(distHtmlPath, html, 'utf-8');
    console.log('✓ dist/index.html を生成しました');
} else {
    console.log('警告: legacy/index.htmlが見つかりません。');
}

// 静的ファイルをdist/にコピー（legacy/フォルダから）
const staticFiles = [
  { src: 'legacy/styles.css', dest: 'styles.css' },
  { src: 'legacy/legacy.js', dest: 'legacy.js' },
  { src: 'legacy/dist/react-app.js', dest: 'react-app.js' }  // ← これを追加
];

console.log('静的ファイルをdist/にコピーしています...');
for (const file of staticFiles) {
    const srcPath = join(__dirname, file.src);
    const destPath = join(distDir, file.dest);
    
    if (existsSync(srcPath)) {
        copyFileSync(srcPath, destPath);
        console.log(`✓ ${file.dest} をコピーしました`);
    } else {
        console.log(`警告: ${file.src} が見つかりません。`);
    }
}

console.log('');
console.log('✓ 本番環境用ファイルの準備が完了しました');
console.log('  dist/ ディレクトリに本番環境用のファイルが生成されました');
console.log('  開発用の index.html は変更されていません');
