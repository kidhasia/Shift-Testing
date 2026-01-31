# Shift-Testing

# Project Overview: Singlish to Sinhala Transliteration Testing

## 1. Objective
The goal of this project is to evaluate the functional accuracy, robustness, and usability of the **SwiftTranslator** system. The focus is on how effectively the system converts phonetic Singlish input into grammatically correct Sinhala Unicode output under various conditions.

---

## 2. Testing Scope
A total of **35 test scenarios** were designed to cover all assignment requirements:

### **A. Positive Functional Testing (24 Cases)**
* **Sentence Structures:** Covers Simple, Compound, and Complex sentences.
* **Grammar & Tense:** Validates Past, Present, and Future tenses, along with plural forms and pronoun variations.
* **Language Nuance:** Includes formal greetings, polite requests, and informal day-to-day expressions.
* **Mixed Content:** Tests the system's ability to preserve English technical terms (e.g., *Zoom, Email*) and place names.
* **Formatting:** Validates handling of dates, currency, multi-line paragraphs, and long inputs (≥ 300 characters).

### **B. Negative Functional Testing (10 Cases)**
* **Robustness:** Focuses on failure scenarios like missing word spaces (e.g., *mamagedharayanawa*).
* **Slang & Typos:** Evaluates how the system handles phonetic ambiguity and heavy colloquialisms.
* **Formatting Stress:** Tests excessive punctuation and irregular spacing.

### **C. UI Functionality (01 Case)**
* **Real-time Interaction:** Validates that the Sinhala output updates automatically as the user types, ensuring a seamless user experience.

---

## 3. Automation Strategy
* **Framework:** Built using **Playwright**.
* **Approach:** Data-driven testing using a structured `TEST_DATA` object.
* **Validation:** Automated assertions compare the `Actual Output` from the web container against predefined `Expected Output` strings.
* **Workflow:** The script automates page navigation, input clearing, phonetic typing, and result verification.

---

## 4. Key Constraints & Compliance
* **No Plagiarism:** All test cases are original and distinct from provided samples.
* **Standards:** Test IDs and descriptions follow the mandatory `Pos_Fun`, `Neg_Fun`, and `Pos_UI` naming conventions.
* **Categorization:** Each test is mapped to a specific Domain, Grammar Focus, and Length Type (S/M/L) as per the assignment template.
