package android.app.job;
import android.content.Intent;import android.os.IBinder;public abstract class JobService extends android.app.Service{public IBinder onBind(Intent i){return null;}public abstract boolean onStartJob(JobParameters p);public abstract boolean onStopJob(JobParameters p);public final void jobFinished(JobParameters p,boolean r){}}
