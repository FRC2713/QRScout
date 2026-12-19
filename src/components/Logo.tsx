export function Logo() {
  return (
    <div className="flex items-center justify-center gap-3 text-3xl font-bold tracking-tight">
      <img
        src={import.meta.env.BASE_URL + 'mark.svg'}
        alt=""
        className="size-12"
      />
      QRScout
    </div>
  );
}
