import { asset } from "../lib/paths";

type SheetCardProps = {
  file: string;
  title: string;
  desc: string;
};

export function SheetCard(props: SheetCardProps) {
  const pdf = () => asset(`sheets/${props.file}.pdf`);
  const png = () => asset(`sheets/${props.file}.png`);
  return (
    <div class="sheet">
      <a class="sheet-preview" href={pdf()} target="_blank" rel="noopener">
        <img src={png()} alt={`${props.title} 练习纸预览`} loading="lazy" />
      </a>
      <h3>{props.title}</h3>
      <p>{props.desc}</p>
      <div class="sheet-dl">
        <a href={pdf()} target="_blank" rel="noopener">
          下载 PDF
        </a>
        <a href={png()} download>
          PNG（300dpi）
        </a>
      </div>
    </div>
  );
}
