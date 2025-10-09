export default function SectionTitle({
  title,
  gradientText,
}: {
  title: string;
  gradientText?: string;
}) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold leading-normal mt-3 mb-4">
      {title}{" "}
      <span className="bg-gradient-to-r from-primary  to-secondary bg-clip-text text-transparent">
        {gradientText}
      </span>
    </h2>
  );
}
