import fs from 'fs';
import path from 'path';

const faqComponent = fs.readFileSync(path.resolve('components/faq.html'), 'utf-8').trim();

// Extract just the <section ...> ... </section> block from components/faq.html
const sectionMatch = faqComponent.match(/<section class="faq-section"[\s\S]*?<\/section>/);
if (!sectionMatch) {
  console.error('Could not find faq-section in components/faq.html');
  process.exit(1);
}
const canonicalSection = sectionMatch[0];

const filesToUpdate = [
  'index.html',
  'about.html',
  'contact.html',
  'hrms.html',
  'hrms/index.html'
];

filesToUpdate.forEach(file => {
  const filePath = path.resolve(file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace existing faq section
  const regex = /<section class="faq-section"[\s\S]*?<\/section>/;
  if (!regex.test(content)) {
    console.warn(`No faq-section found in ${file}`);
    return;
  }
  
  content = content.replace(regex, canonicalSection);
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Updated FAQ in ${file}`);
});
