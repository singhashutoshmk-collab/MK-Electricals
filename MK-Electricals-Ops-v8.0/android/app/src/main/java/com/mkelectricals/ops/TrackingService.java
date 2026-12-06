package com.mkelectricals.ops;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationAvailability;
import com.google.android.gms.location.LocationCallback;
import com.google.android.gms.location.LocationRequest;
import com.google.android.gms.location.LocationResult;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONObject;

/**
 * High-accuracy foreground live location service using Google Fused Location Provider (with LocationManager fallback).
 * Keeps an obvious, live-updating status-bar notification with accuracy + last update time + Stop button,
 * fires a real heads-up notification when sharing starts or if GPS is turned off, and polls alerts every 30 s.
 */
public class TrackingService extends Service implements LocationListener {
    static final int NOTIF_ID = 1001;
    static final String ACTION_STOP = "com.mkelectricals.ops.STOP_TRACKING";
    private static final long MAX_SHIFT_MS = 14L * 60L * 60L * 1000L;

    private FusedLocationProviderClient fused;
    private LocationCallback fusedCb;
    private LocationManager lm;
    private Location last;
    private long lastPush = 0, startedAt = 0, lastPoll = 0, lastGpsAt = 0;
    private boolean running = false, gpsWarned = false;
    private String statusText = "Waiting for GPS signal…";
    private final Handler handler = new Handler(Looper.getMainLooper());
    private final ExecutorService worker = Executors.newSingleThreadExecutor();

    private final Runnable tick = new Runnable() {
        @Override public void run() {
            if (!running) return;
            long now = System.currentTimeMillis();
            if (now - startedAt > MAX_SHIFT_MS) {
                Notifier.alert(TrackingService.this, 2002, "Location sharing stopped",
                        "It was on for 14 hours. Open the app and check in again if you are still working.");
                stopSharing();
                return;
            }
            push();                                   // keep-alive even when standing still
            if (now - lastPoll > 30000L) {
                lastPoll = now;
                worker.execute(new Runnable() {
                    @Override public void run() { NotifyPoller.poll(TrackingService.this); }
                });
            }
            handler.postDelayed(this, 20000L);
        }
    };

    @Override public IBinder onBind(Intent intent) {
        return null;
    }

