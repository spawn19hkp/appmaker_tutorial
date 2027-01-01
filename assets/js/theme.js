// Set the preferred theme before styles load to avoid a flash of the wrong palette.
try {
  const saved = localStorage.getItem('am_tutorial_theme');
  document.documentElement.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch {
  document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
