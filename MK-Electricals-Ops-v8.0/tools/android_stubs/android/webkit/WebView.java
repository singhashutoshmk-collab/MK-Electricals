package android.webkit;
import android.os.Bundle;
public class WebView extends android.view.View {
    public WebView(android.content.Context c) {}
    public WebSettings getSettings() { return null; }
    public void addJavascriptInterface(Object o, String n) {}
    public void removeJavascriptInterface(String n) {}
    public void setWebViewClient(WebViewClient c) {}
    public void setWebChromeClient(WebChromeClient c) {}
    public void loadUrl(String u) {}
    public void evaluateJavascript(String script, ValueCallback<String> cb) {}
    public boolean canGoBack() { return false; }
    public void goBack() {}
    public Object saveState(Bundle b) { return null; }
    public Object restoreState(Bundle b) { return null; }
    public void onResume() {}
    public void onPause() {}
    public void destroy() {}
}
