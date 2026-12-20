/* =====================================================================
   DONER CLUB — connection settings
   These two values come from Supabase: Project Settings → API.
   The "anon public" key is meant to be public — the database rules in
   supabase-setup.sql decide what visitors and admins can do.
   Leave them empty and the site runs on the sample menu (sample-menu.js).
   ===================================================================== */
window.DONER_CONFIG = {
  SUPABASE_URL: "https://seuxdskjfhwztgovpstw.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNldXhkc2tqZmh3enRnb3Zwc3R3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5OTI3OTcsImV4cCI6MjExMjU2ODc5N30.6BBgXykjqojt_6TffrgZuDS80X27Sb_BceabPxxYzdA",
  /* Phone notifications when the admin app is closed (web push). Public key only — safe to share.
     Make a new pair for another restaurant: see README → Phone notifications when the app is closed. */
  VAPID_PUBLIC_KEY: "BNuwqCoCa9WcerZ1gYHINwKkOdkGJ6M38mIqZPbNEdzdM2hM0AJ-xRTgzk9NSPGQw_DRKMS2H1mrTanc6xK4qJo"
};
