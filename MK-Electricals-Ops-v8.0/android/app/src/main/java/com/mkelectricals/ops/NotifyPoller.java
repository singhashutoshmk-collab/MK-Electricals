package com.mkelectricals.ops;

import android.content.Context;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Iterator;
import java.util.List;
import org.json.JSONObject;

/**
 * Checks shared notifications for the signed-in person and shows new ones as real heads-up notifications.
 * Runs every 30 s while a shift is being tracked, and every ~15 minutes otherwise (NotifyJob).
 */
final class NotifyPoller {
    private static final Object LOCK = new Object();

    static void markSeenNow(Context ctx) {
        synchronized (LOCK) {
            Session s = Session.load(ctx);
            if (s != null) {
                long now = System.currentTimeMillis();
                if (now > s.lastTs) {
                    s.lastTs = now;
                    s.saveTs(ctx);
                }
            }
        }
    }

    static void poll(Context ctx) {
        final Context c = ctx.getApplicationContext();
        synchronized (LOCK) {
            try {
                Session s = Session.load(c);
                if (s == null || s.db.isEmpty()) return;
                String body = Fb.get(s, "d/notifs");
                if (body == null || body.trim().isEmpty() || "null".equals(body.trim())) return;
                JSONObject all = new JSONObject(body);
                String me = s.owner ? "owner" : s.user;
                List<JSONObject> fresh = new ArrayList<>();
                long max = s.lastTs;
                Iterator<String> it = all.keys();
                while (it.hasNext()) {
                    JSONObject n = all.optJSONObject(it.next());
                    if (n == null) continue;
                    if (!me.equals(n.optString("to"))) continue;
                    if (n.optBoolean("read", false)) continue;
                    long ts = n.optLong("ts", 0L);
                    if (ts <= s.lastTs) continue;
                    fresh.add(n);
                    if (ts > max) max = ts;
                }
                if (fresh.isEmpty()) return;
                s.lastTs = max;
                s.saveTs(c);
                Collections.sort(fresh, new Comparator<JSONObject>() {
                    @Override public int compare(JSONObject a, JSONObject b) {
                        return Long.compare(a.optLong("ts"), b.optLong("ts"));
                    }
                });
                if (fresh.size() > 3) {
                    Notifier.alert(c, 2001, fresh.size() + " new alerts", "Tap to open M.K. Electricals");
                } else {
                    for (int i = 0; i < fresh.size(); i++) {
                        JSONObject n = fresh.get(i);
                        Notifier.alert(c, Notifier.nextId(), n.optString("title", "M.K. Electricals"), n.optString("body", ""));
                    }
                }
            } catch (Fb.AuthException e) {
                // sign-in no longer valid: stay quiet; the web app will ask to sign in again
            } catch (Exception e) {
                // no internet or temporary problem: try again next time
            }
        }
    }
}
