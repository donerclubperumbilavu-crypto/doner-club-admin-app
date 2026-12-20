/* Doner Club Admin — native bridge for the Android APK.
   Does nothing on the website (browser). Inside the APK (Capacitor) it shows
   a phone notification for a new order, using the LocalNotifications plugin. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var LN = C.Plugins && C.Plugins.LocalNotifications;
  if (!LN) return;
  var nextId = 1000;

  function ensurePermission() {
    return LN.checkPermissions()
      .then(function (r) { return r && r.display === "granted" ? r : LN.requestPermissions(); })
      .catch(function () { return {}; });
  }
  ensurePermission();

  window.DCCap = {
    isNative: true,
    notify: function (fresh) {
      if (!fresh || !fresh.length) return;
      ensurePermission().then(function () {
        var list = fresh.slice(0, 3).map(function (o) {
          var items = o.items || [];
          var lines = [
            (o.code || "") + " " + (o.order_type || "") + (o.order_type === "Dine-in" && o.table_no ? " · Table " + o.table_no : ""),
            items.slice(0, 4).map(function (i) { return i.qty + " x " + i.name; }).join("\n"),
            items.length > 4 ? "+ " + (items.length - 4) + " more items" : "",
            o.note ? "Note: " + o.note : ""
          ].filter(Boolean);
          return {
            id: nextId++,
            title: "New order ₹" + Math.round(+o.total || 0) + " · " + (o.customer_name || "Customer"),
            body: lines.join("\n"),
            schedule: { at: new Date(Date.now() + 400), allowWhileIdle: true },
            extra: { orderId: o.id }
          };
        });
        return LN.schedule({ notifications: list });
      }).catch(function (e) { console.warn("local notify", e); });
    }
  };
})();
