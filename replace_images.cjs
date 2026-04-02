const fs = require('fs');

const imgDir = './public/images';
const allFiles = fs.readdirSync(imgDir);
const validImages = allFiles.filter(f => f.startsWith('pexels') || f.startsWith('istockphoto')).sort();

let content = fs.readFileSync('./src/data/products.js', 'utf8');

let imgIndex = 0;
content = content.replace(/image:\s*"(?:[^"]+)"/g, (match) => {
  const chosenImg = validImages[imgIndex % validImages.length];
  imgIndex++;
  return `image: "/images/${chosenImg}"`;
});

fs.writeFileSync('./src/data/products.js', content, 'utf8');
console.log('Images replaced successfully.');
