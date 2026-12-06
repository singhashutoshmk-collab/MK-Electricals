package android.location;
import android.os.Bundle;public interface LocationListener{void onLocationChanged(Location l);void onStatusChanged(String p,int s,Bundle e);void onProviderEnabled(String p);void onProviderDisabled(String p);}
