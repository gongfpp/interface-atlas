export type StyleCardLayout = 'home' | 'home-popular' | 'list';

// 卡片内容宽度，扣除 BaseLayout 留白和各栅格的边框、间距。
const cardWidths: Record<StyleCardLayout, [string, string][]> = {
  home: [
    ['(min-width: 48rem)', 'min(100vw, 72rem) / 2 - 44px'],
    ['', '100vw - 42px'],
  ],
  'home-popular': [
    ['(min-width: 48rem)', '(min(100vw, 72rem) - 88px) / 3 - 4px'],
    ['(min-width: 40rem)', '(100vw - 52px) / 2 - 4px'],
    ['', '100vw - 44px'],
  ],
  list: [
    ['(min-width: 1024px)', 'min(100vw, 72rem) - 360px'],
    ['(min-width: 768px)', '100vw - 294px'],
    ['', '100vw - 68px'],
  ],
};

export function styleCardImage(
  layout: StyleCardLayout | undefined,
  fullWidth: number,
  fraction: number,
  widths: number[],
  minSlotWidth?: number,
) {
  if (!layout) return { width: fullWidth };

  // 对 object-fit:cover，按裁切前的图像宽度估算所需分辨率。
  const sizes = cardWidths[layout].map(([media, cardWidth]) => {
    const slot = `(${cardWidth}) * ${fraction}`;
    const length = minSlotWidth ? `max(${minSlotWidth}px, ${slot})` : `calc(${slot})`;
    return media ? `${media} ${length}` : length;
  }).join(', ');
  return { width: widths[0], widths, sizes };
}
