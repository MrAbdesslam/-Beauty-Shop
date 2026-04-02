import fs from 'fs';
import path from 'path';

const productsPath = './src/data/products.js';
const categoriesPath = './src/components/CategoriesSection.jsx';
const dirPath = './public/images';

if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

async function download(url, filename) {
  const filePath = path.join(dirPath, filename);
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
  });
  if (!response.ok) throw new Error(`Status ${response.status}`);
  const buffer = await response.arrayBuffer();
  fs.writeFileSync(filePath, Buffer.from(buffer));
  return filename;
}

async function processFile(filePath, isCategory) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Find all URLs
  const urlRegex = /(https:\/\/(images\.unsplash\.com|images\.pexels\.com)[^"']+)/g;
  const urls = [...new Set(content.match(urlRegex) || [])];
  
  console.log(`Found ${urls.length} unique images in ${filePath}`);
  
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const filename = `${isCategory ? 'cat' : 'prod'}_${i}.jpg`;
    
    try {
      console.log(`Downloading ${url} as ${filename}...`);
      await download(url, filename);
      // Replace all occurrences in content
      content = content.replaceAll(url, `/images/${filename}`);
    } catch (e) {
      console.error(`Failed to download ${url}:`, e.message);
    }
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
}

async function main() {
  await processFile(productsPath, false);
  await processFile(categoriesPath, true);
  console.log('All images downloaded and paths updated.');
}

main().catch(console.error);
