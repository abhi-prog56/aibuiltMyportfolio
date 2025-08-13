/* React card grid with hover, box-shadow, transform and translate animations (no JSX) */

const projects = [
  {
    id: 'fs-portfolio',
    title: 'Full‑Stack Developer Portfolio',
    meta: 'React • CSS Animations',
    text: 'Modern portfolio with animated cards, responsive grid, and interaction effects.',
    img: 'assets/portfolio-mock.svg',
    alt: 'Mock of a responsive portfolio layout',
    tags: ['React', 'CSS', 'Animations'],
    demo: '#',
    code: '#'
  },
  {
    id: 'ofdm',
    title: 'PAPR Reduction for OFDM',
    meta: 'Research • Signal Processing',
    text: 'Explored clipping and square‑rooting techniques to lower PAPR and improve efficiency.',
    img: 'assets/ofdm-papr-mock.svg',
    alt: 'Visualization of OFDM PAPR reduction',
    tags: ['Research', 'Signals', 'OFDM']
  },
  
  
];

const h = React.createElement;

function Card(props) {
  const project = props.project;
  const index = props.index;
  const [tilt, setTilt] = React.useState({ rotateX: 0, rotateY: 0 });

  const handleMove = function (event) {
    const container = event.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const percentX = x / rect.width * 2 - 1;
    const percentY = y / rect.height * 2 - 1;
    const maxTilt = 8;
    const rotateY = percentX * maxTilt;
    const rotateX = -percentY * maxTilt;
    setTilt({ rotateX: rotateX, rotateY: rotateY });
  };

  const handleLeave = function () {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const tagList = project.tags && project.tags.length
    ? h('ul', { className: 'tag-list', role: 'list' }, project.tags.map(function (t) {
        return h('li', { key: t, className: 'tag' }, t);
      }))
    : null;

  const actions = (project.demo || project.code)
    ? h('div', { className: 'card-actions' }, [
        project.demo ? h('a', { key: 'demo', className: 'btn btn-ghost btn-sm', href: project.demo, target: '_blank', rel: 'noopener noreferrer' }, 'Live Demo') : null,
        project.code ? h('a', { key: 'code', className: 'btn btn-primary btn-sm', href: project.code, target: '_blank', rel: 'noopener noreferrer' }, 'View Code') : null
      ])
    : null;

  return h(
    'article',
    { className: 'card fade-up', style: { '--delay': (index * 0.06) + 's' } },
    h(
      'div',
      {
        className: 'card-inner',
        onMouseMove: handleMove,
        onMouseLeave: handleLeave,
        style: { transform: 'rotateX(' + tilt.rotateX + 'deg) rotateY(' + tilt.rotateY + 'deg)' }
      },
      h('div', { className: 'card-body' }, [
        h('h3', { className: 'card-title' }, project.title),
        h('p', { className: 'card-meta' }, project.meta),
        tagList,
        h('p', { className: 'card-text' }, project.text),
        project.img ? h('img', { className: 'project-image', src: project.img, alt: project.alt || '', loading: 'lazy' }) : null,
        actions
      ])
    )
  );
}

function CardGrid(props) {
  return h(React.Fragment, null, props.items.map(function (p, i) {
    return h(Card, { key: p.id, project: p, index: i });
  }));
}

var rootEl = document.getElementById('react-projects');
if (rootEl) {
  var root = ReactDOM.createRoot(rootEl);
  root.render(h(CardGrid, { items: projects }));
}

