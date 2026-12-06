package com.google.android.gms.location;
public final class LocationRequest {
    public static final class Builder {
        public Builder(int priority, long intervalMillis) {}
        public Builder setMinUpdateIntervalMillis(long m) { return this; }
        public Builder setMinUpdateDistanceMeters(float d) { return this; }
        public LocationRequest build() { return new LocationRequest(); }
    }
}
