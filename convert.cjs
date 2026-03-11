const fs = require('fs');

function extractBodyContent(htmlContent) {
  // Extract everything between <body ...> and </body>
  const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return '';
  return bodyMatch[1].trim();
}

function createComponent(name, htmlContent) {
  // Escape backticks and ${} in the HTML for template literal
  const escaped = htmlContent.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  
  return `import React from 'react';

const ${name} = () => {
  const html = \`${escaped}\`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default ${name};
`;
}

const screens = [
  { file: '/tmp/landing.html', component: 'LandingPage', out: './src/pages/LandingPageStitch.jsx' },
  { file: '/tmp/dashboard.html', component: 'CitizenDashboard', out: './src/pages/CitizenDashboardStitch.jsx' },
  { file: '/tmp/auth.html', component: 'AuthPage', out: './src/pages/AuthPageStitch.jsx' },
  { file: '/tmp/report.html', component: 'ReportIssue', out: './src/pages/ReportIssueStitch.jsx' },
];

screens.forEach(s => {
  try {
    if (fs.existsSync(s.file)) {
      const raw = fs.readFileSync(s.file, 'utf-8');
      const body = extractBodyContent(raw);
      if (body) {
        const jsx = createComponent(s.component, body);
        fs.writeFileSync(s.out, jsx);
        console.log(`✅ Created ${s.out} (${body.length} chars of HTML)`);
      } else {
        console.warn(`⚠️ No <body> content found in ${s.file}`);
      }
    } else {
      console.warn(`⚠️ File not found: ${s.file}`);
    }
  } catch (e) {
    console.error(`❌ Error processing ${s.file}:`, e.message);
  }
});
