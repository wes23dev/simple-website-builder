export type StoryAtmosphere = "romance" | "mystery" | "fantasy" | "adventure" | "classic";

export function getStoryAtmosphere(theme: string): StoryAtmosphere {
  const normalized = theme.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  if (/romance|amor|casal|namor|paixao|relacionamento|drama|escola|adolesc|colegio/.test(normalized)) {
    return "romance";
  }
  if (/misterio|investig|segredo|desaparec|crime|suspense|detetive|enigma/.test(normalized)) {
    return "mystery";
  }
  if (/fantasia|magia|feitic|brux|dragao|reino|encantad|sobrenatural/.test(normalized)) {
    return "fantasy";
  }
  if (/aventura|jornada|explor|viagem|floresta|sobreviv|expedicao/.test(normalized)) {
    return "adventure";
  }

  return "classic";
}
