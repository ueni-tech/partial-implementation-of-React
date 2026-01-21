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
const prodHtmlPath = join(__dirname, 'index.prod.html');
const distHtmlPath = join(distDir, 'index.html');

// distディレクトリが存在しない場合は作成
if (!existsSync(distDir)) {
    mkdirSync(distDir, { recursive: true });
}

// index.prod.htmlをdist/index.htmlにコピーし、パスを調整
if (existsSync(prodHtmlPath)) {
    console.log('本番用HTMLファイルをdist/に生成しています...');
    let prodHtml = readFileSync(prodHtmlPath, 'utf-8');
    
    // dist/内に配置されるため、パスを調整
    // ./dist/react-app.js → ./react-app.js
    prodHtml = prodHtml.replace(/\.\/dist\/react-app\.js/g, './react-app.js');
    // 静的ファイルのパスも調整（dist/内にコピーするため）
    prodHtml = prodHtml.replace(/href="styles\.css"/g, 'href="./styles.css"');
    prodHtml = prodHtml.replace(/src="legacy\.js"/g, 'src="./legacy.js"');
    
    writeFileSync(distHtmlPath, prodHtml, 'utf-8');
    console.log('✓ dist/index.html を生成しました');
} else {
    console.log('警告: index.prod.htmlが見つかりません。');
}

// 静的ファイルをdist/にコピー
const staticFiles = ['styles.css', 'legacy.js'];

console.log('静的ファイルをdist/にコピーしています...');
for (const file of staticFiles) {
    const srcPath = join(__dirname, file);
    const destPath = join(distDir, file);
    
    if (existsSync(srcPath)) {
        copyFileSync(srcPath, destPath);
        console.log(`✓ ${file} をコピーしました`);
    } else {
        console.log(`警告: ${file} が見つかりません。`);
    }
}

console.log('');
console.log('✓ 本番環境用ファイルの準備が完了しました');
console.log('  dist/ ディレクトリに本番環境用のファイルが生成されました');
console.log('  開発用の index.html は変更されていません');
