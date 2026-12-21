FITNOVA AI 2.0 — Windows / VS Code quick start
=============================================
Requirements: Node.js 24 or newer (tested with Node 24). No C++ build tools or SQLite package required.
1. Extract the ZIP. Open the extracted FITNOVA_AI folder in Visual Studio Code.
2. Open the included .env file (if missing, copy .env.example to .env). Set your NEW OpenAI API key if desired.
   PORT=3002
   OPENAI_API_KEY=your_new_key
   OPENAI_MODEL=gpt-5-mini
   Use a model your API account has access to. Never share your key. Revoke any previously exposed key.
   New accounts and rule-based recommendations also work with the key blank.
3. Terminal > New Terminal. Run:
   npm.cmd start
   (Or: node server.js)
4. Open http://127.0.0.1:3002 in Chrome. Create an account, fill all required profile details and generate the plan.
5. If port 3002 is occupied, stop the previous server or change PORT to 3003 in .env and open the printed URL.
6. Press Ctrl+C in the terminal to stop the server.

EXISTING FITNOVA USERS / MIGRATION
---------------------------------
Keep your original project as a backup. Stop BOTH old and new servers before copying anything.
If you want your old users, logs and profiles: copy the old project's ENTIRE data folder to the new FITNOVA_AI folder before starting it the first time. Copy the whole folder including any .sqlite-wal and .sqlite-shm files if present. Existing schema tables are retained; this project adds separate tables for coach profiles and sessions. You will need to complete the new onboarding once and sign in again.
Old password hashes are bcrypt. Run npm.cmd install bcryptjs in the NEW project if you need old accounts (new accounts don't need it). It is a pure-JavaScript optional dependency. After a successful legacy login the password hash is migrated to scrypt. Never copy or delete your only old database backup.
If you'd rather start fresh, skip the migration and just make a new account.

FEATURES
--------
Profile-first onboarding; goal-based weekly workouts with form cues, sets, reps, timers and recovery; balanced meal examples; food diary; wellbeing check-ins; workout logs; recovery feedback; progress charts; real OpenAI Responses API and explicitly labelled offline coach.
SQLite data remains local in data/fitnova.sqlite. No API key is bundled. SESSION_SECRET is not needed for this version: it uses random opaque server-side session tokens in SQLite. No external font, chart or icon library is required.
Rules generate the core schedule, not a medical prescription or AI-generated clinical plan. Minors and uncertain health profiles have structured exercise guidance paused. Allergy entries pause specific meal suggestions. Weight history is optional for adults, and no calorie targets are generated.
API billing/model permissions/network are separate from ChatGPT subscriptions. A configured status is not a successful API call. The chat displays API status/fallback reason. If the API fails, start by checking the error label and your API dashboard.
This is a local application, not a production internet deployment. Do not expose its server directly to the public internet. Exercise images/video and external wearable integration are not included. No audio coaching. The browser may show an experimental warning about node:sqlite on some Node 24 builds; that can be normal.
