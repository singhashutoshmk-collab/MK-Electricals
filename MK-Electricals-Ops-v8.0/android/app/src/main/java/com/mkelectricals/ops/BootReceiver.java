package com.mkelectricals.ops;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** Resumes notification polling and active shift GPS tracking after a phone reboot or app update. */
public class BootReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String act = intent.getAction();
        if (!Intent.ACTION_BOOT_COMPLETED.equals(act) && !Intent.ACTION_MY_PACKAGE_REPLACED.equals(act)) return;
        Session s = Session.load(context);
        if (s == null) return;
        NotifyJob.schedule(context);
        if (Session.tracking(context)) {
            Intent svc = new Intent(context, TrackingService.class);
            try {
                if (Build.VERSION.SDK_INT >= 26) context.startForegroundService(svc); else context.startService(svc);
            } catch (Exception e) { }
        }
    }
}
