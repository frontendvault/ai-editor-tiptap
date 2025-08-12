// export function convertBrToParagraphs(html: string): string {
//     return html
//       .split(/<br\s*\/?>/i)
//       .map(line => line.trim())
//       .filter(line => line.length > 0)
//       .map(line => `<p>${line}</p>`)
//       .join('');
//   }