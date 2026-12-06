package com.google.android.gms.location;
import android.os.Looper;
public interface FusedLocationProviderClient {
    Object requestLocationUpdates(LocationRequest req, LocationCallback cb, Looper looper);
    Object removeLocationUpdates(LocationCallback cb);
}
