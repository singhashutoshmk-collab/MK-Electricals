package android.content;
import android.net.Uri;
import android.os.Parcelable;
public class Intent implements Parcelable {
    public static final String ACTION_VIEW = "v";
    public static final String ACTION_SEND = "s";
    public static final String ACTION_GET_CONTENT = "g";
    public static final String ACTION_BOOT_COMPLETED = "b";
    public static final String ACTION_MY_PACKAGE_REPLACED = "r";
    public static final String CATEGORY_OPENABLE = "o";
    public static final String EXTRA_SUBJECT = "sub";
    public static final String EXTRA_TEXT = "txt";
    public static final String EXTRA_STREAM = "str";
    public static final String EXTRA_INITIAL_INTENTS = "ini";
    public static final int FLAG_ACTIVITY_NEW_TASK = 1;
    public static final int FLAG_ACTIVITY_SINGLE_TOP = 2;
    public static final int FLAG_ACTIVITY_CLEAR_TOP = 4;
    public static final int FLAG_GRANT_READ_URI_PERMISSION = 8;
    public static final int FLAG_GRANT_WRITE_URI_PERMISSION = 16;
    public Intent() {}
    public Intent(String a) {}
    public Intent(String a, Uri u) {}
    public Intent(Context c, Class<?> cls) {}
    public Intent setAction(String a) { return this; }
    public String getAction() { return null; }
    public Intent setType(String t) { return this; }
    public Intent addCategory(String c) { return this; }
    public Intent setFlags(int f) { return this; }
    public Intent addFlags(int f) { return this; }
    public Intent putExtra(String k, String v) { return this; }
    public Intent putExtra(String k, Uri v) { return this; }
    public Intent putExtra(String k, Parcelable[] v) { return this; }
    public Uri getData() { return null; }
    public static Intent createChooser(Intent i, CharSequence t) { return new Intent(); }
}
