.class public final Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;
.super Ljava/lang/Object;
.source "MainActivity.kt"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final activity:Lin/ac/skit/erpplus/MainActivity;
.field public final statusHex:Ljava/lang/String;
.field public final navHex:Ljava/lang/String;
.field public final lightStatus:Z
.field public final lightNav:Z


# direct methods
.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Ljava/lang/String;ZZ)V
    .registers 6

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->statusHex:Ljava/lang/String;

    iput-object p3, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->navHex:Ljava/lang/String;

    iput-boolean p4, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->lightStatus:Z

    iput-boolean p5, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->lightNav:Z

    return-void
.end method


# virtual methods
.method public final run()V
    .registers 6

    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->getWindow()Landroid/view/Window;

    move-result-object v0

    if-nez v0, :cond_9

    return-void

    :cond_9
    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->statusHex:Ljava/lang/String;

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    invoke-virtual {v0, v1}, Landroid/view/Window;->setStatusBarColor(I)V

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->navHex:Ljava/lang/String;

    invoke-static {v1}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    move-result v1

    invoke-virtual {v0, v1}, Landroid/view/Window;->setNavigationBarColor(I)V

    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x17

    if-lt v1, v2, :cond_49

    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    move-result-object v0

    invoke-virtual {v0}, Landroid/view/View;->getSystemUiVisibility()I

    move-result v2

    iget-boolean v3, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->lightStatus:Z

    const/16 v4, 0x2000

    if-eqz v3, :cond_32

    or-int/2addr v2, v4

    goto :goto_34

    :cond_32
    and-int/lit16 v2, v2, -0x2001

    :goto_34
    const/16 v3, 0x1a

    if-lt v1, v3, :cond_46

    iget-boolean v1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$BarColorTask;->lightNav:Z

    const/16 v3, 0x10

    if-eqz v1, :cond_41

    or-int/2addr v2, v3

    goto :goto_46

    :cond_41
    and-int/lit8 v1, v2, -0x11

    move v2, v1

    goto :goto_46

    :cond_46
    :goto_46
    invoke-virtual {v0, v2}, Landroid/view/View;->setSystemUiVisibility(I)V
    :try_end_49
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_49} :catch_4a

    :cond_49
    return-void

    :catch_4a
    return-void
.end method
