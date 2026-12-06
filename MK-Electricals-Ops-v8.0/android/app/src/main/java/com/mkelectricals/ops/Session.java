package com.mkelectricals.ops;

import android.content.Context;
import android.content.SharedPreferences;

/** The signed-in person, as handed over by the web app. Kept in private app storage. */
final class Session {
    String uid = "", rt = "", key = "", db = "", user = "", name = "";
    boolean owner;
    long lastTs;

    private static SharedPreferences p(Context c) {
        return c.getApplicationContext().getSharedPreferences("mk_session", Context.MODE_PRIVATE);
    }

    static Session load(Context c) {
        SharedPreferences p = p(c);
        String uid = p.getString("uid", "");
        String rt = p.getString("rt", "");
        if (uid.isEmpty() || rt.isEmpty()) return null;
        Session s = new Session();
        s.uid = uid;
        s.rt = rt;
        s.key = p.getString("key", "");
        s.db = p.getString("db", "");
        s.user = p.getString("user", "");
        s.name = p.getString("name", "");
        s.owner = p.getBoolean("owner", false);
        s.lastTs = p.getLong("lastTs", 0L);
        return s;
    }

    void save(Context c) {
        p(c).edit().putString("uid", uid).putString("rt", rt).putString("key", key).putString("db", db)
                .putString("user", user).putString("name", name).putBoolean("owner", owner)
                .putLong("lastTs", lastTs).apply();
    }

    void saveTs(Context c) {
        p(c).edit().putLong("lastTs", lastTs).apply();
    }

    static void clear(Context c) {
        p(c).edit().clear().apply();
    }

    static boolean tracking(Context c) {
        return p(c).getBoolean("tracking", false);
    }

    static void setTracking(Context c, boolean on) {
        p(c).edit().putBoolean("tracking", on).apply();
    }
}
