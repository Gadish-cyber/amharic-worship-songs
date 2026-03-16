interface Props {
  title: string;
  action?: { label: string; onClick: () => void };
}

export default function SectionHeader({ title, action }: Props) {
  return (
    <div className="flex items-center justify-between px-1">
      <h2 className="font-ethiopic-display text-lg font-bold text-foreground">{title}</h2>
      {action && (
        <button
          onClick={action.onClick}
          className="press-scale font-ethiopic text-xs font-medium text-primary"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
