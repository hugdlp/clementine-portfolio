export default function ProjectTitle({
  title,
  id,
}: {
  title: string;
  id?: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="w-3 h-3 shrink-0 rounded-full bg-[#e4c46c]"
        aria-hidden="true"
      />
      <h3 id={id} className="text-2xl md:text-3xl font-semibold text-white">
        {title}
      </h3>
    </div>
  );
}
