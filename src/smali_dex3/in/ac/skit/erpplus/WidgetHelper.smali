.class public final Lin/ac/skit/erpplus/WidgetHelper;
.super Ljava/lang/Object;
.source "WidgetHelper.kt"

.method public static saveAndRefreshAll(Landroid/content/Context;Ljava/lang/String;)V
    .registers 6
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    const-string v1, "skit_erp_widgets"
    const/4 v2, 0x0
    invoke-virtual {p0, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v1
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;
    move-result-object v1

    const-string v2, "ttTitle"
    const-string v3, "Today Timetable"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttSub"
    const-string v3, "SKIT ERP++"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttBody"
    const-string v3, "No classes scheduled"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncBadge"
    const-string v3, "NEXT CLASSROOM"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncSubject"
    const-string v3, "No upcoming class"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncRoom"
    const-string v3, "Venue: -"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncTime"
    const-string v3, "Tap to open Time Table"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attPct"
    const-string v3, "--%"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attStatus"
    const-string v3, "Live Attendance"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attSub"
    const-string v3, "Open app to refresh"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    invoke-interface {v1}, Landroid/content/SharedPreferences$Editor;->apply()V

    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;
    move-result-object v1

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/TimetableWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_tt
    array-length v3, v2
    if-lez v3, :skip_tt
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateTimetable(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_tt

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/NextClassWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_nc
    array-length v3, v2
    if-lez v3, :skip_nc
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateNextClass(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_nc

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/AttendanceWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_att
    array-length v3, v2
    if-lez v3, :skip_att
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateAttendance(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_att
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    :catch_0
    return-void
.end method

.method private static buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    .registers 5
    new-instance v0, Landroid/content/Intent;
    const-class v1, Lin/ac/skit/erpplus/MainActivity;
    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    const/high16 v1, 0x10000000
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;
    const/high16 v1, 0xc000000
    invoke-static {p0, p1, v0, v1}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;
    move-result-object v0
    return-object v0
.end method

.method public static updateTimetable(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 13
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    const-string v2, "ttTitle"
    const-string v3, "Today Timetable"
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "ttSub"
    const-string v4, "SKIT ERP++"
    invoke-interface {v0, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "ttBody"
    const-string v5, "Open SKIT ERP++ to sync classes"
    invoke-interface {v0, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const/16 v5, 0x65
    invoke-static {p0, v5}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v5

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v6

    array-length v7, p2
    :loop
    if-ge v1, v7, :done
    new-instance v8, Landroid/widget/RemoteViews;
    const v9, 0x7f070009
    invoke-direct {v8, v6, v9}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v9, 0x7f05004c
    invoke-virtual {v8, v9, v2}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f05004d
    invoke-virtual {v8, v9, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f05004e
    invoke-virtual {v8, v9, v4}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f05004b
    invoke-virtual {v8, v9, v5}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v9, p2, v1
    invoke-virtual {p1, v9, v8}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    return-void
.end method

.method public static updateNextClass(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 14
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    const-string v2, "ncBadge"
    const-string v3, "NEXT CLASSROOM"
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "ncSubject"
    const-string v4, "No upcoming class"
    invoke-interface {v0, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "ncRoom"
    const-string v5, "Venue: -"
    invoke-interface {v0, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const-string v5, "ncTime"
    const-string v6, "Open app to sync timetable"
    invoke-interface {v0, v5, v6}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5

    const/16 v6, 0x66
    invoke-static {p0, v6}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v6

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v7

    array-length v8, p2
    :loop
    if-ge v1, v8, :done
    new-instance v9, Landroid/widget/RemoteViews;
    const v10, 0x7f07000a
    invoke-direct {v9, v7, v10}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v10, 0x7f050050
    invoke-virtual {v9, v10, v2}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v10, 0x7f050051
    invoke-virtual {v9, v10, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v10, 0x7f050052
    invoke-virtual {v9, v10, v4}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v10, 0x7f050053
    invoke-virtual {v9, v10, v5}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v10, 0x7f05004f
    invoke-virtual {v9, v10, v6}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v10, p2, v1
    invoke-virtual {p1, v10, v9}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    return-void
.end method

.method public static updateAttendance(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 13
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    const-string v2, "attPct"
    const-string v3, "--%"
    invoke-interface {v0, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "attStatus"
    const-string v4, "Live Attendance"
    invoke-interface {v0, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "attSub"
    const-string v5, "Open app to sync attendance"
    invoke-interface {v0, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const/16 v5, 0x67
    invoke-static {p0, v5}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v5

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v6

    array-length v7, p2
    :loop
    if-ge v1, v7, :done
    new-instance v8, Landroid/widget/RemoteViews;
    const v9, 0x7f07000b
    invoke-direct {v8, v6, v9}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v9, 0x7f050055
    invoke-virtual {v8, v9, v2}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f050056
    invoke-virtual {v8, v9, v3}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f050057
    invoke-virtual {v8, v9, v4}, Landroid/widget/RemoteViews;->setTextViewText(ILjava/lang/CharSequence;)V
    const v9, 0x7f050054
    invoke-virtual {v8, v9, v5}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v9, p2, v1
    invoke-virtual {p1, v9, v8}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    return-void
.end method
