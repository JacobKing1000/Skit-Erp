.class public final Lin/ac/skit/erpplus/BiometricPromptCallback;
.super Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;
.source "BiometricPromptCallback.kt"

.field private final activity:Lin/ac/skit/erpplus/MainActivity;

.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;)V
    .registers 2
    invoke-direct {p0}, Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;-><init>()V
    iput-object p1, p0, Lin/ac/skit/erpplus/BiometricPromptCallback;->activity:Lin/ac/skit/erpplus/MainActivity;
    return-void
.end method

.method public onAuthenticationSucceeded(Landroid/hardware/biometrics/BiometricPrompt$AuthenticationResult;)V
    .registers 3
    invoke-super {p0, p1}, Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;->onAuthenticationSucceeded(Landroid/hardware/biometrics/BiometricPrompt$AuthenticationResult;)V
    iget-object v0, p0, Lin/ac/skit/erpplus/BiometricPromptCallback;->activity:Lin/ac/skit/erpplus/MainActivity;
    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->onAuthSucceeded()V
    return-void
.end method

.method public onAuthenticationError(ILjava/lang/CharSequence;)V
    .registers 4
    invoke-super {p0, p1, p2}, Landroid/hardware/biometrics/BiometricPrompt$AuthenticationCallback;->onAuthenticationError(ILjava/lang/CharSequence;)V
    iget-object v0, p0, Lin/ac/skit/erpplus/BiometricPromptCallback;->activity:Lin/ac/skit/erpplus/MainActivity;
    invoke-virtual {v0, p2}, Lin/ac/skit/erpplus/MainActivity;->onAuthCancelledOrFailed(Ljava/lang/CharSequence;)V
    return-void
.end method
