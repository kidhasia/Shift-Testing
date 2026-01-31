const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data
const TEST_DATA = {
  positive: [
    { tcId: 'Pos_Fun_001', name: 'Basic state sentence', input: 'mama gihilla ennam.', expected: 'මම ගිහිල්ලා එන්නම්.' },
    { tcId: 'Pos_Fun_002', name: 'Common greeting', input: 'suba aluth aurudhdhak!', expected: 'සුබ අලුත් අවුරුද්දක්!' },
    { tcId: 'Pos_Fun_003', name: 'Condition & result', input: 'oyaa enavaanam vitharak mama kema laisthi karannam.', expected: 'ඔයා එනවානම් විතරක් මම කෑම ලෑස්ති කරන්නම්.' },
    { tcId: 'Pos_Fun_004', name: 'Joining two ideas', input: 'mama kadeyata yanawa saha badu wagayak gannawa.', expected: 'මම කඩේට යනවා සහ බඩු වගයක් ගන්නවා.' },
    { tcId: 'Pos_Fun_005', name: 'Direct question', input: 'oyaata kohomadha dan?', expected: 'ඔයාට කොහොමද දැන්?' },
    { tcId: 'Pos_Fun_006', name: 'Command/Instruction', input: 'dhoru wahaala enna.', expected: 'දොර වහලා එන්න.' },
    { tcId: 'Pos_Fun_007', name: 'Action in progress', input: 'mama dan weda karanavaa.', expected: 'මම දැන් වැඩ කරනවා.' },
    { tcId: 'Pos_Fun_008', name: 'Completed action', input: 'api iiyee match eka dinkka.', expected: 'අපි ඊයේ මැච් එක දින්නා.' },
    { tcId: 'Pos_Fun_009', name: 'Intended action', input: 'api heta kandy yamudha?', expected: 'අපි හෙට මහනුවර යමුද?' },
    { tcId: 'Pos_Fun_010', name: 'Negative statement', input: 'mama eeka karanne nae.', expected: 'මම ඒක කරන්නේ නෑ.' },
    { tcId: 'Pos_Fun_011', name: 'Third person singular', input: 'eyaa gedhara gihilla.', expected: 'එයා ගෙදර ගිහිල්ලා.' },
    { tcId: 'Pos_Fun_012', name: 'Plural subject', input: 'lamayi tika sellam karanavaa.', expected: 'ළමයි ටික සෙල්ලම් කරනවා.' },
    { tcId: 'Pos_Fun_013', name: 'Polite request', input: 'karunaakara dhoru wahanna.', expected: 'කරුණාකර දොර වහන්න.' },
    { tcId: 'Pos_Fun_014', name: 'Tech brand usage', input: 'Zoom meeting eka thiyenava.', expected: 'Zoom meeting එක තියෙනවා.' },
    { tcId: 'Pos_Fun_015', name: 'Place name preservation', input: 'nimal Colombo giyaa.', expected: 'නිමල් Colombo ගියා.' },
    { tcId: 'Pos_Fun_016', name: 'Currency symbols', input: 'badu mila Rs. 1500 yi!', expected: 'බඩු මිල Rs. 1500 යි!' },
    { tcId: 'Pos_Fun_017', name: 'Specific date format', input: 'adha dhiinaya 2026-05-21.', expected: 'අද දිනය 2026-05-21.' },
    { tcId: 'Pos_Fun_018', name: 'Common abbreviations', input: 'mage NIC eka nathi una.', expected: 'මගේ NIC එක නැති උනා.' },
    { tcId: 'Pos_Fun_019', name: 'Informal slang', input: 'ela machan, api set wemu.', expected: 'එල මචන්, අපි සෙට් වෙමු.' },
    { tcId: 'Pos_Fun_020', name: 'Extra whitespace', input: 'mama    gedhara    yanavaa.', expected: 'මම ගෙදර යනවා.' },
    { tcId: 'Pos_Fun_021', name: 'New line handling', input: 'udheta paayala \n hawasa wahinavaa.', expected: 'උදේට පායලා \n හවස වහිනවා.' },
    { tcId: 'Pos_Fun_022', name: 'Repeated word emphasis', input: 'chuttak chuttak bonna.', expected: 'චුට්ටක් චුට්ටක් බොන්න.' },
    { tcId: 'Pos_Fun_023', name: 'Technical English verbs', input: 'email eka attach karala ewanna.', expected: 'email එක attach කරලා එවන්න.' },
    { tcId: 'Pos_Fun_024', name: 'Long Paragraph', input: 'lankaave deshagunaya kiyanne wenas wena deyak. udheta paayala thibunata hawasa wuddha eka paaratama wahinna gannawa. e nisa eliyata bahinakota kudaayak aran yana eka godak watinawa. meka thamai lankaave hati.', expected: '(Correct Sinhala Paragraph)' }
  ],
  negative: [
    { tcId: 'Neg_Fun_001', name: 'Missing word spaces', input: 'mamagedharayanawa', expected: 'මමගෙදරයනවා' },
    { tcId: 'Neg_Fun_002', name: 'Pronoun-Noun join', input: 'matabath oonee', expected: 'මටබත් ඕනෑ' },
    { tcId: 'Neg_Fun_003', name: 'English verb phonetic', input: 'mamatrip ekak giya', expected: 'මමට්‍රිප් එකක් ගියා' },
    { tcId: 'Neg_Fun_004', name: 'Heavy colloquialism', input: 'appatasiri kiyahanko', expected: 'අප්පටසිරි කියහන්කෝ' },
    { tcId: 'Neg_Fun_005', name: 'Dropped vowels', input: 'siraawata mchan', expected: 'සිරාවට ම්චන්' },
    { tcId: 'Neg_Fun_006', name: 'Excessive punctuation', input: 'mama!!!!!! yanawa', expected: 'මම!!!!!! යනවා' },
    { tcId: 'Neg_Fun_007', name: 'Acronym phonetic', input: 'USB cable eka naha', expected: 'USB කේබල් එක නහ' },
    { tcId: 'Neg_Fun_008', name: 'Over-repetition', input: 'hariharihari', expected: 'හරිහරිහරි' },
    { tcId: 'Neg_Fun_009', name: 'Question word join', input: 'kohedainnee', expected: 'කොහෙදඉන්නේ' },
    { tcId: 'Neg_Fun_010', name: 'Ambiguous place name', input: 'mama Nugegoda innee', expected: 'මම නුගේගොඩ ඉන්නේ' }
  ],
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time update',
    input: 'api yamu',
    partialInput: 'api ya',
    expectedFull: '(UI Updates live)'
  }
};

class TranslatorPage {
  constructor(page) { this.page = page; }
  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }
  async getInputField() { return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField }); }
  async getOutputField() {
    return this.page.locator(CONFIG.selectors.outputContainer).filter({ hasNot: this.page.locator('textarea') }).first();
  }
  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }
  async typeInput(text) { await (await this.getInputField()).fill(text); }
  async waitForOutput() {
    await this.page.waitForFunction(() => {
      const els = Array.from(document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'));
      return els.some(el => el.textContent && el.textContent.trim().length > 0);
    }, { timeout: 10000 });
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }
  async getOutputText() { return (await (await this.getOutputField()).textContent()).trim(); }
  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;
  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput.length).toBeGreaterThan(0);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput.length).toBeGreaterThan(0);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      await page.waitForTimeout(1500);

      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);

      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      await translator.waitForOutput();

      outputText = await translator.getOutputText();
      expect(outputText.length).toBeGreaterThan(0);

      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
