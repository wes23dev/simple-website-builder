type StoryMood = "romance" | "mystery" | "fantasy" | "adventure" | "neutral";

function getStoryMood(theme: string): StoryMood {
  const value = theme.toLocaleLowerCase("pt-BR");
  if (/romance|apaixon|amor|casal|namor|coraç|paixão|relacionamento|garoto|garota/.test(value)) return "romance";
  if (/mistério|segredo|investiga|desaparec|crime|pista|suspense|suspeit/.test(value)) return "mystery";
  if (/fantasia|mágic|magia|dragão|feitiç|estrela|reino|encantad/.test(value)) return "fantasy";
  if (/aventura|viagem|floresta|explora|sobreviv|ilha|expedição/.test(value)) return "adventure";
  return "neutral";
}

const particles = Array.from({ length: 9 }, (_, index) => index);

export function StoryAtmosphere({ theme }: { theme: string }) {
  const mood = getStoryMood(theme);

  return (
    <div className={`story-atmosphere story-atmosphere--${mood}`} aria-hidden="true">
      {particles.map((particle) => (
        <span className="story-particle" key={particle} />
      ))}
    </div>
  );
}
