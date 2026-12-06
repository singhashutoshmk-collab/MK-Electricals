package android.app;
import android.graphics.drawable.Icon;
public class Notification {
    public static final int PRIORITY_HIGH = 1;
    public static final int DEFAULT_ALL = -1;
    public static final int VISIBILITY_PUBLIC = 1;
    public static final String CATEGORY_MESSAGE = "msg";
    public static class Style {}
    public static class BigTextStyle extends Style { public BigTextStyle bigText(CharSequence t) { return this; } }
    public static class Action { public static class Builder { public Builder(Icon i, CharSequence t, PendingIntent p) {} public Action build() { return null; } } }
    public static class Builder {
        public Builder(android.content.Context c, String ch) {}
        public Builder(android.content.Context c) {}
        public Builder setSmallIcon(int i) { return this; }
        public Builder setContentTitle(CharSequence t) { return this; }
        public Builder setContentText(CharSequence t) { return this; }
        public Builder setStyle(Style s) { return this; }
        public Builder setAutoCancel(boolean b) { return this; }
        public Builder setContentIntent(PendingIntent p) { return this; }
        public Builder setPriority(int p) { return this; }
        public Builder setDefaults(int d) { return this; }
        public Builder setCategory(String c) { return this; }
        public Builder setVisibility(int v) { return this; }
        public Builder setOngoing(boolean b) { return this; }
        public Builder setOnlyAlertOnce(boolean b) { return this; }
        public Builder addAction(Action a) { return this; }
        public Notification build() { return null; }
    }
}
