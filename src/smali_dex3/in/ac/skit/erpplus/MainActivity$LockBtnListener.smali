.class public final Lin/ac/skit/erpplus/MainActivity$LockBtnListener;
.super Ljava/lang/Object;
.implements Landroid/view/View$OnClickListener;

.field private final activity:Lin/ac/skit/erpplus/MainActivity;

.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;)V
    .registers 2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$LockBtnListener;->activity:Lin/ac/skit/erpplus/MainActivity;
    return-void
.end method

.method public onClick(Landroid/view/View;)V
    .registers 3
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$LockBtnListener;->activity:Lin/ac/skit/erpplus/MainActivity;
    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->promptDeviceAuth()V
    return-void
.end method
