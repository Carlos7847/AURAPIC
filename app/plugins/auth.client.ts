export default defineNuxtPlugin(() => {
  const { initAuth } = useAuth();

  // Initialize auth from stored tokens on app load
  initAuth();
});
