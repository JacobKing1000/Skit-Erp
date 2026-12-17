.class public final Lin/ac/skit/erpplus/ClassAlertReceiver;
.super Landroid/content/BroadcastReceiver;
.source "ClassAlertReceiver.kt"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;
    }
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000 \n\u0002\u0018\u0002\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\u0018\u0000 \t2\u00020\u0001:\u0001\tB\u0005\u00a2\u0006\u0002\u0010\u0002J\u0018\u0010\u0003\u001a\u00020\u00042\u0006\u0010\u0005\u001a\u00020\u00062\u0006\u0010\u0007\u001a\u00020\u0008H\u0016\u00a8\u0006\n"
    }
    d2 = {
        "Lin/ac/skit/erpplus/ClassAlertReceiver;",
        "Landroid/content/BroadcastReceiver;",
        "()V",
        "onReceive",
        "",
        "context",
        "Landroid/content/Context;",
        "intent",
        "Landroid/content/Intent;",
        "Companion",
        "app_debug"
    }
    k = 0x1
    mv = {
        0x1,
        0x9,
        0x0
    }
    xi = 0x30
.end annotation


# static fields
.field public static final CHANNEL_ID:Ljava/lang/String; = "skit_erp_class_alerts"

.field public static final Companion:Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;


# direct methods
.method static constructor <clinit>()V
    .registers 2

    new-instance v0, Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;

    const/4 v1, 0x0

    invoke-direct {v0, v1}, Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    sput-object v0, Lin/ac/skit/erpplus/ClassAlertReceiver;->Companion:Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;

    return-void
.end method

.method public constructor <init>()V
    .registers 1

    .line 12
    invoke-direct {p0}, Landroid/content/BroadcastReceiver;-><init>()V

    return-void
.end method


# virtual methods
.method public onReceive(Landroid/content/Context;Landroid/content/Intent;)V
    .registers 7
    .param p1, "context"    # Landroid/content/Context;
    .param p2, "intent"    # Landroid/content/Intent;

    const-string v0, "context"

    invoke-static {p1, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "intent"

    invoke-static {p2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 14
    const-string v0, "title"

    invoke-virtual {p2, v0}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v0

    if-nez v0, :cond_14

    const-string v0, "Upcoming Class"

    .line 15
    .local v0, "title":Ljava/lang/String;
    :cond_14
    const-string v1, "body"

    invoke-virtual {p2, v1}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v1

    if-nez v1, :cond_1e

    const-string v1, "Check your SKIT ERP++ timetable"

    .line 16
    .local v1, "body":Ljava/lang/String;
    :cond_1e
    const-string v2, "id"

    const/16 v3, 0x3e9

    invoke-virtual {p2, v2, v3}, Landroid/content/Intent;->getIntExtra(Ljava/lang/String;I)I

    move-result v2

    .line 17
    .local v2, "id":I
    sget-object v3, Lin/ac/skit/erpplus/ClassAlertReceiver;->Companion:Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;

    invoke-virtual {v3, p1, v0, v1, v2}, Lin/ac/skit/erpplus/ClassAlertReceiver$Companion;->showNotification(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;I)V

    .line 18
    return-void
.end method
