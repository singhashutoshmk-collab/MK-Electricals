package android.webkit;
import android.net.Uri;public class WebChromeClient{public static abstract class FileChooserParams{}public void onGeolocationPermissionsShowPrompt(String o,GeolocationPermissions.Callback c){}public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> c,FileChooserParams p){return false;}}
