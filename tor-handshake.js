(() => {
  const script = document.currentScript;
  const connectingGraphic = document.getElementById('tor-interactive-circuit');
  if (!connectingGraphic || document.getElementById('tor-handshake-embed')) return;

  const frame = document.createElement('iframe');
  frame.id = 'tor-handshake-embed';
  frame.title = 'Constructing a Tor circuit';
  frame.src = new URL('tor-handshake.html', script.src);
  frame.loading = 'lazy';
  Object.assign(frame.style, {
    display: 'block',
    width: '100%',
    height: '700px',
    border: '0',
    margin: '65px 0 0'
  });

  frame.addEventListener('load', () => {
    const diagram = frame.contentDocument?.querySelector('main');
    if (!diagram) return;
    const resize = () => {
      frame.style.height = `${Math.ceil(diagram.getBoundingClientRect().height)}px`;
    };
    new ResizeObserver(resize).observe(diagram);
    resize();
  });

  connectingGraphic.before(frame);
})();
