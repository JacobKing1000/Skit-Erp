.class public final Lin/ac/skit/erpplus/MainActivity$SensitiveAuthTask;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private final activity:Lin/ac/skit/erpplus/MainActivity;
.field private final ok:Z

.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;Z)V
    .registers 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$SensitiveAuthTask;->activity:Lin/ac/skit/erpplus/MainActivity;
    iput-boolean p2, p0, Lin/ac/skit/erpplus/MainActivity$SensitiveAuthTask;->ok:Z
    return-void
.end method

.method public run()V
    .registers 4
    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$SensitiveAuthTask;->activity:Lin/ac/skit/erpplus/MainActivity;
    iget-object v0, v0, Lin/ac/skit/erpplus/MainActivity;->webView:Landroid/webkit/WebView;
    if-eqz v0, :done_s
    iget-boolean v1, p0, Lin/ac/skit/erpplus/MainActivity$SensitiveAuthTask;->ok:Z
    if-eqz v1, :false_js
    const-string v1, "window.__SKIT_SENSITIVE_AUTH_CB__ && window.__SKIT_SENSITIVE_AUTH_CB__(true);"
    goto :eval_js
    :false_js
    const-string v1, "window.__SKIT_SENSITIVE_AUTH_CB__ && window.__SKIT_SENSITIVE_AUTH_CB__(false);"
    :eval_js
    const/4 v2, 0x0
    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :done_s
    :done_s
    return-void
.end method
