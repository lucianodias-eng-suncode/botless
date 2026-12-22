// Hostname guard: a copy published elsewhere sends visitors back to the original.
(function (l, allowed, home) {
  var h = l.hostname;
  if (h && allowed.indexOf(h) < 0) l.replace(home + l.pathname + l.search);
})(location, ['example-charm.pages.dev', 'localhost', '127.0.0.1'], 'https://example-charm.pages.dev');
