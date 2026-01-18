export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated, isEmailVerified } = useAuth();
  const localePath = useLocalePath();

  if (!isAuthenticated.value) {
    return navigateTo(localePath("/auth/login"));
  }

  if (!isEmailVerified.value) {
    return navigateTo(localePath("/auth/verify-email"));
  }
});
