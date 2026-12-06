package com.mkelectricals.ops;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import java.util.concurrent.atomic.AtomicInteger;

/** Notification channels and helpers for obvious live GPS status and real heads-up alerts. */
final class Notifier {
    static final String CH_TRACK = "tracking_live";
    static final String CH_ALERT = "alerts_live";
    private static final AtomicInteger NEXT_ID = new AtomicInteger(3000);

    static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager m = c.getSystemService(NotificationManager.class);
        if (m == null) return;
        // DEFAULT importance with silent audio keeps the live GPS notification clearly visible in the status bar & lock screen.
        NotificationChannel t = new NotificationChannel(CH_TRACK, "Live GPS location sharing", NotificationManager.IMPORTANCE_DEFAULT);
        t.setDescription("Always shown while your live location is shared with M.K. Electricals");
        t.setSound(null, null);
        t.enableVibration(false);
        t.setShowBadge(false);
        t.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);

        // HIGH importance with vibration & lights produces real heads-up banner notifications.
        NotificationChannel a = new NotificationChannel(CH_ALERT, "Tasks, GPS & urgent alerts", NotificationManager.IMPORTANCE_HIGH);
        a.setDescription("Real pop-up alerts for new tasks, approvals, and GPS status");
        a.enableVibration(true);
        a.enableLights(true);
        a.setShowBadge(true);
        a.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);

        m.createNotificationChannel(t);
        m.createNotificationChannel(a);
    }

    static PendingIntent open(Context c) {
        Intent i = new Intent(c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static Notification.Builder builder(Context c, String channel) {
        return Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, channel) : new Notification.Builder(c);
    }

    static boolean canNotify(Context c) {
        return Build.VERSION.SDK_INT < 33
                || c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
    }

    static int nextId() {
        return NEXT_ID.incrementAndGet();
    }

    /** A real pop-up heads-up notification with sound & vibration (e.g. "New task assigned"). */
    static void alert(Context c, int id, String title, String text) {
        if (!canNotify(c)) return;
        channels(c);
        NotificationManager m = c.getSystemService(NotificationManager.class);
        if (m == null) return;
        Notification.Builder b = builder(c, CH_ALERT)
                .setSmallIcon(R.drawable.ic_stat)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setCategory(Notification.CATEGORY_MESSAGE)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setAutoCancel(true)
                .setContentIntent(open(c));
        if (Build.VERSION.SDK_INT < 26) {
            b.setPriority(Notification.PRIORITY_HIGH);
            b.setDefaults(Notification.DEFAULT_ALL);
        }
        m.notify(id, b.build());
    }
}
