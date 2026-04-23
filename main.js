export default function MoreInfoCard({
  icon = null,
  title = "",
  text = "",
  webLink = "",
  iframeSrc = "",
  rImgSrc = "",
}) {
  const hasIframe = !!iframeSrc;
  const cardClasses = `min-w-[300px] max-w-[320px] h-[170px] mb-3 rounded-xl shadow-md flex flex-shrink-0 neumorphic neumorphic-hover ${
    hasIframe ? "p-0" : "p-4"
  }`;

  return (
    <div className={cardClasses}>
      <div className="flex flex-col w-full h-full">
        {hasIframe && (
          <div className="w-full h-full rounded-lg overflow-hidden">
            <iframe
              src={iframeSrc}
              width="100%"
              height="100%"
              style={{ border: "none", borderRadius: "12px" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              title={title || "Embedded content"}
            />
          </div>
        )}

        {!hasIframe && (
          <>
            {icon && <div className="text-6xl mb-1">{icon}</div>}

            {rImgSrc ? (
              webLink ? (
                <a
                  href={webLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 block"
                >
                  <img
                    src={rImgSrc}
                    alt={title || "image"}
                    className="w-40 mt-5 ml-15 h-auto"
                  />
                </a>
              ) : (
                <div className="mb-3">
                  <img
                    src={rImgSrc}
                    alt={title || "image"}
                    className="w-40 mt-5 ml-15 h-auto"
                  />
                </div>
              )
            ) : null}

            {webLink && (title || text) ? (
              <a
                href={webLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block"
              >
                {title && (
                  <h3 className="text-xl font-bold light-text dark-text">{title}</h3>
                )}
                {text && <p className="text-[16px] light-text dark-text">{text}</p>}
              </a>
            ) : (
              <>
                {title && <h3 className="text-xl font-bold light-text dark-text">{title}</h3>}
                {text && <p className="text-[16px] light-text dark-text">{text}</p>}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}