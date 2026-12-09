(() => {
  const script = document.currentScript;
  const connectingGraphic = document.getElementById('tor-interactive-circuit');
  if (!connectingGraphic || document.getElementById('tor-handshake-embed')) return;

  const frame = document.createElement('iframe');
  frame.id = 'tor-handshake-embed';
  frame.title = 'Constructing a Tor circuit';
  frame.src = new URL('tor-handshake.html', script.src).href;
  frame.loading = 'lazy';
  Object.assign(frame.style, {
    display: 'block',
    width: '100%',
    height: '700px',
    border: '0',
    margin: '50px 0 0'
  });

  const torHeading = connectingGraphic.closest('section')?.querySelector('h2');
  frame.addEventListener('load', () => {
    const diagram = frame.contentDocument?.querySelector('main');
    if (!diagram) return;

    const theme = diagram.ownerDocument.documentElement.style;
    const matchSiteStyles = () => {
      const body = getComputedStyle(document.body);
      const heading = torHeading && getComputedStyle(torHeading);
      theme.setProperty('--site-font-size', body.fontSize);
      theme.setProperty('--site-line-height', body.lineHeight);
      theme.setProperty('--site-body-font', body.fontFamily);
      theme.setProperty('--site-text', body.color);
      if (heading) {
        theme.setProperty('--site-heading-font', heading.fontFamily);
        theme.setProperty('--site-blue', heading.color);
      }
    };
    const measure = () => {
      frame.style.height = `${Math.ceil(diagram.getBoundingClientRect().height)}px`;
    };
    window.addEventListener('resize', matchSiteStyles);
    new ResizeObserver(measure).observe(diagram);
    matchSiteStyles();
    measure();
  });

  connectingGraphic.before(frame);
})();
