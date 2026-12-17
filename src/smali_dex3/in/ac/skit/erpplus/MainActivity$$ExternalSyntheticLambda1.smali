.class public final synthetic Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda1;
.super Ljava/lang/Object;
.source "D8$$SyntheticClass"

# interfaces
.implements Landroid/webkit/ValueCallback;


# instance fields
.field public final synthetic f$0:Lin/ac/skit/erpplus/MainActivity;

.field public final synthetic f$1:Landroid/webkit/WebView;


# direct methods
.method public synthetic constructor <init>(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;)V
    .registers 3

    .line 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda1;->f$0:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda1;->f$1:Landroid/webkit/WebView;

    return-void
.end method


# virtual methods
.method public final onReceiveValue(Ljava/lang/Object;)V
    .registers 4

    .line 0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda1;->f$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda1;->f$1:Landroid/webkit/WebView;

    check-cast p1, Ljava/lang/String;

    invoke-static {v0, v1, p1}, Lin/ac/skit/erpplus/MainActivity;->$r8$lambda$ZV6V70_u9OYgxyfhvup6pfxEtXI(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    return-void
.end method
