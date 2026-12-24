.class public final Lin/ac/skit/erpplus/AttendanceWidgetProvider;
.super Landroid/appwidget/AppWidgetProvider;

.method public constructor <init>()V
    .registers 1
    invoke-direct {p0}, Landroid/appwidget/AppWidgetProvider;-><init>()V
    return-void
.end method

.method public onUpdate(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 4
    invoke-static {p1, p2, p3}, Lin/ac/skit/erpplus/WidgetHelper;->updateAttendance(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    return-void
.end method
