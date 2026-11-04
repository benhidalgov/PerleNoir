/**
 * Nudo Pan Chang — la firma de la colección Amuleto.
 *
 * Solo dibuja la geometría (rombo con lazos en las puntas, tejido over/under y
 * tassel); el tamaño, el color y la animación de trazo los define el CSS de cada
 * contexto (hero, intro). pathLength="1" por path permite stroke-dasharray: 1
 * sin medir longitudes.
 */
export default function PanChangKnot({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g strokeWidth="1.3" className="amuleto-knot__frame">
        <path pathLength="1" d="M 17.17,7.83 C 15.6,4.4 17.6,1.8 20,1.8 C 22.4,1.8 24.4,4.4 22.83,7.83" />
        <path pathLength="1" d="M 26.17,11.17 C 29.6,9.6 32.2,11.6 32.2,14 C 32.2,16.4 29.6,18.4 26.17,16.83" />
        <path pathLength="1" d="M 22.83,20.17 C 24.4,23.6 22.4,26.2 20,26.2 C 17.6,26.2 15.6,23.6 17.17,20.17" />
        <path pathLength="1" d="M 13.83,16.83 C 10.4,18.4 7.8,16.4 7.8,14 C 7.8,11.6 10.4,9.6 13.83,11.17" />
        <path pathLength="1" d="M 22.83,7.83 L 26.17,11.17" />
        <path pathLength="1" d="M 26.17,16.83 L 22.83,20.17" />
        <path pathLength="1" d="M 17.17,20.17 L 13.83,16.83" />
        <path pathLength="1" d="M 13.83,11.17 L 17.17,7.83" />
      </g>
      <g strokeWidth="1.1" className="amuleto-knot__weave">
        <path pathLength="1" d="M 17,8 L 21.94,12.94 M 24.06,15.06 L 26,17" />
        <path pathLength="1" d="M 14,11 L 15.94,12.94 M 18.06,15.06 L 23,20" />
        <path pathLength="1" d="M 23,8 L 21.06,9.94 M 18.94,12.06 L 14,17" />
        <path pathLength="1" d="M 26,11 L 21.06,15.94 M 18.94,18.06 L 17,20" />
      </g>
      <g strokeWidth="1.2" className="amuleto-knot__tassel">
        <path pathLength="1" d="M 20,26.2 V 31" />
        <path pathLength="1" strokeWidth="1" d="M 20,31 L 17.4,35.6 M 20,31 V 36.2 M 20,31 L 22.6,35.6" />
      </g>
    </svg>
  );
}
