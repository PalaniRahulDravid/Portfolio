export function Artwork({ index }: { index: number }) {
  const id = index ? 'mentor' : 'infoverse'
  const tint = index ? '#58f6d5' : '#bda4ff'
  const color = index ? '#176897' : '#7445ed'
  const tile = 'url(#' + id + '-tile)'
  return (
    <svg className="illustration" viewBox="0 0 600 320" aria-hidden="true">
      <defs>
        <radialGradient id={id} cy=".34" r=".8">
          <stop stopColor={color} />
          <stop offset="1" stopColor="#0d0b22" />
        </radialGradient>
        <linearGradient id={id + '-tile'} x2=".88" y2="1">
          <stop stopColor="white" />
          <stop offset=".42" stopColor={tint} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <pattern id={id + '-grid'} width="82" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 22 41 0 82 22 41 44Z" stroke={tint} fill="none" strokeOpacity=".2" />
        </pattern>
      </defs>
      <rect width="600" height="320" fill={'url(#' + id + ')'} />
      <rect width="600" height="320" fill={'url(#' + id + '-grid)'} />
      <g stroke={tint} fill="none">
        <ellipse cx="300" cy="171" rx="243" ry="91" strokeOpacity=".5" />
        <ellipse cx="300" cy="171" rx="264" ry="107" strokeDasharray="2 8" />
      </g>
      {index === 0 ? (
        <>
          {[
            [300, 86],
            [167, 155],
            [433, 155],
            [300, 224],
          ].map(([x, y]) => (
            <g key={x + '-' + y} transform={'translate(' + x + ' ' + y + ')'}>
              <path fill={color} stroke={tint} d="M-117 0v18L0 80l117-62V0Z" />
              <path fill={tile} stroke="white" d="M-117 0 0-62 117 0 0 62Z" />
              <g transform="scale(1 .6)" fill="#321668">
                <circle cy="-20" r="23" />
                <path d="M-44 38q3-43 44-35 41-8 44 35Z" />
              </g>
            </g>
          ))}
        </>
      ) : (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={'translate(' + (136 + 82 * i) + ' ' + (239 - i * 36) + ')'}>
              <path fill="#133558" stroke={tint} d="M-66 0v25L0 61l66-36V0Z" />
              <path fill={tile} stroke="white" d="M-66 0 0-36 66 0 0 36Z" />
              <circle r="8" fill="#103157" />
            </g>
          ))}
          <path
            d="M136 239 218 203 300 167 382 131 464 95"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeDasharray="6 8"
          />
          <path d="M464 9Q469 45 500 46Q469 51 464 84Q458 51 428 46Q458 43 464 9" fill="white" />
        </>
      )}
      {[
        [80, 90],
        [133, 63],
        [514, 220],
        [376, 50],
        [205, 261],
        [547, 133],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill={tile} />
      ))}
    </svg>
  )
}
