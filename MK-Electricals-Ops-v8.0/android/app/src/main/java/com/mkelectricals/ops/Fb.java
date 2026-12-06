package com.mkelectricals.ops;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import org.json.JSONObject;

/** Minimal Firebase REST helper: refresh the sign-in, read and write the realtime database. */
final class Fb {
    static class AuthException extends Exception {
        final int code;
        AuthException(int code, String msg) { super(msg); this.code = code; }
    }

    private static String idToken = "";
    private static long expiresAt = 0;

    static synchronized void reset() {
        idToken = "";
        expiresAt = 0;
    }

    static synchronized String token(Session s) throws Exception {
        if (!idToken.isEmpty() && System.currentTimeMillis() < expiresAt - 60000L) return idToken;
        URL u = new URL("https://securetoken.googleapis.com/v1/token?key=" + URLEncoder.encode(s.key, "UTF-8"));
        HttpURLConnection c = (HttpURLConnection) u.openConnection();
        c.setRequestMethod("POST");
        c.setDoOutput(true);
        c.setConnectTimeout(15000);
        c.setReadTimeout(15000);
        c.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
        byte[] body = ("grant_type=refresh_token&refresh_token=" + URLEncoder.encode(s.rt, "UTF-8")).getBytes("UTF-8");
        try (OutputStream o = c.getOutputStream()) {
            o.write(body);
        }
        int code = c.getResponseCode();
        String txt = read(code < 400 ? c.getInputStream() : c.getErrorStream());
        c.disconnect();
        if (code >= 400) throw new AuthException(code, txt);
        JSONObject j = new JSONObject(txt);
        idToken = j.getString("id_token");
        expiresAt = System.currentTimeMillis() + Long.parseLong(j.optString("expires_in", "3600")) * 1000L;
        return idToken;
    }

    /** GET database path (without .json). Returns the raw JSON text ("null" when empty). */
    static String get(Session s, String path) throws Exception {
        return call(s, path, "GET", null);
    }

    static void put(Session s, String path, String json) throws Exception {
        call(s, path, "PUT", json);
    }

    private static String call(Session s, String path, String method, String json) throws Exception {
        String base = s.db.endsWith("/") ? s.db.substring(0, s.db.length() - 1) : s.db;
        URL u = new URL(base + "/" + path + ".json?auth=" + URLEncoder.encode(token(s), "UTF-8"));
        HttpURLConnection c = (HttpURLConnection) u.openConnection();
        c.setRequestMethod(method);
        c.setConnectTimeout(15000);
        c.setReadTimeout(20000);
        if (json != null) {
            c.setDoOutput(true);
            c.setRequestProperty("Content-Type", "application/json");
            try (OutputStream o = c.getOutputStream()) {
                o.write(json.getBytes("UTF-8"));
            }
        }
        int code = c.getResponseCode();
        String txt = read(code < 400 ? c.getInputStream() : c.getErrorStream());
        c.disconnect();
        if (code == 401 || code == 403) {
            reset();
            throw new AuthException(code, txt);
        }
        if (code >= 400) throw new Exception("HTTP " + code + " " + txt);
        return txt;
    }

    private static String read(InputStream in) throws Exception {
        if (in == null) return "";
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[4096];
        int n;
        while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
        in.close();
        return b.toString("UTF-8");
    }
}
