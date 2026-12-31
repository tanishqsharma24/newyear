import './AmbientPetals.css';

const PETALS = [
  { id: 1, left: '6%', size: 12, delay: '0s', duration: '14s', drift: '28px' },
  { id: 2, left: '16%', size: 9, delay: '3.2s', duration: '17s', drift: '-22px' },
  { id: 3, left: '28%', size: 14, delay: '1.5s', duration: '16s', drift: '32px' },
  { id: 4, left: '42%', size: 8, delay: '5s', duration: '15s', drift: '-18px' },
  { id: 5, left: '57%', size: 13, delay: '2.4s', duration: '18s', drift: '24px' },
  { id: 6, left: '71%', size: 10, delay: '4.1s', duration: '13.5s', drift: '-26px' },
  { id: 7, left: '83%', size: 14, delay: '0.8s', duration: '16.5s', drift: '20px' },
  { id: 8, left: '93%', size: 9, delay: '6s', duration: '15.5s', drift: '-30px' },
];

const SPARKLES = [
  { id: 1, top: '14%', left: '12%', delay: '0s' },
  { id: 2, top: '20%', left: '88%', delay: '1.1s' },
  { id: 3, top: '46%', left: '6%', delay: '2.2s' },
  { id: 4, top: '52%', left: '94%', delay: '0.6s' },
  { id: 5, top: '82%', left: '18%', delay: '1.7s' },
  { id: 6, top: '79%', left: '84%', delay: '2.8s' },
];

function AmbientPetals() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.35}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            '--drift': petal.drift,
          }}
        />
      ))}

      {SPARKLES.map((sparkle) => (
        <span
          key={sparkle.id}
          className="sparkle"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            animationDelay: sparkle.delay,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export default AmbientPetals;
