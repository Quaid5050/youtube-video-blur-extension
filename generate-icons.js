// Simple script to generate icon PNG files
// Run with: node generate-icons.js
// Requires: npm install canvas (or use the HTML file instead)

const fs = require('fs');
const path = require('path');

// For now, create a simple instruction
console.log('Icon Generation Instructions:');
console.log('1. Open generate-icons.html in your browser');
console.log('2. Click "Download" for each icon size');
console.log('3. Save the files as icon16.png, icon48.png, icon128.png in this directory');
console.log('');
console.log('Alternatively, you can use online tools to convert icon.svg to PNG at different sizes.');

// Check if canvas is available
try {
  const { createCanvas } = require('canvas');
  generateIcons();
} catch (e) {
  console.log('Canvas module not found. Using HTML generator instead.');
  console.log('To install: npm install canvas');
}

function generateIcons() {
  const { createCanvas } = require('canvas');
  
  const sizes = [16, 48, 128];
  
  sizes.forEach(size => {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext('2d');
    
    drawIcon(ctx, size);
    
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(`icon${size}.png`, buffer);
    console.log(`✓ Generated icon${size}.png`);
  });
  
  console.log('\nAll icons generated successfully!');
}

function drawIcon(ctx, size) {
  const center = size / 2;
  const radius = size * 0.47;
  
  // Background gradient
  const bgGradient = ctx.createLinearGradient(0, 0, size, size);
  bgGradient.addColorStop(0, '#00d4ff');
  bgGradient.addColorStop(0.5, '#0099ff');
  bgGradient.addColorStop(1, '#0066cc');
  
  // Draw background circle
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.fillStyle = bgGradient;
  ctx.fill();
  ctx.strokeStyle = '#004499';
  ctx.lineWidth = size * 0.015;
  ctx.stroke();
  
  // Inner glow
  ctx.beginPath();
  ctx.arc(center, center, radius * 0.92, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = size * 0.008;
  ctx.stroke();
  
  // Play button triangle
  const playSize = size * 0.35;
  const playX = center - playSize * 0.15;
  const playY = center - playSize * 0.5;
  
  const playGradient = ctx.createLinearGradient(playX, playY, playX + playSize, playY + playSize);
  playGradient.addColorStop(0, '#ffffff');
  playGradient.addColorStop(1, '#e0f2ff');
  
  ctx.beginPath();
  ctx.moveTo(playX, playY);
  ctx.lineTo(playX, playY + playSize);
  ctx.lineTo(playX + playSize * 0.9, playY + playSize * 0.5);
  ctx.closePath();
  ctx.fillStyle = playGradient;
  ctx.fill();
  
  // Accent lines (only for larger sizes)
  if (size >= 48) {
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = size * 0.023;
    ctx.lineCap = 'round';
    
    const lineLength = size * 0.08;
    // Top
    ctx.beginPath();
    ctx.moveTo(center, size * 0.16);
    ctx.lineTo(center, size * 0.16 + lineLength);
    ctx.stroke();
    // Bottom
    ctx.beginPath();
    ctx.moveTo(center, size * 0.84);
    ctx.lineTo(center, size * 0.84 - lineLength);
    ctx.stroke();
    // Left
    ctx.beginPath();
    ctx.moveTo(size * 0.16, center);
    ctx.lineTo(size * 0.16 + lineLength, center);
    ctx.stroke();
    // Right
    ctx.beginPath();
    ctx.moveTo(size * 0.84, center);
    ctx.lineTo(size * 0.84 - lineLength, center);
    ctx.stroke();
  }
  
  // Sparkles (only for larger sizes)
  if (size >= 48) {
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    const sparkleSize = size * 0.015;
    const sparklePos = size * 0.23;
    ctx.beginPath();
    ctx.arc(sparklePos, sparklePos, sparkleSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(size - sparklePos, sparklePos, sparkleSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sparklePos, size - sparklePos, sparkleSize, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(size - sparklePos, size - sparklePos, sparkleSize, 0, Math.PI * 2);
    ctx.fill();
  }
}

