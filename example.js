const { chromium } = require('playwright');
 
// Define all Positive Test Cases (24) from Excel
const positiveCases = [
  { id: 'Pos_Fun_0001', input: 'Enna panreenga?', expected: 'என்ன பண்றீங்க?' },
  { id: 'Pos_Fun_0002', input: ' Naan office pooreen..', expected: 'நான் office போறேன்.' },
  { id: 'Pos_Fun_0003', input: 'Ungalukku epdi irukku?', expected: 'உங்களுக்கு எப்படி இருக்கு?' },
  { id: 'Pos_Fun_0004', input: 'Thanni kudi', expected: 'தண்ணி குடி' },
  { id: 'Pos_Fun_0005', input: 'Naan saapda maaten', expected: 'நான் சாப்பிட மாட்டேன்.' },
  { id: 'Pos_Fun_0006', input: 'Naan paathuten.', expected: 'நான் பாத்தேன்.' },
  { id: 'Pos_Fun_0007', input: 'Naan naalaiku varuven.', expected: 'நான் நாளைக்கு வருவேன்.' },
  { id: 'Pos_Fun_0008', input: 'Naanga veliya poorom.', expected: 'நாங்க வெளிய போறேம்.' },
  { id: 'Pos_Fun_0009', input: 'Konjam udhavi seiyungal.', expected: 'கொஞ்சம் உதவி செய்யுங்கள்.' },
  { id: 'Pos_Fun_0010', input: 'Machi, epdi irukka?', expected: 'மச்சி, எப்படி இருக்க?' },
  { id: 'Pos_Fun_0011', input: 'Naan veliyaporen', expected: 'நான்வெளியபோறேன்' },
  { id: 'Pos_Fun_0012', input: 'Nalla nalla irukku.', expected: 'நல்ல நல்ல இருக்கு.' },
  { id: 'Pos_Fun_0013', input: 'Meeting Zoom-la irukku.', expected: 'மீட்டிங் ஜூம்-ல இருக்கு.' },
  { id: 'Pos_Fun_0014', input: 'Naan office-ku poren, aprom shop-ku poren.', expected: 'நான் ஆபீஸ்-கு போறேன், அப்பறம் ஷாப்-கு போறேன்.' },
  { id: 'Pos_Fun_0015', input: 'Neenga email anupureengala?', expected: 'நீங்க ஈ-மெயில் அனுப்பீங்களா?' },
  { id: 'Pos_Fun_0016', input: 'Machi, neenga epdi irukeenga? Naan romba busy. Office-la irukken. Meeting mudinju varuren. WhatsApp pannungalen.', expected: 'மச்சி, நீங்க எப்படி இருக்கீங்க? நான் ரொம்ப பிஸி. ஆபீஸ்-ல இருக்கேன். மீட்டிங் முடிஞ்சு வர்றேன். வாட்ஸ்அப் பண்ணுங்களேன்.' },
  { id: 'Pos_Fun_0017', input: 'Enna panreenga? Sariyaa?', expected: 'என்ன பண்றீங்க? சரியா?' },
  { id: 'Pos_Fun_0018', input: 'Romba 500 rupee kuduthaanga.', expected: 'ரொம்ப 500 ருபீ குடுத்தாங்க.' },
  { id: 'Pos_Fun_0019', input: 'Date 25/12/2025.', expected: 'டேட் 25/12/2025.' },
  { id: 'Pos_Fun_0020', input: '7.30 AM vara mudiyum.', expected: '7.30 AM வர முடியும்.' },
  { id: 'Pos_Fun_0021', input: 'Naan    office    poren.', expected: 'நான்    office    போறேன்.' },
  { id: 'Pos_Fun_0022', input: 'Naan office poren. Neenga enna panreenga?', expected: 'நான் ஆபீஸ் போறேன். நீங்க என்ன பண்றீங்க?' },
  { id: 'Pos_Fun_0023', input: 'Ungaloda ID kudunga.', expected: 'உங்களோட ஐடி குடுங்க.' },
  { id: 'Pos_Fun_0024', input: 'Naan vavuniya poren.', expected: 'நான் வவுனியா போறேன்.' }
];

