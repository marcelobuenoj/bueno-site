export default function ProfileHeader({ slice }) {
  const { nome, posicao, local, bio, link, avatar } = slice.primary;
  const isRichText = Array.isArray(bio);

  return (
    <section className="max-w-3xl mx-auto text-center px-4 py-16">
      {avatar?.url && (
        <img
          src={avatar.url}
          alt={avatar.alt || "Avatar"}
          className="w-28 h-28 rounded-full mx-auto mb-6 object-cover ring-2 ring-gray-200"
        />
      )}

      {nome && (
        <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight mb-2">
          {nome}
        </h1>
      )}

      {(posicao || local) && (
        <p className="text-base md:text-lg text-gray-700 mb-1">
          {posicao}
        </p>
      )}

      {local && <p className="text-sm text-gray-500 mb-4">{local}</p>}

      {bio &&
        (isRichText ? (
          <div className="prose prose-neutral mx-auto mb-6">
            <PrismicRichText field={bio} />
          </div>
        ) : (
          <p className="text-base text-gray-700 max-w-2xl mx-auto mb-6">
            {bio}
          </p>
        ))}

      {link?.url && (
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition"
        >
          <i className="fas fa-link" />
          {link.url.replace(/^https?:\/\//, "")}
        </a>
      )}
    </section>
  );
}
