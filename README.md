# GAP Brinjal Training Portal

An interactive, bilingual (Bangla/English) learning portal for Good Agricultural Practices (GAP) in brinjal cultivation in Bangladesh.

## Start a training session

1. Open the deployed portal in a modern browser (Chrome is recommended).
2. Choose **বাংলা / English** from the language control.
3. Open **Modules** and select a lesson or use the search field.
4. Use **Read Aloud** where available, and mark lessons complete as the session progresses.
5. Use **Assessment**, **Visual Library**, and **Presentations** as learning activities.
6. Use **Print** from the browser when a paper handout is needed.

No account or email login is required for the current local-first training build. Lesson completion and farm-log entries are stored in the browser on the device being used. They do not automatically sync to another device or to participants. Do not enter personal, confidential, or identifiable farmer information on a shared training device.

## Important data and security notes

- The application currently uses local browser storage for progress and farm-log data.
- Do not add Supabase service-role/secret keys or other privileged credentials to frontend files.
- Cloud sync is intentionally disabled until a public anon/publishable key and correctly tested Row Level Security (RLS) policies are configured.
- Existing lesson text is retained as supplied. Some source-extracted entries may contain encoding/OCR artefacts or incomplete fragments; trainers should verify technical recommendations against the original Bangladesh GAP protocol before teaching or applying them.
- The producer/farm registration form contains personal and farm-identifying fields. Use only authorised demonstration data; do not publish or share real participant records.

## Local development

This is a static HTML/CSS/JavaScript application.

```bash
npm install
npm start
```

Then open http://localhost:8000.

## Quality checks

```bash
node --check app.js
node --check auth.js
node --check supabase.js
node --check data.js
```

## Data sources

The portal identifies Bangladesh GAP protocols and BARC/DAE materials as its source basis. Check the original approved document and its current version before treating any lesson, rate, interval, or certification requirement as authoritative.
