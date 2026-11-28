export default function FirmBanner() {
  return (
    <div className="mt-10 pt-8 w-full flex justify-center items-center border-t border-steel-200/60 dark:border-steel-800/60">
        <img
            src="/firm_name.png"
            alt={company.name}
            className="w-full h-auto max-h-20 sm:max-h-28 md:max-h-32 object-contain"
        />
</div>
  );
}