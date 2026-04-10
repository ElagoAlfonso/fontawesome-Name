document.addEventListener('DOMContentLoaded', () => {

  const cells = document.querySelectorAll('.letter-cell');

  const tooltip = document.createElement('div');
  tooltip.id = 'icon-tooltip';
  Object.assign(tooltip.style, {
    position: 'fixed',
    background: '#1c1e22',
    color: '#29c8e0',
    border: '1px solid rgba(41,200,224,0.35)',
    borderRadius: '6px',
    padding: '5px 12px',
    fontSize: '0.72rem',
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: '700',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    pointerEvents: 'none',
    opacity: '0',
    transition: 'opacity 0.15s ease',
    zIndex: '9999',
    whiteSpace: 'nowrap',
  });
  document.body.appendChild(tooltip);

  cells.forEach(cell => {
    const iconEl = cell.querySelector('i');
    const letter = cell.dataset.letter;
    const iconName = getIconLabel(iconEl);

    cell.addEventListener('mouseenter', (e) => {
      tooltip.textContent = `"${letter}" — ${iconName}`;
      tooltip.style.opacity = '1';
      positionTooltip(e);
    });

    cell.addEventListener('mousemove', positionTooltip);

    cell.addEventListener('mouseleave', () => {
      tooltip.style.opacity = '0';
    });

    cell.addEventListener('click', () => {
      cell.classList.add('flash');
      setTimeout(() => cell.classList.remove('flash'), 400);
    });
  });

  function positionTooltip(e) {
    const x = e.clientX + 14;
    const y = e.clientY - 32;
    tooltip.style.left = x + 'px';
    tooltip.style.top  = y + 'px';
  }

  function getIconLabel(iconEl) {
    if (!iconEl) return 'icon';
    const classes = Array.from(iconEl.classList);

    const biClass = classes.find(c => c.startsWith('bi-'));
    if (biClass) {
      return biClass
        .replace('bi-', '')
        .replace(/-/g, ' ');
    }

    const faClass = classes.find(c => c.startsWith('fa-') && c !== 'fa-solid' && c !== 'fa-regular' && c !== 'fa-brands');
    if (faClass) {
      return faClass
        .replace('fa-', '')
        .replace(/-/g, ' ');
    }

    return 'icon';
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes flashCell {
      0%   { transform: scale(1); }
      30%  { transform: scale(1.25) rotate(8deg); }
      60%  { transform: scale(0.92) rotate(-4deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    .letter-cell.flash {
      animation: flashCell 0.4s cubic-bezier(.34,1.56,.64,1) both !important;
    }
  `;
  document.head.appendChild(style);

});