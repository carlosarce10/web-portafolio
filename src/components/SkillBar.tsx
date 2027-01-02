type Props = { name: string; level: number; visible?: boolean };

export function SkillBar({ name, level, visible }: Props) {
  return (
    <div className="c-skill-bar">
      <div className="c-skill-bar__row">
        <span className="c-skill-bar__name">{name}</span>
        <span className="c-skill-bar__level">{level}%</span>
      </div>
      <div className="c-skill-bar__track">
        <div
          className="c-skill-bar__fill"
          // oxlint-disable-next-line react/forbid-dom-props -- el ancho sólo se conoce al ejecutar
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}
