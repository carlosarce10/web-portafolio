type Props = { name: string; level: number; visible?: boolean };

export function SkillBar({ name, level, visible }: Props) {
  return (
    <div className="skill-bar">
      <div className="skill-row">
        <span className="skill-name">{name}</span>
        <span className="skill-level">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          // oxlint-disable-next-line react/forbid-dom-props -- el ancho sólo se conoce al ejecutar
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}
