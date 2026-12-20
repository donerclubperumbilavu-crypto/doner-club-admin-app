# Doner Club Admin — Android app (APK)

This repo builds the **Doner Club Admin** Android app (`.apk`) free with GitHub Actions.

The app has: all admin pages (orders & reports, Kitchen KOT, customers, products, categories, posters, offers & coupons, shop details), the new-order alarm with phone notification, KOT print, and the customer **Bill** print with prices.

## Get the APK

1. Open the **Actions** tab → **Build Android APK** → wait for the green tick (about 6–10 minutes after a push).
2. Open the run → **Artifacts** → download **doner-club-admin-apk** (zip).
3. Unzip it → `app-debug.apk`.
4. Send the APK to the phone → tap it → allow **Install unknown apps** → **Install**.
5. Open **Doner Club Admin** → log in → **Allow** notifications. Top button shows `🔔 Alerts: on · app`.

## Folder layout

- `mobile-app/www-src/` — the admin app files. `admin.html.part00` … `admin.html.part03` are the four pieces of the admin page. The build joins them into `www/admin.html` and `www/index.html`.
- `mobile-app/package.json`, `mobile-app/capacitor.config.json` — Capacitor 9 app config (app id `com.donerclub.admin`).
- `.github/workflows/build-apk.yml` — the free builder.

## Notes

- In the APK, alerts work while the app is open or in recent apps. Set **Settings → Apps → Doner Club Admin → Battery → Unrestricted** so Android does not stop it. Closed-app alerts come from the website app with web push.
- The APK is a debug build, fine for your own shop. Play Store needs a signed release build.
- To update the app page, replace the `admin.html.part*` files (or ask me) and push. The build runs again.
