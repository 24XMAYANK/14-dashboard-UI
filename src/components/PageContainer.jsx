export default function PageContainer({
  title,
  children,
}) {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        {title}
      </h1>

      {children}

    </div>
  );
}