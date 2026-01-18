export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated } = useAuth();
  const localePath = useLocalePath();

  // If user is already authenticated, redirect to dashboard
  if (isAuthenticated.value) {
    return navigateTo(localePath("/app"));
  }
});
