export default defineNuxtRouteMiddleware((to) => {
  const { isAuthenticated } = useAuth();
  const localePath = useLocalePath();

  if (!isAuthenticated.value) {
    // Store the intended destination for redirect after login
    return navigateTo({
      path: localePath("/auth/login"),
      query: { redirect: to.fullPath },
    });
  }
});
