package android.view;
public class View{public static final int OVER_SCROLL_NEVER=2;public interface OnApplyWindowInsetsListener{WindowInsets onApplyWindowInsets(View v,WindowInsets i);}public void setBackgroundColor(int c){}public void setPadding(int l,int t,int r,int b){}public void setOverScrollMode(int m){}public void setOnApplyWindowInsetsListener(OnApplyWindowInsetsListener l){}}
