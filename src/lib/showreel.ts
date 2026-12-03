export type ShowreelSources = { desktop: string; mobile: string };

export function selectShowreel(sources: ShowreelSources, width: number) {
  const vertical = width <= 767 && Boolean(sources.mobile) && sources.mobile !== sources.desktop;
  return {
    src: vertical ? sources.mobile : sources.desktop || sources.mobile,
    vertical,
  };
}