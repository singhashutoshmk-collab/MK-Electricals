package org.json;
import java.util.Iterator;
public class JSONObject {
    public JSONObject() {}
    public JSONObject(String s) throws JSONException {}
    public JSONObject put(String k, Object v) throws JSONException { return this; }
    public JSONObject put(String k, double v) throws JSONException { return this; }
    public JSONObject put(String k, boolean v) throws JSONException { return this; }
    public String getString(String k) throws JSONException { return null; }
    public String optString(String k) { return ""; }
    public String optString(String k, String d) { return d; }
    public boolean optBoolean(String k, boolean d) { return d; }
    public boolean optBoolean(String k) { return false; }
    public long optLong(String k, long d) { return d; }
    public long optLong(String k) { return 0; }
    public JSONObject optJSONObject(String k) { return null; }
    public Iterator<String> keys() { return null; }
    public static String quote(String s) { return "\"\""; }
}