    @Override public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            Notifier.alert(this, 2004, "Live location sharing stopped",
                    "You tapped Stop sharing. Check in again in the app to resume.");
            stopSharing();
            return START_NOT_STICKY;
        }
        Session s = Session.load(this);
        if (s == null || !Session.tracking(this) || !hasLocationPermission()) {
            stopSelf();
            return START_NOT_STICKY;
        }
        Notifier.channels(this);
        Notification n = buildNotification();
        if (Build.VERSION.SDK_INT >= 29) {
            startForeground(NOTIF_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
        } else {
            startForeground(NOTIF_ID, n);
        }
        if (!running) {
            running = true;
            gpsWarned = false;
            startedAt = System.currentTimeMillis();
            // Obvious heads-up notification so staff clearly know live tracking has started.
            Notifier.alert(this, 2005, "Live location sharing started",
                    "M.K. Electricals can see your live location while you are checked in. Tap Stop sharing in the notification when done.");
            startUpdates();
            handler.postDelayed(tick, 20000L);
        }
        return START_STICKY;
    }

    private boolean hasLocationPermission() {
        return checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
    }

    private Notification buildNotification() {
        Intent stop = new Intent(this, TrackingService.class).setAction(ACTION_STOP);
        PendingIntent stopPi = PendingIntent.getService(this, 1, stop, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Notifier.builder(this, Notifier.CH_TRACK)
                .setSmallIcon(R.drawable.ic_stat)
                .setContentTitle("Live GPS Sharing ON · M.K. Electricals")
                .setContentText(statusText)
                .setStyle(new Notification.BigTextStyle().bigText(statusText + "\nM.K. Electricals can see your live location while you are checked in."))
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setContentIntent(Notifier.open(this))
                .addAction(new Notification.Action.Builder(Icon.createWithResource(this, R.drawable.ic_stat), "Stop sharing", stopPi).build());
        return b.build();
    }

    private void updateNotif(String text) {
        statusText = text;
        NotificationManager m = getSystemService(NotificationManager.class);
        if (m != null && running) m.notify(NOTIF_ID, buildNotification());
    }

    @SuppressWarnings("MissingPermission")
    private void startUpdates() {
        boolean startedFused = false;
        try {
            fused = LocationServices.getFusedLocationProviderClient(this);
            LocationRequest req = new LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 10000L)
                    .setMinUpdateIntervalMillis(5000L)
                    .setMinUpdateDistanceMeters(3f)
                    .build();
            fusedCb = new LocationCallback() {
                @Override public void onLocationResult(LocationResult res) {
                    if (res == null) return;
                    Location loc = res.getLastLocation();
                    if (loc != null) handleFix(loc);
                }
                @Override public void onLocationAvailability(LocationAvailability avail) {
                    if (avail != null && !avail.isLocationAvailable()) {
                        onGpsUnavailable();
                    }
                }
            };
            fused.requestLocationUpdates(req, fusedCb, Looper.getMainLooper());
            startedFused = true;
        } catch (Throwable t) {
            fused = null;
            fusedCb = null;
        }

        if (!startedFused) {
            lm = getSystemService(LocationManager.class);
            try {
                if (lm != null && lm.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                    lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 12000L, 5f, this, Looper.getMainLooper());
                }
                if (lm != null && lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) {
                    lm.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 25000L, 15f, this, Looper.getMainLooper());
                }
                Location g = lm != null ? lm.getLastKnownLocation(LocationManager.GPS_PROVIDER) : null;
                if (g != null && System.currentTimeMillis() - g.getTime() < 120000L) handleFix(g);
            } catch (SecurityException e) {
                stopSharing();
            }
        }
    }

    private void onGpsUnavailable() {
        updateNotif("GPS signal lost or Location is OFF — please check phone settings");
        if (!gpsWarned) {
            gpsWarned = true;
            Notifier.alert(this, 2006, "GPS is turned off or unavailable",
                    "Please keep Location enabled so M.K. Electricals can verify your live shift.");
        }
    }

    private void handleFix(Location loc) {
        long now = System.currentTimeMillis();
        gpsWarned = false;
        last = loc;
        String t = new SimpleDateFormat("h:mm a", Locale.US).format(new Date(now));
        updateNotif("Sharing live location (±" + Math.round(loc.getAccuracy()) + " m) · Updated " + t);
        MainActivity.deliverNativePos(loc.getLatitude(), loc.getLongitude(), loc.getAccuracy(), now);
        if (now - lastPush >= 10000L) push();
    }

    @Override public void onLocationChanged(Location loc) {
        long now = System.currentTimeMillis();
        boolean gps = LocationManager.GPS_PROVIDER.equals(loc.getProvider());
        if (gps) lastGpsAt = now;
        if (!gps && now - lastGpsAt < 45000L) return;   // prefer GPS while it is working
        handleFix(loc);
    }

    @Override public void onStatusChanged(String provider, int status, Bundle extras) { }
    @Override public void onProviderEnabled(String provider) { gpsWarned = false; }
    @Override public void onProviderDisabled(String provider) {
        if (LocationManager.GPS_PROVIDER.equals(provider)) onGpsUnavailable();
    }

    private void push() {
        final Location l = last;
        if (l == null) return;
        if (System.currentTimeMillis() - l.getTime() > 5L * 60L * 1000L) return;   // too old to be useful
        lastPush = System.currentTimeMillis();
        worker.execute(new Runnable() {
            @Override public void run() {
                try {
                    Session s = Session.load(TrackingService.this);
                    if (s == null) return;
                    JSONObject b = new JSONObject();
                    b.put("lat", l.getLatitude());
                    b.put("lng", l.getLongitude());
                    b.put("acc", l.getAccuracy());
                    b.put("ts", new JSONObject().put(".sv", "timestamp"));   // server time, like the web app
                    Fb.put(s, "pos/" + s.uid, b.toString());
                } catch (Fb.AuthException e) {
                    handler.post(new Runnable() {
                        @Override public void run() {
                            Notifier.alert(TrackingService.this, 2003, "Location sharing stopped",
                                    "Please open the app and sign in again.");
                            stopSharing();
                        }
                    });
                } catch (Exception e) {
                    // no internet right now: the next update will try again
                }
            }
        });
    }

    private void stopUpdates() {
        if (fused != null && fusedCb != null) {
            try { fused.removeLocationUpdates(fusedCb); } catch (Exception e) { }
        }
        if (lm != null) {
            try { lm.removeUpdates(this); } catch (Exception e) { }
        }
    }

    private void stopSharing() {
        running = false;
        Session.setTracking(this, false);
        handler.removeCallbacksAndMessages(null);
        stopUpdates();
        stopForeground(true);
        stopSelf();
    }

    @Override public void onDestroy() {
        running = false;
        handler.removeCallbacksAndMessages(null);
        stopUpdates();
        worker.shutdown();
        super.onDestroy();
    }
}
