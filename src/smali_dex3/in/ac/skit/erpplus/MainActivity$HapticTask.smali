.class public final Lin/ac/skit/erpplus/MainActivity$HapticTask;
.super Ljava/lang/Object;
.implements Ljava/lang/Runnable;

.field private final activity:Lin/ac/skit/erpplus/MainActivity;
.field private final kind:I

.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;I)V
    .registers 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$HapticTask;->activity:Lin/ac/skit/erpplus/MainActivity;
    iput p2, p0, Lin/ac/skit/erpplus/MainActivity$HapticTask;->kind:I
    return-void
.end method

.method public run()V
    .registers 4
    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$HapticTask;->activity:Lin/ac/skit/erpplus/MainActivity;
    iget-object v0, v0, Lin/ac/skit/erpplus/MainActivity;->webView:Landroid/webkit/WebView;
    if-eqz v0, :done_h
    iget v1, p0, Lin/ac/skit/erpplus/MainActivity$HapticTask;->kind:I
    const/4 v2, 0x1
    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->performHapticFeedback(II)Z
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :done_h
    :done_h
    return-void
.end method
