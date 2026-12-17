.class public final synthetic Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;
.super Ljava/lang/Object;
.source "D8$$SyntheticClass"

# interfaces
.implements Landroid/webkit/ValueCallback;


# instance fields
.field public final synthetic f$0:Lin/ac/skit/erpplus/MainActivity;

.field public final synthetic f$1:Landroid/webkit/WebView;

.field public final synthetic f$2:I


# direct methods
.method public synthetic constructor <init>(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;I)V
    .registers 4

    .line 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$0:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$1:Landroid/webkit/WebView;

    iput p3, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$2:I

    return-void
.end method


# virtual methods
.method public final onReceiveValue(Ljava/lang/Object;)V
    .registers 5

    .line 0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$1:Landroid/webkit/WebView;

    iget v2, p0, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda8;->f$2:I

    check-cast p1, Ljava/lang/String;

    invoke-static {v0, v1, v2, p1}, Lin/ac/skit/erpplus/MainActivity;->$r8$lambda$HY4Z-ykHAnFT8b_Wae8P2bIn4Cc(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;ILjava/lang/String;)V

    return-void
.end method
