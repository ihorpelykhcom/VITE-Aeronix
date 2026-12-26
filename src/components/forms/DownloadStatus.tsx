const DOWNLOAD_FILENAME = 'aeronix-project-request.json';

interface DownloadStatusProps {
  url: string;
}

export function DownloadStatus({ url }: DownloadStatusProps) {
  return (
    <p
      className="m-0 border border-brand/40 bg-brand-soft/60 p-4 text-sm text-neutral-200 leading-relaxed"
      role="status"
    >
      Файл запиту готовий.{' '}
      <a
        href={url}
        download={DOWNLOAD_FILENAME}
        className="font-semibold text-brand-text underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
      >
        Завантажити заявку
      </a>
      . Збережіть файл або додайте його до листа.
    </p>
  );
}