// Define all Negative Test Cases (10) from Excel
const negativeCases = [
  { id: 'Neg_Fun_0001', input: 'thx machi', expected: 'த்ஸ் மச்சி.' },
  { id: 'Neg_Fun_0002', input: 'Naan varen (instead of varuven).', expected: 'நான் வரென்.' },
  { id: 'Neg_Fun_0003', input: 'U enna panreenga?', expected: 'யு என்ன பண்றீங்க?' },
  { id: 'Neg_Fun_0004', input: 'Naan sirichiten, lol.', expected: 'நான் சிரிச்சேன், லோல்.' },
  { id: 'Neg_Fun_0005', input: 'Naan veliya poren (no space)', expected: 'நான் வெளிய போறேன் (or incorrect)' },
  { id: 'Neg_Fun_0006', input: '#enna?', expected: '#என்ன?' },
  { id: 'Neg_Fun_0007', input: '$500 kuduthaanga', expected: '$500 குடுத்தாங்க.' },
  { id: 'Neg_Fun_0008', input: ' Tea  pidikadhu', expected: 'டீ பிடிக்காது (or may fail)' },
  { id: 'Neg_Fun_0009', input: 'Naan varu…', expected: 'நான் வரு…' },
  { id: 'Neg_Fun_0010', input: 'ASAP pannungalen.', expected: 'ஏஸ்ஏபி பண்ணுங்களேன்.' }
];

// Define One  Ui Test Cases (10) from Excel
const ui = [
 { id: 'UITEST_Fun_0010', input: 'VANAKKAM', expected: 'வனக்கம்' }
];

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://tamil.changathi.com/');
  await page.waitForTimeout(2000);

  console.log(' Starting Positive Test Cases (24)...\n');

  // Test Positive Cases
  for (let { id, input, expected } of positiveCases) {
    console.log(`\n--- ${id}: Testing: "${input}" ---`);

    // Clear textarea
    await page.click('#transliterateTextarea');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    // Type input
    await page.type('#transliterateTextarea', input, { delay: 100 });
    await page.keyboard.press('Enter');

    // Wait for transliteration
    await page.waitForTimeout(2000);

    // Get output
    const output = await page.inputValue('#transliterateTextarea');

    // Compare with expected
    if (output.trim() === expected.trim()) {
      console.log(`✅ PASS | Input: "${input}" → Output: "${output}"`);
    } else {
      console.log(`❌ FAIL | Input: "${input}" → Output: "${output}" | Expected: "${expected}"`);
    }
  }

  console.log('\n Starting Negative Test Cases (10)...\n');

  // Test Negative Cases
  for (let { id, input, expected } of negativeCases) {
    console.log(`\n--- ${id}: Testing: "${input}" ---`);

    // Clear textarea
    await page.click('#transliterateTextarea');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');

    // Type input
    await page.type('#transliterateTextarea', input, { delay: 100 });
    await page.keyboard.press('Enter');

    // Wait for transliteration
    await page.waitForTimeout(6000);

    // Get output
    const output = await page.inputValue('#transliterateTextarea');

    // For negative cases, we expect output NOT to match expected
    // But for logging, we'll check if it's different
    if (output.trim() !== expected.trim() && !expected.includes('(or')) {
      console.log(`✅ PASS (Negative Case) | Input: "${input}" → Output: "${output}" | Expected different from: "${expected}"`);
    
    } else {
      console.log(`❌ UNEXPECTED MATCH | Input: "${input}" → Output: "${output}" | Expected: "${expected}"`);
    }
  }

  await browser.close();
  console.log('\n✅ All tests completed!');
})();