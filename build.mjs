import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = path.join(root, 'src');
const out = path.join(root, 'dist');
const origin = (process.env.SITE_ORIGIN || 'https://toolmitra.pages.dev').replace(/\/+$/, '');

const tools = [
  {slug:'aktu-sgpa-calculator', title:'AKTU SGPA Calculator', desc:'Calculate an AKTU semester GPA from course credits and grade points. Edit the grade-point inputs to match your marksheet.', heading:'AKTU SGPA Calculator', intro:'Find your credit-weighted semester grade point average from the grades and credits on your marksheet.', headingHi:'AKTU SGPA कैलकुलेटर', introHi:'मार्कशीट के ग्रेड और क्रेडिट से सेमेस्टर का क्रेडिट-वेटेड GPA निकालें।'},
  {slug:'aktu-cgpa-calculator', title:'AKTU CGPA Calculator', desc:'Calculate cumulative GPA from semester SGPA values and total semester credits using a credit-weighted average.', heading:'AKTU CGPA Calculator', intro:'Combine semester GPAs with their credit totals to calculate a cumulative GPA.', headingHi:'AKTU CGPA कैलकुलेटर', introHi:'सेमेस्टर GPA और उनके कुल क्रेडिट से संचयी GPA निकालें।'},
  {slug:'attendance-calculator', title:'Attendance Calculator', desc:'Check your attendance percentage and calculate how many classes you need to attend to reach your target.', heading:'Attendance Calculator', intro:'Check your current attendance and estimate classes needed to reach a target.', headingHi:'अटेंडेंस कैलकुलेटर', introHi:'मौजूदा अटेंडेंस देखें और लक्ष्य तक पहुँचने के लिए बाकी क्लास का अनुमान लगाएँ।'},
  {slug:'merge-pdf', title:'Merge PDF Files', desc:'Merge multiple PDF files in your browser. Reorder files before downloading the combined PDF.', heading:'Merge PDF Files', intro:'Combine PDFs on your device, choose their order, and download one file.', headingHi:'PDF फ़ाइलें जोड़ें', introHi:'डिवाइस पर PDF को क्रम में जोड़कर एक फ़ाइल डाउनलोड करें।'},
  {slug:'image-to-pdf', title:'Image to PDF Converter', desc:'Convert JPG, PNG, WebP and other browser-readable images into an A4 PDF in your browser.', heading:'Image to PDF', intro:'Turn images into a page-sized PDF without uploading them to a server.', headingHi:'इमेज से PDF', introHi:'इमेज अपलोड किए बिना पेज साइज़ की PDF बनाएँ।'},
  {slug:'image-compressor', title:'Image Compressor', desc:'Compress images in your browser by resizing and choosing an output format and quality.', heading:'Image Compressor', intro:'Resize and compress an image locally, then download the smaller file.', headingHi:'इमेज कंप्रेसर', introHi:'इमेज का आकार घटाएँ, कंप्रेस करें और छोटी फ़ाइल डाउनलोड करें।'},
  {slug:'qr-code-generator', title:'QR Code Generator', desc:'Create and download a QR code for text, a link, contact details, or other short content.', heading:'QR Code Generator', intro:'Make a downloadable QR code for a link or short text.', headingHi:'QR कोड जनरेटर', introHi:'लिंक या छोटे टेक्स्ट का डाउनलोड करने योग्य QR कोड बनाएँ।'},
  {slug:'percentage-calculator', title:'Percentage Calculator', desc:'Calculate a percentage of a number, find what percent one number is of another, or compare percentage change.', heading:'Percentage Calculator', intro:'Solve common percentage questions with clear inputs and results.', headingHi:'प्रतिशत कैलकुलेटर', introHi:'आसान इनपुट से आम प्रतिशत गणनाएँ करें।'},
  {slug:'resume-builder', title:'Resume Builder', desc:'Build a simple resume in your browser and print or save it as PDF. Your entries stay on your device.', heading:'Resume Builder', intro:'Create a clean resume preview and export it with your browser’s print-to-PDF option.', headingHi:'रिज़्यूमे बिल्डर', introHi:'रिज़्यूमे का प्रीव्यू बनाएँ और ब्राउज़र के प्रिंट-टू-PDF विकल्प से सेव करें।'},
  {slug:'age-calculator', title:'Age Calculator', desc:'Calculate age in years, months and days from a date of birth, plus days until your next birthday.', heading:'Age Calculator', intro:'Calculate your age on today’s date and see when your next birthday arrives.', headingHi:'उम्र कैलकुलेटर', introHi:'आज की तारीख के अनुसार उम्र और अगले जन्मदिन तक के दिन निकालें।'}
];

fs.mkdirSync(out, {recursive:true});
fs.cpSync(source, out, {recursive:true, force:true, filter:(entry)=>path.basename(entry)!=='tool-template.html'});
const replace = (html, values) => Object.entries(values).reduce((s, [key, value]) => s.split('{{'+key+'}}').join(value), html);
const indexPath = path.join(out, 'index.html');
fs.writeFileSync(indexPath, replace(fs.readFileSync(indexPath, 'utf8'), {ORIGIN:origin, CANONICAL:origin+'/'}));
const template = fs.readFileSync(path.join(source, 'tool-template.html'), 'utf8');
const urls = [origin+'/', origin+'/about/', origin+'/privacy/', origin+'/contact/'];
for (const tool of tools) {
  const directory = path.join(out, 'tools', tool.slug);
  fs.mkdirSync(directory, {recursive:true});
  const safe = (s) => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const html = replace(template, {
    ORIGIN:origin, CANONICAL:origin+'/tools/'+tool.slug+'/', SLUG:tool.slug,
    TITLE:safe(tool.title+' | ToolMitra'), DESCRIPTION:safe(tool.desc),
    HEADING:safe(tool.heading), INTRO:safe(tool.intro), HEADING_HI:safe(tool.headingHi), INTRO_HI:safe(tool.introHi)
  });
  fs.writeFileSync(path.join(directory,'index.html'), html);
  urls.push(origin+'/tools/'+tool.slug+'/');
}
for (const page of ['about','privacy','contact']) {
  const file = path.join(out,page,'index.html');
  if (fs.existsSync(file)) {
    const html=fs.readFileSync(file,'utf8').replaceAll('{{ORIGIN}}',origin);
    fs.writeFileSync(file,html);
  }
}
function addFaviconLinks(directory) {
  for (const entry of fs.readdirSync(directory, {withFileTypes:true})) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) addFaviconLinks(file);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = fs.readFileSync(file, 'utf8');
      if (!html.includes('rel="icon"')) {
        fs.writeFileSync(file, html.replace('</head>', '  <link rel="icon" type="image/svg+xml" href="/favicon.svg">\n</head>'));
      }
    }
  }
}
addFaviconLinks(out);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(out,'sitemap.xml'),sitemap);
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Built '+(urls.length)+' pages into dist/');
